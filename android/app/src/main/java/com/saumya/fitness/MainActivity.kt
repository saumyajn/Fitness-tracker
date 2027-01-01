package com.saumya.fitness

import android.annotation.SuppressLint
import android.content.Intent
import android.content.res.Configuration
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.MimeTypeMap
import android.webkit.RenderProcessGoneDetail
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.health.connect.client.HealthConnectClient
import androidx.health.connect.client.PermissionController
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.lifecycleScope
import androidx.lifecycle.repeatOnLifecycle
import com.google.mlkit.vision.barcode.common.Barcode
import com.google.mlkit.vision.codescanner.GmsBarcodeScannerOptions
import com.google.mlkit.vision.codescanner.GmsBarcodeScanning
import java.io.ByteArrayInputStream
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import org.json.JSONObject

private const val HOST = "appassets.androidplatform.net" // Reserved by Google for in-app pages. Nothing is fetched from it.
private const val API_HOST = "fitsphere-tracker.vercel.app" // Used for sharing with people someone adds, and to look up scanned barcodes.
private val API_PATHS = setOf("/api/share", "/api/food", "/api/sync")

/** Shows the FitSphere pages packed in the app and passes them this phone's Health Connect data. */
class MainActivity : ComponentActivity() {
    private lateinit var web: WebView
    private var pageReady = false
    private var bars = "0px" to "0px"
    private var pending: ValueCallback<Array<Uri>>? = null
    private var toSave: String? = null

    private val ask = registerForActivityResult(PermissionController.createRequestPermissionResultContract()) { granted ->
        // Android stops showing the screen after it has been refused twice.
        if (granted.none { it in HealthData.permissions }) toast("Nothing is allowed yet. You can also turn it on in Health Connect.")
        refresh()
    }
    private val askNotify = registerForActivityResult(ActivityResultContracts.RequestPermission()) { ok ->
        if (!ok) toast("Turn on notifications for FitSphere in Settings to get the reminder")
    }
    private val pick = registerForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        pending?.onReceiveValue(if (uri != null) arrayOf(uri) else null)
        pending = null
    }
    private val save = registerForActivityResult(ActivityResultContracts.CreateDocument("application/octet-stream")) { uri ->
        val text = toSave
        toSave = null
        if (uri != null && text != null) runCatching { checkNotNull(contentResolver.openOutputStream(uri, "wt")).use { it.write(text.toByteArray()) } }
            .onSuccess { toast("Saved") }.onFailure { toast("The file could not be saved") }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        WindowCompat.setDecorFitsSystemWindows(window, false)
        val night = resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK == Configuration.UI_MODE_NIGHT_YES
        web = WebView(this)
        web.setBackgroundColor(getColor(R.color.ground))
        web.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            allowFileAccess = false
            allowContentAccess = true // Lets the page read a file you pick.
        }
        web.webViewClient = Pages()
        web.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(view: WebView, callback: ValueCallback<Array<Uri>>, params: FileChooserParams): Boolean {
                pending?.onReceiveValue(null)
                pending = callback
                pick.launch(arrayOf("*/*"))
                return true
            }
        }
        web.addJavascriptInterface(Bridge(), "FitNative")
        val frame = FrameLayout(this).apply { addView(web) }
        setContentView(frame)
        WindowCompat.getInsetsController(window, frame).apply { isAppearanceLightStatusBars = !night; isAppearanceLightNavigationBars = !night }
        ViewCompat.setOnApplyWindowInsetsListener(frame) { v, insets ->
            val b = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
            val keyboard = insets.getInsets(WindowInsetsCompat.Type.ime()).bottom
            v.setPadding(b.left, 0, b.right, keyboard)
            val density = resources.displayMetrics.density
            bars = "${b.top / density}px" to "${(if (keyboard > 0) 0 else b.bottom) / density}px"
            applyBars()
            insets
        }
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                web.evaluateJavascript("!!(window.fitBack&&fitBack())") {
                    if (it != "true") { if (web.url?.contains("/index.html") == false && web.canGoBack()) web.goBack() else moveTaskToBack(true) }
                }
            }
        })
        web.loadUrl("https://$HOST/index.html")
        lifecycleScope.launch {
            repeatOnLifecycle(Lifecycle.State.RESUMED) {
                while (true) { sync(); delay(60_000) }
            }
        }
    }

    override fun onDestroy() {
        web.destroy()
        super.onDestroy()
    }

    private fun refresh() { lifecycleScope.launch { sync() } }

    private suspend fun sync() {
        if (!pageReady) return
        val data = try {
            when (HealthConnectClient.getSdkStatus(this)) {
                HealthConnectClient.SDK_AVAILABLE -> {
                    val client = HealthConnectClient.getOrCreate(this)
                    val granted = client.permissionController.getGrantedPermissions().intersect(HealthData.permissions)
                    if (granted.isEmpty()) JSONObject().put("status", "ask")
                    else HealthData.read(this, client, granted).put("status", if (granted.size < HealthData.permissions.size) "part" else "ok")
                }
                HealthConnectClient.SDK_UNAVAILABLE_PROVIDER_UPDATE_REQUIRED -> JSONObject().put("status", "update")
                else -> JSONObject().put("status", "none")
            }
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            JSONObject().put("status", "error")
        }
        web.evaluateJavascript("window.fitHealth&&fitHealth(JSON.parse(${JSONObject.quote(data.toString())}))", null)
    }

    private fun scanned(code: String?, problem: String?) {
        val arg = { s: String? -> if (s == null) "null" else JSONObject.quote(s) }
        web.evaluateJavascript("window.fitScan&&fitScan(${arg(code)},${arg(problem)})", null)
    }

    private fun applyBars() {
        web.evaluateJavascript("document.documentElement.style.setProperty('--st','${bars.first}');document.documentElement.style.setProperty('--sb','${bars.second}')", null)
    }

    /** Called by the page, on a background thread. Only pages packed in the app can load here. */
    private inner class Bridge {
        @JavascriptInterface fun ready() = runOnUiThread { pageReady = true; refresh() }

        @JavascriptInterface fun connect() = runOnUiThread {
            when (HealthConnectClient.getSdkStatus(this@MainActivity)) {
                HealthConnectClient.SDK_AVAILABLE -> ask.launch(HealthData.permissions)
                HealthConnectClient.SDK_UNAVAILABLE_PROVIDER_UPDATE_REQUIRED -> open(Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=com.google.android.apps.healthdata")))
                else -> toast("This phone doesn't support Health Connect")
            }
        }

        @JavascriptInterface fun openHealth() = runOnUiThread { open(Intent(HealthConnectClient.ACTION_HEALTH_CONNECT_SETTINGS)) }

        /** Keeps the screen on while a workout is running. */
        @JavascriptInterface fun awake(on: Boolean) = runOnUiThread {
            if (on) window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON) else window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        }

        /** Sets the daily reminder. An hour of -1 turns it off. */
        @JavascriptInterface fun remind(hour: Int, minute: Int, text: String) = runOnUiThread {
            Reminder.set(this@MainActivity, hour, minute, text)
            if (hour >= 0 && Build.VERSION.SDK_INT >= 33) askNotify.launch("android.permission.POST_NOTIFICATIONS")
        }

        /** Opens Android's share sheet, for sending a FitSphere code. */
        @JavascriptInterface fun share(text: String) = runOnUiThread {
            open(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text), null))
        }

        /** Opens Google's barcode scanner, which has its own camera screen, so this app needs no camera permission. */
        @JavascriptInterface fun scan() = runOnUiThread {
            val options = GmsBarcodeScannerOptions.Builder()
                .setBarcodeFormats(Barcode.FORMAT_EAN_13, Barcode.FORMAT_EAN_8, Barcode.FORMAT_UPC_A, Barcode.FORMAT_UPC_E)
                .enableAutoZoom()
                .build()
            GmsBarcodeScanning.getClient(this@MainActivity, options).startScan()
                .addOnSuccessListener { scanned(it.rawValue, null) }
                // On a phone's first use, Google Play downloads the scanner and reports that as a failure.
                .addOnFailureListener { scanned(null, if (it.message.orEmpty().contains("download", ignoreCase = true)) "module" else "failed") }
        }

        @JavascriptInterface fun save(name: String, type: String, text: String) = runOnUiThread { toSave = text; save.launch(name) }
    }

    private inner class Pages : WebViewClient() {
        override fun onPageFinished(view: WebView, url: String) = applyBars()

        override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? {
            if (request.url.scheme == "https" && request.url.host == API_HOST && request.url.path in API_PATHS) return null // Goes to the network
            val path = request.url.path.orEmpty().trimStart('/').ifEmpty { "index.html" }
            val file = if (request.url.host == HOST) runCatching { assets.open(path) }.getOrNull() else null
            if (file == null) return WebResourceResponse("text/plain", "utf-8", 404, "Not Found", emptyMap(), ByteArrayInputStream(ByteArray(0)))
            val ext = path.substringAfterLast('.')
            val type = when (ext) { "html" -> "text/html"; "js" -> "text/javascript"; "woff2" -> "font/woff2"; "css" -> "text/css"; else -> MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext) ?: "application/octet-stream" }
            return WebResourceResponse(type, if (type.startsWith("text/")) "utf-8" else null, file)
        }

        override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
            if (request.url.host == HOST) return false
            if (request.url.scheme == "https") open(Intent(Intent.ACTION_VIEW, request.url))
            return true
        }

        override fun onRenderProcessGone(view: WebView, detail: RenderProcessGoneDetail): Boolean { recreate(); return true }
    }

    private fun open(intent: Intent) { runCatching { startActivity(intent) }.onFailure { toast("That screen isn't available on this phone") } }
    private fun toast(s: String) = Toast.makeText(this, s, Toast.LENGTH_LONG).show()
}

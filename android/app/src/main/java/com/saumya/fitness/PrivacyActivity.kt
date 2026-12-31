package com.saumya.fitness

import android.app.Activity
import android.os.Bundle
import android.widget.TextView

/** Shown when someone taps the privacy link on Health Connect's permission screen. */
class PrivacyActivity : Activity() {
    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        val p = (28 * resources.displayMetrics.density).toInt()
        setContentView(TextView(this).apply {
            setPadding(p, p * 3, p, p)
            textSize = 18f
            text = "FitSphere reads steps, workouts, active calories, weight and body measurements from Health Connect to show them on this phone.\n\n" +
                "It sends nothing anywhere unless you turn on sharing. Then a summary of what you tick, which can include data from Health Connect, is encrypted on this phone and can be read only by people you give your code to.\n\n" +
                "You can turn off access at any time in Health Connect."
        })
    }
}

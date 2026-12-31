package com.saumya.fitness

import android.app.AlarmManager
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.LocalTime
import java.time.ZoneId
import org.json.JSONArray

/** One notification a day at about the chosen time. The text for each weekday comes from the page, Sunday first. */
class Reminder : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == ACTION) notify(context)
        schedule(context) // Also runs after a restart or an update, when Android has dropped the alarm.
    }

    private fun notify(context: Context) {
        val text = runCatching { JSONArray(prefs(context).getString("text", "[]")).getString(LocalDate.now().dayOfWeek.value % 7) }.getOrNull() ?: return
        val manager = context.getSystemService(NotificationManager::class.java)
        manager.createNotificationChannel(NotificationChannel(CHANNEL, "Daily reminder", NotificationManager.IMPORTANCE_DEFAULT))
        val open = PendingIntent.getActivity(context, 0, Intent(context, MainActivity::class.java), PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        // Android ignores this if notifications are turned off for the app.
        manager.notify(1, Notification.Builder(context, CHANNEL).setSmallIcon(R.drawable.ic_note).setContentTitle("FitSphere").setContentText(text)
            .setStyle(Notification.BigTextStyle().bigText(text)).setContentIntent(open).setAutoCancel(true).build())
    }

    companion object {
        private const val ACTION = "com.saumya.fitness.REMIND"
        private const val CHANNEL = "daily"
        private fun prefs(context: Context) = context.getSharedPreferences("reminder", Context.MODE_PRIVATE)

        fun set(context: Context, hour: Int, minute: Int, text: String) {
            prefs(context).edit().putInt("hour", hour).putInt("minute", minute).putString("text", text).apply()
            schedule(context)
        }

        private fun schedule(context: Context) {
            val alarm = PendingIntent.getBroadcast(context, 1, Intent(context, Reminder::class.java).setAction(ACTION), PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
            val manager = context.getSystemService(AlarmManager::class.java)
            val hour = prefs(context).getInt("hour", -1)
            if (hour !in 0..23) return manager.cancel(alarm)
            val at = LocalDateTime.of(LocalDate.now(), LocalTime.of(hour, prefs(context).getInt("minute", 0).coerceIn(0, 59)))
            val next = if (at.isAfter(LocalDateTime.now().plusSeconds(30))) at else at.plusDays(1)
            manager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next.atZone(ZoneId.systemDefault()).toInstant().toEpochMilli(), alarm)
        }
    }
}

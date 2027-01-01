package com.saumya.fitness

import android.content.Context
import androidx.health.connect.client.HealthConnectClient
import androidx.health.connect.client.permission.HealthPermission
import androidx.health.connect.client.records.ActiveCaloriesBurnedRecord
import androidx.health.connect.client.records.BasalMetabolicRateRecord
import androidx.health.connect.client.records.BodyFatRecord
import androidx.health.connect.client.records.BodyWaterMassRecord
import androidx.health.connect.client.records.BoneMassRecord
import androidx.health.connect.client.records.ExerciseSessionRecord
import androidx.health.connect.client.records.LeanBodyMassRecord
import androidx.health.connect.client.records.Record
import androidx.health.connect.client.records.StepsRecord
import androidx.health.connect.client.records.WeightRecord
import androidx.health.connect.client.request.AggregateGroupByDurationRequest
import androidx.health.connect.client.request.AggregateGroupByPeriodRequest
import androidx.health.connect.client.request.ReadRecordsRequest
import androidx.health.connect.client.time.TimeRangeFilter
import java.time.Duration
import java.time.Instant
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.Period
import java.time.ZoneId
import java.time.format.DateTimeFormatter
import kotlin.reflect.KClass
import org.json.JSONArray
import org.json.JSONObject

/** Reads the last 30 days from Health Connect as the JSON that web/app.js (applyHealth) expects. */
object HealthData {
    private fun perm(type: KClass<out Record>) = HealthPermission.getReadPermission(type)
    val permissions = setOf(
        perm(StepsRecord::class), perm(ExerciseSessionRecord::class), perm(ActiveCaloriesBurnedRecord::class), perm(WeightRecord::class), perm(BodyFatRecord::class),
        perm(LeanBodyMassRecord::class), perm(BoneMassRecord::class), perm(BodyWaterMassRecord::class), perm(BasalMetabolicRateRecord::class),
    )

    suspend fun read(context: Context, client: HealthConnectClient, granted: Set<String>): JSONObject {
        val zone = ZoneId.systemDefault()
        val first = LocalDate.now().minusDays(29)
        val range = TimeRangeFilter.between(first.atStartOfDay(zone).toInstant(), Instant.now())
        val local = TimeRangeFilter.between(first.atStartOfDay(), LocalDate.now().plusDays(1).atStartOfDay())
        val days = JSONObject()
        fun day(d: LocalDate): JSONObject = days.optJSONObject(d.toString()) ?: JSONObject().also { days.put(d.toString(), it) }
        fun Instant.local() = LocalDateTime.ofInstant(this, zone)
        fun round(v: Double, places: Int) = Math.round(v * Math.pow(10.0, places.toDouble())) / Math.pow(10.0, places.toDouble())
        val can = { type: KClass<out Record> -> perm(type) in granted }

        // Health Connect's totals already remove overlaps between a phone and a watch.
        if (can(StepsRecord::class)) client.aggregateGroupByPeriod(AggregateGroupByPeriodRequest(setOf(StepsRecord.COUNT_TOTAL), local, Period.ofDays(1)))
            .forEach { b -> b.result[StepsRecord.COUNT_TOTAL]?.let { day(b.startTime.toLocalDate()).put("steps", it) } }
        if (can(ActiveCaloriesBurnedRecord::class)) client.aggregateGroupByPeriod(AggregateGroupByPeriodRequest(setOf(ActiveCaloriesBurnedRecord.ACTIVE_CALORIES_TOTAL), local, Period.ofDays(1)))
            .forEach { b -> b.result[ActiveCaloriesBurnedRecord.ACTIVE_CALORIES_TOTAL]?.inKilocalories?.takeIf { it >= 1 }?.let { day(b.startTime.toLocalDate()).put("active", Math.round(it)) } }

        // Records arrive oldest first, so the last one of each day wins.
        if (can(WeightRecord::class)) all(client, WeightRecord::class, range).forEach {
            day(it.time.local().toLocalDate()).put("kg", round(it.weight.inKilograms, 2)).put("from", sourceName(context, it.metadata.dataOrigin.packageName))
        }
        if (can(BodyFatRecord::class)) all(client, BodyFatRecord::class, range).filter { it.percentage.value > 0 }.forEach { day(it.time.local().toLocalDate()).put("fat", round(it.percentage.value, 1)) }
        fun body(at: Instant, name: String, value: Double, unit: String) {
            if (value <= 0) return
            val d = day(at.local().toLocalDate())
            val b = d.optJSONObject("body") ?: JSONObject().also { d.put("body", it) }
            b.put(name, JSONObject().put("v", round(value, 2)).put("u", unit))
        }
        if (can(LeanBodyMassRecord::class)) all(client, LeanBodyMassRecord::class, range).forEach { body(it.time, "Lean body mass", it.mass.inKilograms, "kg") }
        if (can(BoneMassRecord::class)) all(client, BoneMassRecord::class, range).forEach { body(it.time, "Bone mass", it.mass.inKilograms, "kg") }
        if (can(BodyWaterMassRecord::class)) all(client, BodyWaterMassRecord::class, range).forEach { body(it.time, "Body water mass", it.mass.inKilograms, "kg") }
        if (can(BasalMetabolicRateRecord::class)) all(client, BasalMetabolicRateRecord::class, range).forEach { body(it.time, "BMR", it.basalMetabolicRate.inKilocaloriesPerDay, "kcal") }

        val sessions = if (can(ExerciseSessionRecord::class)) all(client, ExerciseSessionRecord::class, range) else emptyList()
        // Extra information, so a problem here never stops the rest from arriving.
        if (can(StepsRecord::class)) runCatching { briskMinutes(client, zone, sessions) }.getOrNull()?.forEach { (d, minutes) -> day(d).put("brisk", minutes) }
        sessions.forEach {
            val minutes = Duration.between(it.startTime, it.endTime).toMinutes()
            if (minutes < 1) return@forEach
            val start = it.startTime.local()
            val d = day(start.toLocalDate())
            val list = d.optJSONArray("work") ?: JSONArray().also { a -> d.put("work", a) }
            list.put(JSONObject().put("t", start.format(DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm"))).put("n", typeName(it.exerciseType) ?: it.title?.take(60)?.ifBlank { null } ?: "Workout")
                .put("m", minutes).put("at", it.startTime.toEpochMilli()))
        }
        return JSONObject().put("from", first.toString()).put("days", days).put("can", JSONObject()
            .put("steps", can(StepsRecord::class)).put("brisk", can(StepsRecord::class)).put("active", can(ActiveCaloriesBurnedRecord::class)).put("kg", can(WeightRecord::class))
            .put("fat", can(BodyFatRecord::class)).put("work", can(ExerciseSessionRecord::class)))
    }

    private val finished = mutableMapOf<LocalDate, Int>()

    /**
     * Minutes of brisk walking on each of the last 8 days: 5-minute stretches with at least 100 steps a minute, outside recorded workouts.
     * Days that are over don't change, so they are worked out once each time the app starts.
     */
    private suspend fun briskMinutes(client: HealthConnectClient, zone: ZoneId, sessions: List<ExerciseSessionRecord>): Map<LocalDate, Int> {
        val today = LocalDate.now()
        val days = (0L..7L).map { today.minusDays(7 - it) }
        val from = days.first { it == today || it !in finished }
        val found = days.filter { it >= from }.associateWith { 0 }.toMutableMap()
        val request = AggregateGroupByDurationRequest(setOf(StepsRecord.COUNT_TOTAL), TimeRangeFilter.between(from.atStartOfDay(zone).toInstant(), Instant.now()), Duration.ofMinutes(5))
        client.aggregateGroupByDuration(request).forEach { b ->
            val steps = b.result[StepsRecord.COUNT_TOTAL] ?: 0L
            if (steps >= 500 && sessions.none { it.startTime < b.endTime && it.endTime > b.startTime }) {
                val d = b.startTime.atZone(zone).toLocalDate()
                found[d] = (found[d] ?: 0) + 5
            }
        }
        found.forEach { (d, minutes) -> if (d < today) finished[d] = minutes }
        return days.associateWith { found[it] ?: finished[it] ?: 0 }
    }

    private suspend fun <T : Record> all(client: HealthConnectClient, type: KClass<T>, range: TimeRangeFilter): List<T> {
        val out = mutableListOf<T>()
        var token: String? = null
        do {
            val page = client.readRecords(ReadRecordsRequest(recordType = type, timeRangeFilter = range, pageToken = token))
            out += page.records
            token = page.pageToken
        } while (!token.isNullOrEmpty())
        return out
    }

    private fun sourceName(context: Context, pkg: String): String =
        if ("arboleaf" in pkg) "Arboleaf"
        else runCatching { context.packageManager.run { getApplicationLabel(getApplicationInfo(pkg, 0)).toString() } }.getOrDefault("Health Connect")

    /** Names match the activity list in web/app.js, which estimates calories from them. */
    private fun typeName(type: Int): String? = when (type) {
        ExerciseSessionRecord.EXERCISE_TYPE_WALKING -> "Walking, brisk"
        ExerciseSessionRecord.EXERCISE_TYPE_RUNNING, ExerciseSessionRecord.EXERCISE_TYPE_RUNNING_TREADMILL -> "Running"
        ExerciseSessionRecord.EXERCISE_TYPE_BIKING, ExerciseSessionRecord.EXERCISE_TYPE_BIKING_STATIONARY -> "Cycling"
        ExerciseSessionRecord.EXERCISE_TYPE_STRENGTH_TRAINING, ExerciseSessionRecord.EXERCISE_TYPE_WEIGHTLIFTING -> "Strength training"
        ExerciseSessionRecord.EXERCISE_TYPE_HIGH_INTENSITY_INTERVAL_TRAINING -> "HIIT or circuits"
        ExerciseSessionRecord.EXERCISE_TYPE_YOGA -> "Yoga"
        ExerciseSessionRecord.EXERCISE_TYPE_PILATES -> "Pilates"
        ExerciseSessionRecord.EXERCISE_TYPE_SWIMMING_POOL, ExerciseSessionRecord.EXERCISE_TYPE_SWIMMING_OPEN_WATER -> "Swimming"
        ExerciseSessionRecord.EXERCISE_TYPE_ELLIPTICAL -> "Elliptical"
        ExerciseSessionRecord.EXERCISE_TYPE_HIKING -> "Hiking"
        ExerciseSessionRecord.EXERCISE_TYPE_BADMINTON -> "Badminton"
        ExerciseSessionRecord.EXERCISE_TYPE_CRICKET -> "Cricket"
        ExerciseSessionRecord.EXERCISE_TYPE_DANCING -> "Dancing"
        else -> null
    }
}

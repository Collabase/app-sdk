export const MIN_CRON_INTERVAL_MINUTES = 5;

const FIELD_PATTERN = /^(\*|\d+(-\d+)?)(\/\d+)?$/;

type Range = { min: number; max: number };

const RANGES: readonly Range[] = [
    { min: 0, max: 59 },
    { min: 0, max: 23 },
    { min: 1, max: 31 },
    { min: 1, max: 12 },
    { min: 0, max: 7 },
];

/** The values one cron field selects, or null when it is not a plain number, range, list or step. */
function expandField(field: string, { min, max }: Range): number[] | null {
    const values = new Set<number>();
    for (const part of field.split(",")) {
        if (!FIELD_PATTERN.test(part)) return null;
        const [span = "", stepText] = part.split("/");
        const step = stepText === undefined ? 1 : Number(stepText);
        if (step < 1) return null;
        const [startText, endText] = span === "*" ? [String(min), String(max)] : span.split("-");
        const start = Number(startText);
        const end = endText === undefined ? (stepText === undefined ? start : max) : Number(endText);
        if (start < min || end > max || start > end) return null;
        for (let value = start; value <= end; value += step) values.add(value);
    }
    return [...values].sort((a, b) => a - b);
}

function smallestGap(minutes: readonly number[], hours: readonly number[]): number {
    let gap = Number.POSITIVE_INFINITY;
    minutes.forEach((minute, index) => {
        const next = minutes[index + 1];
        if (next !== undefined) gap = Math.min(gap, next - minute);
    });
    const first = minutes[0];
    const last = minutes.at(-1);
    if (first === undefined || last === undefined) return gap;
    const hourSet = new Set(hours);
    // A run at the end of one hour and the start of the next counts as adjacent, also across midnight.
    if (hours.some((hour) => hourSet.has((hour + 1) % 24))) gap = Math.min(gap, 60 - last + first);
    return gap;
}

export type CronCheck = { ok: true } | { ok: false; message: string };

/**
 * Accepts a five-field cron expression with numbers, ranges, lists and steps, and refuses one that can fire
 * more often than every five minutes. A single minute in a single hour fires at most once per hour.
 */
export function checkCronSchedule(schedule: string): CronCheck {
    const fields = schedule.trim().split(/\s+/);
    if (fields.length !== 5) return { ok: false, message: "A schedule has five cron fields" };
    const expanded = fields.map((field, index) => expandField(field, RANGES[index] ?? RANGES[0] ?? { min: 0, max: 0 }));
    const [minutes, hours] = expanded;
    if (expanded.some((values) => values === null || values.length === 0) || !minutes || !hours)
        return { ok: false, message: "A schedule field is not a number, range, list or step in range" };
    if (smallestGap(minutes, hours) < MIN_CRON_INTERVAL_MINUTES)
        return {
            ok: false,
            message: `A schedule must not fire more often than every ${MIN_CRON_INTERVAL_MINUTES} minutes`,
        };
    return { ok: true };
}

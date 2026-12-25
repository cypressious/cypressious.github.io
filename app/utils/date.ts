/** Formats as "2025-08-29". */
export function formatIsoDate(date: string) {
    return new Date(date).toISOString().slice(0, 10);
}

/** Formats as "29 August 2025". */
export function formatLongDate(date: string) {
    return new Date(date).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC'
    });
}

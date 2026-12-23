/**
 * DST-Safe UTC Calendar-Date Arithmetic & RFC 5545 (.ics) PEF Deadline Utilities
 * Powering ElecPrep (https://elecprep.com/#pef-checklist) · MIT License · kverona LLC
 *
 * Avoids local-timezone midnight & Daylight Saving Time (23h / 25h day) off-by-one drift
 * that occurs with naive Date.now() + days * 86400000 or local Date("YYYY-MM-DD") parsing.
 */

const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Add an integer number of calendar days to an ISO date string ("YYYY-MM-DD") in pure UTC.
 * Validates that the input calendar date actually exists (rejects e.g. "2027-02-30").
 *
 * @param {string} isoStr - Trigger date in YYYY-MM-DD format
 * @param {number} days - Integer calendar days to add (positive, zero, or negative)
 * @returns {string|null} Resulting YYYY-MM-DD date or null if invalid
 */
export function addDaysIso(isoStr, days) {
  const m = ISO_DATE_RE.exec(isoStr || '');
  if (!m || !Number.isInteger(days)) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const base = new Date(Date.UTC(year, month - 1, day));
  if (
    base.getUTCFullYear() !== year ||
    base.getUTCMonth() !== month - 1 ||
    base.getUTCDate() !== day
  ) {
    return null;
  }
  const shifted = new Date(Date.UTC(year, month - 1, day + days));
  return shifted.toISOString().slice(0, 10);
}

/**
 * Compute an estimated PEF deadline from a trigger ISO date and local window config.
 *
 * @param {object} localConfig - Entry from data/pef-deadlines.json
 * @param {string} triggerIso - Trigger date YYYY-MM-DD
 * @param {string} [referenceTodayIso] - Optional deterministic "today" YYYY-MM-DD (defaults to current UTC date)
 * @returns {{ triggerIso: string, targetIso: string, diffDays: number, windowDays: number|null, isEstimate: true }|null}
 */
export function computePefDeadline(localConfig, triggerIso, referenceTodayIso) {
  if (!localConfig || !triggerIso) return null;
  const windowDays = Number.isInteger(localConfig.windowDays) ? localConfig.windowDays : null;
  const targetIso = windowDays !== null ? addDaysIso(triggerIso, windowDays) : addDaysIso(triggerIso, 0);
  if (!targetIso) return null;

  let refIso = referenceTodayIso;
  if (!refIso) {
    const now = new Date();
    refIso = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
      .toISOString()
      .slice(0, 10);
  }
  const refCheck = addDaysIso(refIso, 0);
  if (!refCheck) return null;

  const [ty, tm, td] = targetIso.split('-').map(Number);
  const [ry, rm, rd] = refCheck.split('-').map(Number);
  const diffDays = Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(ry, rm - 1, rd)) / 86400000);

  return {
    triggerIso,
    targetIso,
    diffDays,
    windowDays,
    isEstimate: true
  };
}

/**
 * Escape text according to RFC 5545 Section 3.3.11.
 * @param {string} value
 * @returns {string}
 */
export function escapeIcsText(value) {
  return String(value ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

/**
 * Fold long RFC 5545 lines to <= 72 characters using CRLF + single space continuation.
 * @param {string} line
 * @returns {string}
 */
export function foldIcsLine(line) {
  const s = String(line ?? '');
  if (s.length <= 72) return s;
  const parts = [];
  for (let i = 0; i < s.length; i += i === 0 ? 72 : 71) {
    parts.push((i === 0 ? '' : ' ') + s.slice(i, i + (i === 0 ? 72 : 71)));
  }
  return parts.join('\r\n');
}

/**
 * Generate an all-day RFC 5545 .ics calendar reminder with explicit [ESTIMATE] vs.
 * GOVERNING OFFICIAL RULE separation and 7d / 3d / 1d VALARM triggers.
 *
 * @param {object} localConfig
 * @param {string} triggerIso
 * @param {string} [dtStampUtc] - Optional deterministic DTSTAMP (YYYYMMDDTHHMMSSZ)
 * @returns {string|null}
 */
export function buildPefIcs(localConfig, triggerIso, dtStampUtc) {
  const calc = computePefDeadline(localConfig, triggerIso, triggerIso);
  if (!calc) return null;
  const dtStart = calc.targetIso.replace(/-/g, '');
  const nextIso = addDaysIso(calc.targetIso, 1);
  if (!nextIso) return null;
  const dtEnd = nextIso.replace(/-/g, '');
  const stamp = dtStampUtc || (new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z');
  const code = String(localConfig.code || 'local').toLowerCase();
  const summary = `[ESTIMATE] ${localConfig.localName} — PEF Cutoff (Verify Official Portal)`;
  const tzNote = localConfig.tz ? ` Timezone: ${localConfig.tz}.` : '';
  const desc = `ESTIMATED CALENDAR DATE ONLY (NOT AN OFFICIAL JATC PORTAL DEADLINE) — ${localConfig.localName}.${tzNote} GOVERNING OFFICIAL RULE: ${localConfig.fixedWindowNote} Always verify exact cutoff date, hour, and timezone directly on your official JATC notice.`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ElecPrep//PEF Deadline Tracker v25//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:elecprep-pef-${code}-${dtStart}@elecprep.com`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${dtStart}`,
    `DTEND;VALUE=DATE:${dtEnd}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(desc)}`
  ];
  if (localConfig.govUrl) lines.push(`URL:${localConfig.govUrl}`);
  lines.push(
    'BEGIN:VALARM',
    'TRIGGER:-P7D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText('7 days left — ' + summary)}`,
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-P3D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText('3 days left — ' + summary)}`,
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText('1 day left — ' + summary)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  );
  return lines.map(foldIcsLine).join('\r\n') + '\r\n';
}

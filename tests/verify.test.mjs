import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { addDaysIso, computePefDeadline, buildPefIcs } from '../src/pef-deadline.mjs';
import { reflectPoint, unfoldHoles, verifyGearTrain } from '../src/paper-folding-verifier.mjs';

const localsData = JSON.parse(fs.readFileSync(new URL('../data/verified-locals.json', import.meta.url), 'utf8'));
const pefData = JSON.parse(fs.readFileSync(new URL('../data/pef-deadlines.json', import.meta.url), 'utf8'));
const csvRaw = fs.readFileSync(new URL('../data/verified-locals.csv', import.meta.url), 'utf8').trim();

test('verified-locals.json matches 4-tier evidence counts (22 locals / 23 notices)', () => {
  assert.equal(localsData.revision, 'v30');
  assert.equal(localsData.records.length, 23);
  const distinctLocals = new Set(localsData.records.map((r) => r.local_number));
  assert.equal(distinctLocals.size, 22);

  const byTier = {};
  for (const r of localsData.records) {
    byTier[r.evidence_tier] = (byTier[r.evidence_tier] || 0) + 1;
    assert.ok(r.primary_source_urls.length >= 1, `Missing source URL for ${r.id}`);
    assert.ok(['2026-12-16', '2026-12-23', '2026-12-24', '2026-12-29'].includes(r.verified_date), `Unexpected verified_date ${r.verified_date} for ${r.id}`);
  }
  const l332 = localsData.records.find((r) => r.id === 'local-332-san-jose');
  assert.equal(l332.verified_date, '2026-12-23');
  assert.ok(l332.key_rules_and_deadlines.includes('November 1, 2027'));
  const l640 = localsData.records.find((r) => r.id === 'local-640-phoenix');
  assert.equal(l640.verified_date, '2026-12-23');
  assert.ok(l640.key_rules_and_deadlines.includes('4:00 PM MST'));
  const l481 = localsData.records.find((r) => r.id === 'local-481-indianapolis');
  assert.equal(l481.verified_date, '2026-12-23');
  assert.ok(l481.key_rules_and_deadlines.includes('PEF trigger reconciliation'));

  // v30 primary-source assertions
  const l26 = localsData.records.find((r) => r.id === 'local-26-dc');
  assert.equal(l26.verified_date, '2026-12-29');
  assert.ok(l26.key_rules_and_deadlines.includes('4,500'));
  assert.ok(l26.cycle_status_as_of_audit.includes('Spring 2028'));

  const l11 = localsData.records.find((r) => r.id === 'local-11-los-angeles');
  assert.equal(l11.verified_date, '2026-12-29');
  assert.ok(l11.cycle_status_as_of_audit.includes('Jan 11-15, 2027'));
  assert.ok(l11.key_rules_and_deadlines.includes('2,000'));

  const l46 = localsData.records.find((r) => r.id === 'local-46-seattle');
  assert.equal(l46.verified_date, '2026-12-29');
  assert.ok(l46.key_rules_and_deadlines.toLowerCase().includes('provisional'));

  const l613 = localsData.records.find((r) => r.id === 'local-613-atlanta');
  assert.equal(l613.verified_date, '2026-12-24');
  assert.ok(l613.exam_provider.includes('5/9'));

  assert.equal(byTier.tier_1_confirmed_eta_air, 7);
  assert.equal(byTier.tier_2_published_subjects_vendor_unnamed, 2);
  assert.equal(byTier.tier_3_confirmed_gan_aptitude, 10);
  assert.equal(byTier.tier_4_confirmed_pef_unspecified_exam_vendor, 4);
});

test('verified-locals.csv has header + 23 data rows', () => {
  const lines = csvRaw.split('\n');
  assert.equal(lines.length, 24);
});

test('pef-deadlines.json contains 12 locals and 96 checklist items', () => {
  assert.equal(pefData.locals_count, 12);
  assert.equal(pefData.items_total, 96);
  const actualItems = Object.values(pefData.locals).reduce((s, x) => s + x.items.length, 0);
  assert.equal(actualItems, 96);
});

test('DST-safe UTC addDaysIso handles spring-forward, fall-back, and leap years cleanly', () => {
  assert.equal(addDaysIso('2026-10-25', 14), '2026-11-08');
  assert.equal(addDaysIso('2026-10-20', 30), '2026-11-19');
  assert.equal(addDaysIso('2027-03-01', 14), '2027-03-15');
  assert.equal(addDaysIso('2027-03-10', 14), '2027-03-24');
  assert.equal(addDaysIso('2028-02-20', 14), '2028-03-05');
  assert.equal(addDaysIso('2027-02-29', 14), null);
  assert.equal(addDaysIso('2027-13-01', 14), null);
});

test('computePefDeadline and buildPefIcs separate [ESTIMATE] from GOVERNING OFFICIAL RULE', () => {
  const tx = pefData.locals.TX;
  const calc = computePefDeadline(tx, '2027-03-01', '2027-03-05');
  assert.equal(calc.targetIso, '2027-03-15');
  assert.equal(calc.diffDays, 10);
  assert.equal(calc.isEstimate, true);

  const ics = buildPefIcs(tx, '2027-03-01', '20261217T000000Z');
  const unfolded = ics.replace(/\r\n /g, '');
  assert.ok(unfolded.includes('DTSTART;VALUE=DATE:20270315'));
  assert.ok(unfolded.includes('DTEND;VALUE=DATE:20270316'));
  assert.ok(unfolded.includes('[ESTIMATE] Dallas–Fort Worth Local 20'));
  assert.ok(unfolded.includes('GOVERNING OFFICIAL RULE:'));
  assert.equal((unfolded.match(/BEGIN:VALARM/g) || []).length, 3);
  const maxLineLen = Math.max(...ics.split('\r\n').map((l) => l.length));
  assert.ok(maxLineLen <= 75, `RFC 5545 line folding exceeded 75 chars: ${maxLineLen}`);
});

test('2D Cartesian paper-folding reflection matches ElecPrep worked audit proof', () => {
  const singleFold = unfoldHoles([{ x: 0.44, y: 0.14 }], [{ type: 'vertical', c: 0.5 }]);
  assert.deepEqual(singleFold, [
    { x: 0.44, y: 0.14 },
    { x: 0.56, y: 0.14 }
  ]);

  const quadFold = unfoldHoles(
    [{ x: 0.25, y: 0.25 }],
    [{ type: 'vertical', c: 0.5 }, { type: 'horizontal', c: 0.5 }]
  );
  assert.deepEqual(quadFold, [
    { x: 0.25, y: 0.25 },
    { x: 0.25, y: 0.75 },
    { x: 0.75, y: 0.25 },
    { x: 0.75, y: 0.75 }
  ]);

  assert.deepEqual(reflectPoint({ x: 0.2, y: 0.8 }, { type: 'diag_main' }), { x: 0.8, y: 0.2 });
});

test('Idealized gear-train verifier matches ElecPrep worked audit proof', () => {
  const result = verifyGearTrain([20, 40, 10], 60, 'CW');
  assert.equal(result.outputRpm, 120);
  assert.equal(result.outputDirection, 'CW');
  assert.equal(result.intermediate[1].rpm, 30);
  assert.equal(result.intermediate[1].direction, 'CCW');
});

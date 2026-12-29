// Play styles for the two golfers. DOM-free: physics, the caddie, the HUD and tests all read this table.
// Differences stay modest. Hana keeps today's distances and gets a slightly wider strike zone.
// Daichi keeps today's timing and hits a little farther. Putts, Ren, and a missing style stay as they are.
export const STYLES = {
  hana: { id: 'hana', carry: 1, zone: 1.08, hint: 'Forgiving' },
  daichi: { id: 'daichi', carry: 1.07, zone: 1, hint: 'More distance' },
};

export const styleOf = (who) => STYLES[who] || null;

// Carry multiplier for a launched shot. Putts and unstyled shots (Ren, tests) stay at 1.
export function carryMul(shot) {
  if (!shot || shot.club === 'putter') return 1;
  const s = STYLES[shot.style];
  return s ? s.carry : 1;
}

// Strike-zone multiplier. Putts stay as they are today.
export function zoneMul(who, club) {
  if (club === 'putter') return 1;
  const s = STYLES[who];
  return s ? s.zone : 1;
}

export function clubCarry(base, who) {
  const s = STYLES[who];
  return base * (s ? s.carry : 1);
}

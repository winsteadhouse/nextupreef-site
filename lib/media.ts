// Filter media helpers, ported from the app (mobile/src/media/media.ts). A media entry is a
// maintenance reminder that also says what the media is (maintenance_reminders.media_kind).

export type MediaKind = 'carbon' | 'gfo' | 'chemipure_elite' | 'chemipure_blue' | 'purigen' | 'other';

export const MEDIA_KINDS: { id: MediaKind; label: string }[] = [
  { id: 'carbon', label: 'Carbon' },
  { id: 'gfo', label: 'GFO' },
  { id: 'chemipure_elite', label: 'Chemi-Pure Elite' },
  { id: 'chemipure_blue', label: 'Chemi-Pure Blue' },
  { id: 'purigen', label: 'Purigen' },
  { id: 'other', label: 'Other' },
];

export type ReminderRow = {
  id: string;
  name: string;
  media_kind: string | null;
  frequency_days: number | null;
  last_completed: string | null;
  next_due: string | null;
  snoozed_until: string | null;
};

/** Which media a reminder stands for, or null when it is an ordinary reminder. */
export function mediaKindOf(r: { name: string; media_kind?: string | null }): MediaKind | null {
  if (r.media_kind && MEDIA_KINDS.some((k) => k.id === r.media_kind)) return r.media_kind as MediaKind;
  if (r.media_kind) return 'other';
  const n = r.name.trim().toLowerCase();
  if (n === 'replace carbon') return 'carbon';
  if (n === 'replace gfo') return 'gfo';
  return null;
}

export function mediaLabel(r: { name: string; media_kind?: string | null }): string {
  const kind = mediaKindOf(r);
  if (kind && kind !== 'other') return MEDIA_KINDS.find((k) => k.id === kind)!.label;
  return r.name.replace(/^replace\s+/i, '').trim() || 'Media';
}

/** Whole days from today until the change is due; negative when overdue. */
export function daysUntilDue(nextDue: string | null, now = new Date()): number | null {
  if (!nextDue) return null;
  const [y, m, d] = nextDue.slice(0, 10).split('-').map(Number);
  const due = new Date(y, m - 1, d).getTime();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.round((due - today) / 864e5);
}

export function dueText(nextDue: string | null, now = new Date()): string {
  const n = daysUntilDue(nextDue, now);
  if (n == null) return '';
  if (n < 0) return `${-n} day${n === -1 ? '' : 's'} overdue`;
  if (n === 0) return 'due today';
  return `due in ${n} day${n === 1 ? '' : 's'}`;
}

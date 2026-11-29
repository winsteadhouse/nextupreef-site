// Presentational pieces shared by the Control & Integrations pages. No data access here.
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { ago, outletSeen, minsSince, type Tone } from '@/lib/devices';

export const DEG = String.fromCharCode(176);
export const pan: CSSProperties = { background: 'var(--panel)', border: '1px solid var(--hair)', borderRadius: 'var(--r)', padding: '15px 17px' };
const TONE: Record<Tone, [string, string]> = { good: ['var(--good)', 'rgba(54,216,155,.14)'], amber: ['var(--amber)', 'rgba(246,166,35,.14)'], bad: ['var(--bad)', 'rgba(255,93,93,.14)'], dim: ['var(--mid)', 'rgba(125,165,210,.10)'] };
export const toneColor = (t: Tone) => (t === 'dim' ? 'var(--dim)' : TONE[t][0]);

export function Pill({ text, tone }: { text: string; tone: Tone }) {
  const c = TONE[tone] || TONE.dim;
  return <span style={{ fontSize: 10, fontWeight: 700, color: c[0], background: c[1], padding: '3px 8px', borderRadius: 6, textTransform: 'uppercase', letterSpacing: '.4px', whiteSpace: 'nowrap' }}>{text}</span>;
}

export function StatusDot({ tone, size = 8 }: { tone: Tone; size?: number }) {
  const col = toneColor(tone);
  return <span style={{ width: size, height: size, borderRadius: 99, background: col, flex: 'none', boxShadow: tone === 'good' ? '0 0 0 3px rgba(54,216,155,.16)' : 'none' }} />;
}

export function InfoRow({ k, v, color, last }: { k: string; v: ReactNode; color?: string; last?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '7px 0', borderBottom: last ? 'none' : '1px solid var(--hair)', fontSize: 12.5 }}>
      <span style={{ color: 'var(--dim)', flex: 'none' }}>{k}</span>
      <span style={{ color: color || 'var(--hi)', fontWeight: 600, textAlign: 'right', minWidth: 0, overflowWrap: 'anywhere' }}>{v}</span>
    </div>
  );
}

export function SectionTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, margin: '24px 0 10px', flexWrap: 'wrap' }}>
      <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--hi)' }}>{children}</h2>
      {right ? <span style={{ fontSize: 12, color: 'var(--dim)' }}>{right}</span> : null}
    </div>
  );
}

export function DetailHeader({ title, sub, tone, status }: { title: string; sub: string; tone: Tone; status: string }) {
  return (
    <div>
      <div style={{ fontSize: 12.5, color: 'var(--dim)', display: 'flex', gap: 7, marginBottom: 10 }}>
        <Link href='/control' style={{ color: 'var(--mid)', textDecoration: 'none' }}>Control &amp; Integrations</Link><span>/</span>{title}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <h1>{title}</h1>
          <div style={{ fontSize: 13, color: 'var(--mid)', marginTop: 4 }}>{sub}</div>
        </div>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, color: toneColor(tone) }}><StatusDot tone={tone} />{status}</span>
      </div>
    </div>
  );
}

/** Plain-language checks: what is wrong, why, and what to do about it. */
export function Diagnosis({ items }: { items: { tone: Tone; text: ReactNode }[] }) {
  if (!items.length) return null;
  return (
    <div style={{ ...pan, marginTop: 16 }}>
      <div style={{ fontSize: 12.5, color: 'var(--mid)', marginBottom: 6, fontWeight: 600 }}>Troubleshooting</div>
      {items.map((it, i) => (
        <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '6px 0', fontSize: 13, color: 'var(--hi)', lineHeight: 1.5 }}>
          <span style={{ marginTop: 6 }}><StatusDot tone={it.tone} size={7} /></span><span>{it.text}</span>
        </div>
      ))}
    </div>
  );
}

export function Spark({ series, color, height = 30 }: { series: number[]; color: string; height?: number }) {
  if (!series || series.length < 2) return null;
  const w = 120, h = height;
  const min = Math.min(...series), max = Math.max(...series), span = (max - min) || 1;
  const dx = w / (series.length - 1);
  const Y = (v: number) => h - 2 - ((v - min) / span) * (h - 4);
  const path = series.map((v, i) => (i ? 'L' : 'M') + ' ' + (i * dx).toFixed(1) + ' ' + Y(v).toFixed(1)).join(' ');
  return <svg viewBox={'0 0 ' + w + ' ' + h} width='100%' height={h} preserveAspectRatio='none' style={{ display: 'block' }} aria-hidden><path d={path} fill='none' stroke={color} strokeWidth={1.6} strokeLinejoin='round' vectorEffect='non-scaling-stroke' /></svg>;
}

export function ProbeTile({ label, value, unit, dec, lo, hi, series, color, updated, source, emptyText }: { label: string; value: number | null; unit: string; dec: number; lo: number | null; hi: number | null; series: number[]; color: string; updated: string | null; source: string | null; emptyText: string }) {
  const inRange = value != null && lo != null && hi != null ? value >= lo && value <= hi : null;
  const age = minsSince(updated);
  const stale = value != null && (age == null || age > 180);
  return (
    <div style={{ ...pan, border: '1px solid ' + (inRange === false ? 'rgba(255,93,93,.34)' : 'var(--hair)') }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12.5, color: 'var(--mid)' }}><span style={{ width: 8, height: 8, borderRadius: 2, background: color, flex: 'none' }} />{label}</span>
        {value == null ? <Pill text='no data' tone='dim' /> : inRange == null ? null : <Pill text={inRange ? 'in range' : (lo != null && value < lo ? 'low' : 'high')} tone={inRange ? 'good' : 'bad'} />}
      </div>
      {value == null ? (
        <div style={{ fontSize: 13, color: 'var(--dim)', marginTop: 14, marginBottom: 6 }}>{emptyText}</div>
      ) : (
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 7, marginTop: 8 }}>
            <span style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-.5px', color: inRange === false ? 'var(--bad)' : 'var(--hi)' }}>{value.toFixed(dec)}</span>
            <span style={{ fontSize: 12.5, color: 'var(--dim)' }}>{unit}</span>
            {stale ? <span style={{ marginLeft: 'auto', fontSize: 10.5, fontWeight: 700, color: 'var(--amber)', textTransform: 'uppercase', letterSpacing: '.4px' }}>stale</span> : null}
          </div>
          <div style={{ marginTop: 10, height: 30 }}><Spark series={series} color={color} /></div>
          <div style={{ fontSize: 11, color: 'var(--dim)', marginTop: 8 }}>
            {(lo != null && hi != null ? 'target ' + lo + ' to ' + hi + ' · ' : '') + 'updated ' + ago(updated) + (source ? ' from ' + source : '')}
          </div>
        </div>
      )}
    </div>
  );
}

export function Metric({ k, v }: { k: string; v: string }) {
  return <div><div style={{ fontSize: 10, color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '.4px' }}>{k}</div><div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--hi)', marginTop: 1 }}>{v}</div></div>;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export function OutletCard({ o, spark, avgOn, lastDose, children }: { o: any; spark: number[]; avgOn?: number; lastDose?: any; children?: ReactNode }) {
  const seen = outletSeen(o);
  const online = (minsSince(seen) ?? Infinity) <= 30;
  const on = !!o.last_output_on;
  const isDoser = o.equipment_kind === 'doser';
  const watts = o.last_watts != null ? Number(o.last_watts) : null;
  return (
    <div style={{ ...pan, padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '13px 15px 10px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--hi)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{o.display_name}</div>
          <div style={{ fontSize: 11.5, color: 'var(--dim)', marginTop: 2, textTransform: 'capitalize' }}>{(o.equipment_kind || 'outlet') + ' · ' + (o.brand ? String(o.brand).replace(/_/g, ' ') : 'shelly')}</div>
        </div>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: online ? 'var(--good)' : 'var(--dim)', flex: 'none' }}><StatusDot tone={online ? 'good' : 'dim'} size={7} />{online ? 'online' : 'seen ' + ago(seen)}</span>
      </div>
      <div style={{ padding: '0 15px', display: 'flex', alignItems: 'center', gap: 12, opacity: online ? 1 : 0.6 }} title={online ? undefined : 'Last known state, as of ' + ago(o.last_state_at)}>
        <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: '.5px', color: on ? 'var(--good)' : 'var(--dim)', background: on ? 'rgba(54,216,155,.14)' : 'rgba(125,165,210,.08)', border: '1px solid ' + (on ? 'rgba(54,216,155,.3)' : 'var(--hair)'), borderRadius: 7, padding: '5px 12px' }}>{on ? 'ON' : 'OFF'}</span>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          {watts != null ? <Metric k='Power' v={watts.toFixed(1) + ' W'} /> : null}
          {o.last_voltage != null ? <Metric k='Volts' v={Number(o.last_voltage).toFixed(0) + ' V'} /> : null}
          {o.last_temperature_c != null ? <Metric k='Device' v={(Number(o.last_temperature_c) * 9 / 5 + 32).toFixed(0) + DEG + 'F'} /> : null}
        </div>
      </div>
      <div style={{ height: 34, marginTop: 8 }}><Spark series={spark} color={on ? '#36D89B' : '#5B8DEF'} /></div>
      {avgOn != null ? <div style={{ padding: '0 15px 2px', fontSize: 11, color: 'var(--mid)' }}>{avgOn.toFixed(1) + ' h/day on · 7-day average'}</div> : null}
      {o.last_error ? <div style={{ padding: '4px 15px 0', fontSize: 11.5, color: 'var(--bad)' }}>{'Last error: ' + String(o.last_error).slice(0, 140)}</div> : null}
      {children ? <div style={{ padding: '10px 15px 0' }}>{children}</div> : null}
      <div style={{ marginTop: 'auto', padding: '10px 15px 13px', borderTop: '1px solid var(--hair)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: 'var(--dim)', gap: 8 }}>
        <span>{o.local_ip || 'no IP saved'}</span>
        <span>{isDoser ? (lastDose ? 'last dose ' + ago(lastDose.dosed_at) : (o.flow_rate_ml_per_sec ? Number(o.flow_rate_ml_per_sec).toFixed(2) + ' mL/s' : 'doser')) : 'state from ' + ago(o.last_state_at)}</span>
      </div>
    </div>
  );
}
/* eslint-enable @typescript-eslint/no-explicit-any */

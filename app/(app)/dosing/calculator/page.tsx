/* eslint-disable @typescript-eslint/no-explicit-any -- PostgREST rows are untyped in the portal */
import { daysAgoIso } from '@/lib/devices';
import type { Metadata } from 'next';
import Link from 'next/link';
import { loadContext } from '@/lib/devices-server';
import type { DosingProduct } from '@/lib/dosing-constants';
import type { Pt, TestParam } from '@/lib/dosing-math';
import CalculatorClient from './CalculatorClient';

export const metadata: Metadata = { title: 'Dose Calculator', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';
const DEFAULT_TARGET: Record<TestParam, number> = { alk: 8.5, ca: 430, mg: 1350 };

export default async function CalculatorPage({ searchParams }: { searchParams: Promise<{ param?: string; productId?: string }> }) {
  const sp = await searchParams;
  const { supabase, user, tank, canControl } = await loadContext();
  const head = (
    <div>
      <div style={{ fontSize: 12.5, color: 'var(--dim)', display: 'flex', gap: 7, marginBottom: 10 }}><Link href='/dosing' style={{ color: 'var(--mid)', textDecoration: 'none' }}>Dosing</Link><span>/</span>Dose calculator</div>
      <h1>Dose calculator</h1>
      <p style={{ color: 'var(--mid)', fontSize: 13.5, lineHeight: 1.6, marginTop: 6, maxWidth: 640 }}>Dial in the daily dose that holds alkalinity, calcium or magnesium steady from your own tests, or plan a one-time correction that never rises faster than is safe. Same maths as the app.</p>
    </div>
  );
  if (!tank || !user) return <div>{head}<p style={{ color: 'var(--mid)', marginTop: 12 }}>Add a tank in the app first.</p></div>;
  if (!canControl) return <div>{head}<p style={{ color: 'var(--mid)', marginTop: 12 }}>The dose calculator is part of Pro.</p></div>;

  // Same queries as the app (mobile/app/control/dose-calculator.tsx).
  const [tankRes, prodRes, logRes, doseRes] = await Promise.all([
    supabase.from('tanks').select('display_gallons, sump_gallons, default_params').eq('id', tank.id).maybeSingle(),
    supabase.from('dosing_products').select('*').eq('tank_id', tank.id).eq('is_active', true),
    // Newest first, and only rows that carry one of these three: hourly controller rows must not push the newest tests out.
    supabase.from('parameter_logs').select('logged_at, alk, ca, mg').eq('tank_id', tank.id).gte('logged_at', daysAgoIso(45)).or('alk.not.is.null,ca.not.is.null,mg.not.is.null').order('logged_at', { ascending: false }).limit(1000),
    supabase.from('dose_events').select('product_id, dosed_at').eq('tank_id', tank.id).in('source', ['user_log', 'manual']).gte('dosed_at', daysAgoIso(45)).order('dosed_at', { ascending: false }).limit(500),
  ]);
  const t = tankRes.data as any;
  const gallons = (Number(t?.display_gallons) || 0) + (Number(t?.sump_gallons) || 0);
  const tg = t?.default_params?.targets ?? {};
  const mid = (k: TestParam) => { const x = tg[k]; return x && Number.isFinite(Number(x.min)) && Number.isFinite(Number(x.max)) ? (Number(x.min) + Number(x.max)) / 2 : DEFAULT_TARGET[k]; };
  const targets = { alk: Number(mid('alk').toFixed(1)), ca: Math.round(mid('ca')), mg: Math.round(mid('mg')) };

  const series: Record<TestParam, Pt[]> = { alk: [], ca: [], mg: [] };
  for (const l of (logRes.data ?? []) as any[]) {
    const tt = new Date(l.logged_at).getTime();
    (['alk', 'ca', 'mg'] as TestParam[]).forEach((k) => { if (l[k] != null && Number.isFinite(Number(l[k]))) series[k].push({ t: tt, v: Number(l[k]) }); });
  }
  (['alk', 'ca', 'mg'] as TestParam[]).forEach((k) => series[k].sort((a, b) => a.t - b.t));
  const handDoses: Record<string, number[]> = {};
  for (const e of (doseRes.data ?? []) as any[]) if (e.product_id) (handDoses[e.product_id] ||= []).push(new Date(e.dosed_at).getTime());

  const param = (['alk', 'ca', 'mg'].includes(String(sp.param)) ? sp.param : 'alk') as TestParam;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 760 }}>
      {head}
      <CalculatorClient tankId={tank.id} tankName={tank.name} gallons={gallons} targets={targets} products={(prodRes.data ?? []) as DosingProduct[]} series={series} handDoses={handDoses} initialParam={param} initialProduct={sp.productId ?? null} />
    </div>
  );
}

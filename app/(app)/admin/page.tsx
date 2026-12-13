import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import AdminClient from './AdminClient';

// Always render fresh: these show live data, so never serve a cached copy.
export const dynamic = 'force-dynamic';

const ADMIN_ID = '311089a8-5d8f-4e8d-a3d6-97d35bd89e60';

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.id !== ADMIN_ID) redirect('/dashboard');
  const [m, s, u, e, n, x, q, g, h] = await Promise.all([
    supabase.rpc('admin_metrics'),
    supabase.rpc('admin_timeseries', { days: 90 }),
    supabase.rpc('admin_recent_users', { lim: 5000 }),
    supabase.rpc('admin_engagement'),
    supabase.rpc('admin_notifications', { p_days: 30 }),
    supabase.rpc('admin_extra'),
    supabase.rpc('admin_ai_quality'),
    supabase.rpc('admin_ai_overview'),
    supabase.rpc('admin_integrations'),
  ]);
  return (
    <AdminClient
      metrics={m.data}
      series={(s.data ?? []) as Record<string, number>[]}
      users={(u.data ?? []) as Record<string, unknown>[]}
      engagement={(e.data ?? null) as Record<string, unknown> | null}
      notifications={(n.data ?? []) as Record<string, unknown>[]}
      extra={(x.data ?? null) as Record<string, unknown> | null}
      aiQuality={(q.data ?? null) as Record<string, unknown> | null}
      aiOverview={(g.data ?? null) as Record<string, unknown> | null}
      integrations={(h.data ?? null) as Record<string, unknown> | null}
    />
  );
}

import { SupabaseClient } from 'https://esm.sh/@supabase/supabase-js@2';

/**
 * WHO MAY SET UP WHOSE ACCOUNT (§38).
 *
 * Connecting a Google account or a Stripe account used to be an admin-only action, which
 * made every personal credential someone else's errand: an admin pressed the button and
 * the worker had to be standing at their screen to pass the consent form, or hand over
 * their password. That is the opposite of a personal connection.
 *
 * So the rule is: an owner/admin of the organisation, OR the worker themselves. Both
 * because an admin still needs to set up a worker who does not want to deal with it, and
 * because the person whose mailbox and bank account it is must be able to do it alone.
 *
 * ⚠ The org is always derived from the WORKER, never read from the request. Otherwise an
 * admin of org A could pass a staffId from org B and bind a credential to someone else's
 * worker — the same rule connect-google-start already states for its own reason.
 */
export interface StaffActor {
  ok: boolean;
  /** Set when ok: the organisation that worker belongs to. */
  orgId: string;
  /** True when the caller IS the worker rather than an admin acting for them. */
  isSelf: boolean;
  /** 'unknown_worker' | 'forbidden' — the HTTP status is the caller's to choose. */
  error?: 'unknown_worker' | 'forbidden';
}

export async function actorForStaff(
  service: SupabaseClient, userId: string, staffId: string,
): Promise<StaffActor> {
  const { data: staff } = await service.from('staff')
    .select('org_id, user_id').eq('id', staffId).is('deleted_at', null).maybeSingle();
  if (!staff) return { ok: false, orgId: '', isSelf: false, error: 'unknown_worker' };

  const orgId = staff.org_id as string;
  const isSelf = (staff.user_id as string | null) === userId;
  if (isSelf) return { ok: true, orgId, isSelf: true };

  const { data: member } = await service.from('org_members')
    .select('role').eq('org_id', orgId).eq('user_id', userId).maybeSingle();
  if (!member || !['owner', 'admin'].includes(member.role as string)) {
    return { ok: false, orgId, isSelf: false, error: 'forbidden' };
  }
  return { ok: true, orgId, isSelf: false };
}

/** Owner/admin of this organisation. The org-level half of the same question. */
export async function isOrgAdmin(
  service: SupabaseClient, userId: string, orgId: string,
): Promise<boolean> {
  const { data } = await service.from('org_members')
    .select('role').eq('org_id', orgId).eq('user_id', userId).maybeSingle();
  return !!data && ['owner', 'admin'].includes(data.role as string);
}

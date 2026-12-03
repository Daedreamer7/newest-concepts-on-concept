import { createClient } from '@/lib/supabase/server'
import { requireOrganization } from './tenant-scope'
import type { Database } from '@/lib/supabase/database.types'

type EventRow = Database['public']['Tables']['events']['Row']
type InvoiceRow = Database['public']['Tables']['billing_invoices']['Row']
type ProjectRow = Database['public']['Tables']['projects']['Row']

// ---------- helpers ----------

function fmtDate(iso: string | null) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function fmtTime(iso: string | null) {
  if (!iso) return ''
  return new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

function fmtUsd(n: number | null) {
  if (n == null) return '$0.00'
  return `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

function monthKey(date: Date) {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`
}

async function resolveScope() {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error || !user) throw new Error('Authentication required')
  const { data: profile, error: profileError } = await supabase.from('users').select('*').eq('id', user.id).maybeSingle()
  const account = profile as { role?: string; status?: string } | null
  if (profileError || account?.status !== 'active' || !['admin', 'super_admin', 'client'].includes(account?.role ?? '')) {
    throw new Error('Account access is unavailable')
  }
  const orgId = requireOrganization(user)
  const { data: memberships, error: membershipError } = await supabase
    .from('company_members').select('company_id').eq('user_id', user.id).not('joined_at', 'is', null)
  if (membershipError) throw new Error('Unable to verify company membership')
  // Companies and organizations are distinct entities; do not equate their IDs.
  const companyIds = (memberships ?? []).map(member => member.company_id)
  return { orgId, companyIds }
}

// ---------- events ----------

function mapEvent(e: EventRow) {
  return {
    id: e.id,
    name: e.title,
    url: `/dashboard/events/${e.id}`,
    date: fmtDate(e.start_date),
    time: fmtTime(e.start_date),
    location: e.location_details ?? '—',
    totalRevenue: '—',
    totalRevenueChange: '—',
    ticketsAvailable: e.max_attendees ?? 0,
    ticketsSold: e.attendee_count ?? 0,
    ticketsSoldChange: '—',
    pageViews: '—',
    pageViewsChange: '—',
    status: e.status ?? 'active',
    imgUrl: e.cover_image_url ?? '/placeholder.svg',
    thumbUrl: e.cover_image_url ?? '/placeholder.svg',
  }
}

export async function getEvents() {
  const { orgId } = await resolveScope()
  const supabase = await createClient()
  const { data } = await supabase
    .from('events')
    .select('*')
    .eq('org_id', orgId)
    .order('start_date', { ascending: false })
    .limit(50)

  return (data ?? []).map(mapEvent)
}

export async function getEvent(id: string) {
  const { orgId } = await resolveScope()
  const supabase = await createClient()
  const { data } = await supabase.from('events').select('*').eq('id', id).eq('org_id', orgId).single()
  if (!data) return null
  return mapEvent(data)
}

// ---------- invoices (used where "orders" were) ----------

function mapInvoice(inv: InvoiceRow) {
  return {
    id: inv.id,
    url: `/dashboard/orders/${inv.id}`,
    date: fmtDate(inv.invoice_date),
    amount: {
      usd: fmtUsd(inv.amount_due),
      paid: fmtUsd(inv.amount_paid),
      fee: '—',
      net: fmtUsd(inv.amount_due - (inv.amount_paid ?? 0)),
    },
    payment: {
      transactionId: inv.stripe_invoice_id ?? inv.invoice_number,
      card: { number: '****', type: '—', expiry: '—' },
    },
    customer: {
      name: inv.description ?? 'Customer',
      email: '—',
      address: '—',
      country: '—',
      countryFlagUrl: '/flags/us.svg',
    },
    event: {
      id: inv.id,
      name: inv.description ?? inv.invoice_number,
      url: `/dashboard/events/${inv.id}`,
      thumbUrl: '/placeholder.svg',
    },
    status: inv.status,
    invoiceNumber: inv.invoice_number,
  }
}

export async function getOrders() {
  const { orgId } = await resolveScope()
  const supabase = await createClient()
  const { data } = await supabase
    .from('billing_invoices')
    .select('*')
    .eq('org_id', orgId)
    .order('invoice_date', { ascending: false })
    .limit(50)

  return (data ?? []).map(mapInvoice)
}

export async function getRecentOrders() {
  const { orgId } = await resolveScope()
  const supabase = await createClient()
  const { data } = await supabase
    .from('billing_invoices')
    .select('*')
    .eq('org_id', orgId)
    .order('invoice_date', { ascending: false })
    .limit(10)

  return (data ?? []).map(mapInvoice)
}

export async function getOrder(id: string) {
  const { orgId } = await resolveScope()
  const supabase = await createClient()
  const { data } = await supabase.from('billing_invoices').select('*').eq('id', id).eq('org_id', orgId).single()
  if (!data) return null
  return mapInvoice(data)
}

export async function getEventOrders(id: string): Promise<ReturnType<typeof mapInvoice>[]> {
  void id
  await resolveScope()
  // The schema has no verified event-to-invoice relation. Do not present
  // unrelated tenant invoices as orders for this event.
  return []
}

// ---------- projects ----------

export async function getProjects() {
  const { companyIds } = await resolveScope()
  const supabase = await createClient()
  const { data } = await supabase
    .from('projects')
    .select('*')
    .in('company_id', companyIds)
    .order('created_at', { ascending: false })
    .limit(50)

  return data ?? []
}

// ---------- stats ----------

export async function getDashboardStats() {
  const { orgId, companyIds } = await resolveScope()
  const supabase = await createClient()

  const { count: invoiceCount } = await supabase
    .from('billing_invoices')
    .select('*', { count: 'exact', head: true })
    .eq('org_id', orgId)

  const { data: invoices } = await supabase
    .from('billing_invoices')
    .select('amount_due, amount_paid')
    .eq('org_id', orgId)

  const totalRevenue = (invoices ?? []).reduce((sum, inv) => sum + (inv.amount_paid ?? 0), 0)
  const totalOutstanding = (invoices ?? []).reduce((sum, inv) => sum + (inv.amount_due - (inv.amount_paid ?? 0)), 0)

  const { count: eventCount } = await supabase
    .from('events')
    .select('*', { count: 'exact', head: true })
    .eq('org_id', orgId)

  const { count: projectCount } = await supabase
    .from('projects')
    .select('*', { count: 'exact', head: true })
    .in('company_id', companyIds)

  return {
    totalRevenue: fmtUsd(totalRevenue),
    totalOutstanding: fmtUsd(totalOutstanding),
    invoiceCount: invoiceCount ?? 0,
    eventCount: eventCount ?? 0,
    projectCount: projectCount ?? 0,
  }
}

export async function getAdvancedDashboardData() {
  const { orgId, companyIds } = await resolveScope()
  const supabase = await createClient()
  const nowIso = new Date().toISOString()

  const invoiceQuery = supabase
    .from('billing_invoices')
    .select('id, org_id, invoice_number, invoice_date, due_date, amount_due, amount_paid, status, description, created_at')
    .eq('org_id', orgId)
    .order('invoice_date', { ascending: false })
    .limit(200)


  const eventQuery = supabase
    .from('events')
    .select('id, org_id, title, start_date, end_date, status, attendee_count, max_attendees, created_at')
    .eq('org_id', orgId)
    .order('start_date', { ascending: false })
    .limit(200)


  const projectQuery = supabase
    .from('projects')
    .select('id, company_id, slug, deployed, billing_plan, created_at, updated_at')
    .in('company_id', companyIds)
    .order('created_at', { ascending: false })
    .limit(200)


  const results = await Promise.all([
    invoiceQuery,
    eventQuery,
    projectQuery,
  ])
  if (results.some(result => result.error)) throw new Error('Unable to load dashboard reports. Please retry.')
  const [{ data: invoices }, { data: events }, { data: projects }] = results

  const invoiceRows = (invoices ?? []) as Pick<
    InvoiceRow,
    'id' | 'org_id' | 'invoice_number' | 'invoice_date' | 'due_date' | 'amount_due' | 'amount_paid' | 'status' | 'description' | 'created_at'
  >[]
  const eventRows = (events ?? []) as Pick<
    EventRow,
    'id' | 'org_id' | 'title' | 'start_date' | 'end_date' | 'status' | 'attendee_count' | 'max_attendees' | 'created_at'
  >[]
  const projectRows = (projects ?? []) as Pick<ProjectRow, 'id' | 'company_id' | 'slug' | 'deployed' | 'billing_plan' | 'created_at' | 'updated_at'>[]

  const totalCollected = invoiceRows.reduce((sum, inv) => sum + (inv.amount_paid ?? 0), 0)
  const totalOutstandingRaw = invoiceRows.reduce((sum, inv) => sum + Math.max(0, inv.amount_due - (inv.amount_paid ?? 0)), 0)
  const averageInvoiceValue = invoiceRows.length > 0 ? totalCollected / invoiceRows.length : 0

  const paidInvoices = invoiceRows.filter((inv) => (inv.status ?? '').toLowerCase() === 'paid').length
  const openInvoices = invoiceRows.filter((inv) => ['open', 'pending', 'draft'].includes((inv.status ?? '').toLowerCase())).length
  const overdueInvoices = invoiceRows.filter((inv) => {
    if (!inv.due_date) return false
    const due = new Date(inv.due_date)
    return due < new Date(nowIso) && (inv.amount_paid ?? 0) < inv.amount_due
  }).length

  const upcomingEvents = eventRows.filter((evt) => evt.start_date > nowIso).length
  const completedEvents = eventRows.filter((evt) => evt.end_date < nowIso).length
  const activeEvents = eventRows.filter((evt) => ['active', 'live', 'published'].includes((evt.status ?? '').toLowerCase())).length

  const totalCapacity = eventRows.reduce((sum, evt) => sum + (evt.max_attendees ?? 0), 0)
  const totalAttendees = eventRows.reduce((sum, evt) => sum + (evt.attendee_count ?? 0), 0)
  const attendanceFillRate = totalCapacity > 0 ? Math.round((totalAttendees / totalCapacity) * 100) : 0

  const deployedProjects = projectRows.filter((proj) => proj.deployed === true).length
  const pipelineProjects = projectRows.filter((proj) => proj.deployed !== true).length
  const billedProjects = projectRows.filter((proj) => !!proj.billing_plan).length

  const trendMonths = Array.from({ length: 6 }, (_, i) => {
    const d = new Date()
    d.setUTCMonth(d.getUTCMonth() - (5 - i))
    return {
      key: monthKey(d),
      label: d.toLocaleDateString('en-US', { month: 'short' }),
    }
  })

  const collectedByMonth = new Map<string, number>()
  for (const inv of invoiceRows) {
    const date = new Date(inv.invoice_date)
    const key = monthKey(date)
    collectedByMonth.set(key, (collectedByMonth.get(key) ?? 0) + (inv.amount_paid ?? 0))
  }

  const collectionsTrend = trendMonths.map((m) => ({
    label: m.label,
    key: m.key,
    collected: collectedByMonth.get(m.key) ?? 0,
  }))

  const overdueBuckets = [
    { label: '0-7 days', count: 0, amount: 0, min: 0, max: 7 },
    { label: '8-30 days', count: 0, amount: 0, min: 8, max: 30 },
    { label: '31-60 days', count: 0, amount: 0, min: 31, max: 60 },
    { label: '61+ days', count: 0, amount: 0, min: 61, max: Number.POSITIVE_INFINITY },
  ]

  for (const inv of invoiceRows) {
    if (!inv.due_date) continue
    const due = new Date(inv.due_date)
    const outstanding = Math.max(0, inv.amount_due - (inv.amount_paid ?? 0))
    if (outstanding <= 0 || due >= new Date(nowIso)) continue

    const daysOverdue = Math.floor((new Date(nowIso).getTime() - due.getTime()) / (1000 * 60 * 60 * 24))
    const bucket = overdueBuckets.find((b) => daysOverdue >= b.min && daysOverdue <= b.max)
    if (!bucket) continue
    bucket.count += 1
    bucket.amount += outstanding
  }

  return {
    hero: {
      totalProjects: projectRows.length,
      deployedProjects,
      pipelineProjects,
      totalEvents: eventRows.length,
      upcomingEvents,
      totalInvoices: invoiceRows.length,
    },
    finance: {
      collected: fmtUsd(totalCollected),
      outstanding: fmtUsd(totalOutstandingRaw),
      averageInvoiceValue: fmtUsd(averageInvoiceValue),
      overdueCount: overdueInvoices,
      paidCount: paidInvoices,
      openCount: openInvoices,
    },
    operations: {
      attendanceFillRate,
      activeEvents,
      completedEvents,
      billedProjects,
    },
    scope: {
      orgId,
      isOrgScoped: !!orgId,
    },
    trends: {
      collections: collectionsTrend,
    },
    aging: overdueBuckets.map((bucket) => ({
      label: bucket.label,
      count: bucket.count,
      amount: bucket.amount,
      amountFormatted: fmtUsd(bucket.amount),
    })),
    recentProjects: projectRows.slice(0, 6).map((proj) => ({
      id: proj.id,
      slug: proj.slug,
      deployed: proj.deployed === true,
      billingPlan: proj.billing_plan,
      createdAt: proj.created_at,
    })),
    recentInvoices: invoiceRows.slice(0, 8).map((inv) => ({
      id: inv.id,
      invoiceNumber: inv.invoice_number,
      status: inv.status,
      amountDue: inv.amount_due,
      amountPaid: inv.amount_paid,
      description: inv.description,
      invoiceDate: inv.invoice_date,
      dueDate: inv.due_date,
    })),
  }
}

// getCountries() moved to @/lib/countries.ts (client-safe)

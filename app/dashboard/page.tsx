import { Badge } from '@/components/catalyst/badge'
import { Divider } from '@/components/catalyst/divider'
import { Subheading } from '@/components/catalyst/heading'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/catalyst/table'
import { getAdvancedDashboardData } from '@/lib/dashboard-data'
import {
  BanknotesIcon,
  CalendarDaysIcon,
  ChartBarSquareIcon,
  CheckCircleIcon,
  ClipboardDocumentCheckIcon,
  ClockIcon,
  CubeIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  FolderIcon,
  RectangleStackIcon,
  RocketLaunchIcon,
} from '@heroicons/react/24/outline'
import Link from 'next/link'
import type { ElementType } from 'react'

export function Stat({ title, value, change }: { title: string; value: string; change: string }) {
  return (
    <div>
      <Divider />
      <div className="mt-6 text-lg/6 font-medium sm:text-sm/6">{title}</div>
      <div className="mt-3 text-3xl/8 font-semibold sm:text-2xl/8">{value}</div>
      <div className="mt-3 text-sm/6 sm:text-xs/6">
        <Badge color={change.startsWith('+') ? 'lime' : 'pink'}>{change}</Badge>{' '}
        <span className="text-muted-foreground">from last week</span>
      </div>
    </div>
  )
}

function MetricCard({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: ElementType
  label: string
  value: string | number
  sub?: string
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand/10">
          <Icon className="size-5 text-brand" />
        </span>
        {sub ? <span className="text-xs text-muted-foreground">{sub}</span> : null}
      </div>
      <p className="mt-3 text-2xl font-semibold text-foreground">{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  )
}

function kpiColor(status?: string | null) {
  const normalized = (status ?? '').toLowerCase()
  if (normalized === 'paid') return 'lime'
  if (normalized === 'open' || normalized === 'pending' || normalized === 'draft') return 'amber'
  if (normalized === 'overdue') return 'rose'
  return 'zinc'
}

function fmtUsd(value: number | null) {
  return `$${(value ?? 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

function SparkBars({ points }: { points: Array<{ label: string; collected: number }> }) {
  const max = Math.max(...points.map((p) => p.collected), 1)

  return (
    <div className="mt-4 grid grid-cols-6 gap-2">
      {points.map((point) => {
        const height = Math.max(8, Math.round((point.collected / max) * 64))
        return (
          <div key={point.label} className="flex flex-col items-center gap-2">
            <div className="flex h-20 w-full items-end rounded-md bg-brand/5 px-1">
              <div className="w-full rounded-sm bg-brand/70" style={{ height }} />
            </div>
            <div className="text-[11px] text-muted-foreground">{point.label}</div>
          </div>
        )
      })}
    </div>
  )
}

export default async function DashboardHome() {
  const data = await getAdvancedDashboardData()

  const greeting =
    new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="space-y-8">
      <p className="text-sm text-muted-foreground">Summary of up to 200 recent invoices, events, and projects in your authorized scope. These figures are not an all-time financial report.</p>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">{greeting}, Concepts Team</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Badge color="rose">Advanced Dashboard</Badge>
            <Badge color={data.scope.isOrgScoped ? 'lime' : 'amber'}>
              {data.scope.isOrgScoped ? 'Org scoped' : 'Fallback scope'}
            </Badge>
            <span>·</span>
            <span>{data.hero.totalProjects} projects</span>
            <span>·</span>
            <span>{data.hero.totalEvents} events</span>
            <span>·</span>
            <span>{data.hero.totalInvoices} invoices</span>
          </div>
        </div>
        <Link
          href="/dashboard/settings"
          className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:bg-accent"
        >
          Configure dashboard
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <MetricCard icon={FolderIcon} label="Total Projects" value={data.hero.totalProjects} sub={`${data.hero.pipelineProjects} in pipeline`} />
        <MetricCard icon={RocketLaunchIcon} label="Deployed" value={data.hero.deployedProjects} sub="live projects" />
        <MetricCard icon={CalendarDaysIcon} label="Upcoming Events" value={data.hero.upcomingEvents} sub="scheduled" />
        <MetricCard icon={DocumentTextIcon} label="Invoices" value={data.hero.totalInvoices} sub={`${data.finance.openCount} open`} />
        <MetricCard icon={BanknotesIcon} label="Collected" value={data.finance.collected} sub="paid to date" />
        <MetricCard icon={ExclamationTriangleIcon} label="Overdue" value={data.finance.overdueCount} sub="requires attention" />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard icon={BanknotesIcon} label="Revenue Collected" value={data.finance.collected} />
        <MetricCard icon={ClockIcon} label="Outstanding Balance" value={data.finance.outstanding} />
        <MetricCard icon={ChartBarSquareIcon} label="Average Invoice" value={data.finance.averageInvoiceValue} />
        <MetricCard icon={ClipboardDocumentCheckIcon} label="Attendance Fill Rate" value={`${data.operations.attendanceFillRate}%`} />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between gap-3">
            <Subheading>6-Month Collections Trend</Subheading>
            <span className="text-xs text-muted-foreground">invoice-date based</span>
          </div>
          <SparkBars points={data.trends.collections} />
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between gap-3">
            <Subheading>Overdue Aging</Subheading>
            <span className="text-xs text-muted-foreground">open balances</span>
          </div>
          <div className="mt-4 space-y-3">
            {data.aging.map((bucket) => (
              <div key={bucket.label} className="rounded-lg border border-border/80 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">{bucket.label}</p>
                    <p className="text-xs text-muted-foreground">{bucket.count} invoices</p>
                  </div>
                  <p className="text-sm font-semibold text-foreground">{bucket.amountFormatted}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <Subheading>Operations Overview</Subheading>
        <div className="mt-4 grid gap-4 grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
          <MetricCard icon={RectangleStackIcon} label="Billed Projects" value={data.operations.billedProjects} />
          <MetricCard icon={CalendarDaysIcon} label="Active Events" value={data.operations.activeEvents} />
          <MetricCard icon={CheckCircleIcon} label="Completed Events" value={data.operations.completedEvents} />
          <MetricCard icon={ClipboardDocumentCheckIcon} label="Paid Invoices" value={data.finance.paidCount} />
          <MetricCard icon={DocumentTextIcon} label="Open Invoices" value={data.finance.openCount} />
          <MetricCard icon={CubeIcon} label="Pipeline Projects" value={data.hero.pipelineProjects} />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <Subheading>Recent Projects</Subheading>
          <Link href="/dashboard/events" className="text-sm font-medium text-brand hover:underline">
            View all →
          </Link>
        </div>
        {data.recentProjects.length === 0 ? (
          <div className="mt-4 rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            No projects yet.
          </div>
        ) : (
          <Table className="mt-4 [--gutter:theme(spacing.6)] lg:[--gutter:theme(spacing.10)]">
            <TableHead>
              <TableRow>
                <TableHeader>Slug</TableHeader>
                <TableHeader>Deployment</TableHeader>
                <TableHeader>Billing Plan</TableHeader>
                <TableHeader>Created</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.recentProjects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell className="font-medium">{project.slug}</TableCell>
                  <TableCell>
                    <Badge color={project.deployed ? 'lime' : 'amber'}>{project.deployed ? 'deployed' : 'pipeline'}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{project.billingPlan ?? '—'}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {project.createdAt ? new Date(project.createdAt).toLocaleDateString() : '—'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between">
          <Subheading>Recent Invoices</Subheading>
          <Link href="/dashboard/orders" className="text-sm font-medium text-brand hover:underline">
            View all →
          </Link>
        </div>
        {data.recentInvoices.length === 0 ? (
          <div className="mt-4 rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            No invoices yet.
          </div>
        ) : (
          <Table className="mt-4 [--gutter:theme(spacing.6)] lg:[--gutter:theme(spacing.10)]">
            <TableHead>
              <TableRow>
                <TableHeader>Invoice #</TableHeader>
                <TableHeader>Status</TableHeader>
                <TableHeader>Invoice Date</TableHeader>
                <TableHeader>Due Date</TableHeader>
                <TableHeader className="text-right">Amount Due</TableHeader>
                <TableHeader className="text-right">Amount Paid</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.recentInvoices.map((invoice) => (
                <TableRow key={invoice.id} href={`/dashboard/orders/${invoice.id}`}>
                  <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                  <TableCell>
                    <Badge color={kpiColor(invoice.status)}>{invoice.status ?? 'unknown'}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{new Date(invoice.invoiceDate).toLocaleDateString()}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {invoice.dueDate ? new Date(invoice.dueDate).toLocaleDateString() : '—'}
                  </TableCell>
                  <TableCell className="text-right">{fmtUsd(invoice.amountDue)}</TableCell>
                  <TableCell className="text-right">{fmtUsd(invoice.amountPaid)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  )
}

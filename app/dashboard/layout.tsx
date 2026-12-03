import { getEvents } from '@/lib/dashboard-data'
import type { Metadata } from 'next'
import type React from 'react'
import { ApplicationLayout } from './application-layout'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: {
    template: '%s - Dashboard | Concepts On Concepts',
    default: 'Dashboard | Concepts On Concepts',
  },
  description: 'Concepts On Concepts admin dashboard',
}

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const events = await getEvents()

  return (
    <div className="antialiased text-foreground bg-background lg:bg-secondary dark:bg-background dark:lg:bg-background">
      <ApplicationLayout events={events}>{children}</ApplicationLayout>
    </div>
  )
}

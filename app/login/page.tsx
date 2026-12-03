import { redirect } from 'next/navigation'

function getGlobalLoginUrl() {
  const dashyBase = process.env.NEXT_PUBLIC_DASHY_URL
    ?? (process.env.NODE_ENV === 'development' ? 'http://localhost:3003' : null)

  if (!dashyBase) return null
  return `${dashyBase.replace(/\/$/, '')}/login`
}

export default function LoginPage() {
  const globalLoginUrl = getGlobalLoginUrl()

  if (globalLoginUrl) {
    redirect(globalLoginUrl)
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-bold text-foreground">Login is unavailable</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Set `NEXT_PUBLIC_DASHY_URL` to your global auth app URL.
        </p>
      </div>
    </main>
  )
}

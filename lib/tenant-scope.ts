type Identity = { app_metadata?: Record<string, unknown> } | null

// Only server-managed app metadata may assign an organization. Never infer
// tenancy from user metadata, a dealer ID, or whichever record is visible first.
export function requireOrganization(user: Identity): string {
  const id = user?.app_metadata?.org_id ?? user?.app_metadata?.organization_id
  if (!user || typeof id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    throw new Error('An administrator must assign an organization before dashboard access.')
  }
  return id
}

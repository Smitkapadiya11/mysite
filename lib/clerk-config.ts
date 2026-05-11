/**
 * Shared guard so the app can boot on Vercel before real Clerk keys are added.
 * When false: skip Clerk middleware, provider, and server auth().
 */
export function isClerkConfigured(): boolean {
  const pk = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.trim() ?? "";
  const sk = process.env.CLERK_SECRET_KEY?.trim() ?? "";

  if (!pk || !sk || !pk.startsWith("pk_") || !sk.startsWith("sk_")) {
    return false;
  }

  if (/placeholder|replace_me|changeme|your_key/i.test(`${pk}${sk}`)) {
    return false;
  }

  return true;
}

export const previewNeedsTestKeys = process.env.NEXT_PUBLIC_CLERK_PREVIEW_BLOCKED === "true"

export const clerkAvailable =
  Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) && !previewNeedsTestKeys

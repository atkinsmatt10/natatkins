import { SignIn } from "@clerk/nextjs"
import Link from "next/link"

export default function SignInPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-black px-4 py-12 text-white">
      <h1 className="text-2xl font-bold">Fan Club sign in</h1>
      {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? (
        <SignIn routing="path" path="/sign-in" fallbackRedirectUrl="/protected" />
      ) : (
        <p>Sign in is currently unavailable.</p>
      )}
      <Link className="underline" href="/">Back to Mission Control</Link>
    </main>
  )
}

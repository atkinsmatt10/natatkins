import { clerkAvailable } from "@/lib/clerk-availability"
import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";


export default clerkAvailable
  ? clerkMiddleware({
      ...(process.env.NODE_ENV === "production"
        ? {
            authorizedParties:
              process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL
                ? [`https://${process.env.VERCEL_URL}`]
                : ["https://natatkins.com", "https://www.natatkins.com"],
          }
        : {}),
    })
  : function publicProxy() {
      return NextResponse.next();
    };

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
    // Always run for Clerk-specific frontend API routes
    "/__clerk/(.*)",
  ],
};

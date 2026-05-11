import Link from "next/link";
import { SignUp } from "@clerk/nextjs";
import { isClerkConfigured } from "@/lib/clerk-config";

export default function SignUpPage() {
  if (!isClerkConfigured()) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-6 py-16 text-center text-stone-300">
        <p className="max-w-md text-sm leading-relaxed">
          Sign-up is not available yet. Configure Clerk environment variables on
          your host, then redeploy.
        </p>
        <Link
          href="/chat"
          className="mt-8 text-sm font-medium text-gold underline-offset-4 hover:underline"
        >
          Back to chat
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-obsidian px-4 py-12">
      <SignUp
        routing="path"
        path="/sign-up"
        signInUrl="/sign-in"
        appearance={{
          variables: {
            colorPrimary: "#d4a843",
            colorBackground: "#121019",
            colorText: "#f5f5f4",
            colorTextSecondary: "#a8a29e",
            colorInputBackground: "#09080d",
            borderRadius: "0.75rem",
          },
        }}
      />
    </div>
  );
}

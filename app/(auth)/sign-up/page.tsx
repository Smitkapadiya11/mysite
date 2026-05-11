import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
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

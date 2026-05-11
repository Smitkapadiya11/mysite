"use client";

import Link from "next/link";
import { Show, SignInButton, UserButton, useUser } from "@clerk/nextjs";
import { Sparkles } from "lucide-react";

type ChatShellProps = {
  clerkEnabled: boolean;
  userId: string | null;
};

export function ChatShell({ clerkEnabled, userId: _userId }: ChatShellProps) {
  if (!clerkEnabled) {
    return <ChatShellPublic />;
  }
  return <ChatShellAuthed />;
}

function Ambient() {
  return (
    <>
      <div
        className="pointer-events-none absolute -right-24 -top-32 h-[42vh] w-[50vw] rounded-full bg-[radial-gradient(circle,rgba(212,168,67,0.08)_0%,transparent_70%)] blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-[32vh] w-[38vw] rounded-full bg-[radial-gradient(circle,rgba(212,168,67,0.05)_0%,transparent_70%)] blur-[90px]"
        aria-hidden
      />
    </>
  );
}

function ChatShellPublic() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-obsidian text-stone-100">
      <Ambient />
      <header className="sticky top-0 z-20 border-b border-white/[0.08] bg-obsidian/85 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/chat"
            className="group flex items-center gap-2 text-stone-100 transition-colors hover:text-gold"
          >
            <span className="font-display text-xl font-semibold italic tracking-tight text-stone-50 sm:text-2xl">
              Smit
            </span>
            <span className="hidden h-4 w-px bg-gold/50 sm:block" aria-hidden />
            <span className="hidden text-xs font-medium uppercase tracking-[0.2em] text-gold/90 sm:inline">
              Ecosystem
            </span>
          </Link>
          <span className="rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-gold/90">
            Preview
          </span>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col">
        <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 pb-12 pt-10 sm:px-6 sm:pt-16">
          <div className="mb-10 text-center">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-gold shadow-[0_0_40px_-8px_rgba(212,168,67,0.35)]">
              <Sparkles className="h-6 w-6" strokeWidth={1.5} aria-hidden />
            </div>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-stone-50 sm:text-4xl">
              Welcome
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-stone-400 sm:text-base">
              Your AI workspace for conversations, services, and ideas — tuned
              for clarity and warmth.
            </p>
            <p className="mx-auto mt-5 max-w-md rounded-xl border border-white/[0.08] bg-obsidian-elevated/60 px-4 py-3 text-xs leading-relaxed text-stone-400">
              Sign-in is disabled until{" "}
              <span className="text-gold/90">Clerk</span> keys are set in Vercel
              (see <code className="text-stone-300">.env.example</code>).
            </p>
          </div>

          <ChatInputBlock hint="Preview — chat backend arrives in the next phase." />
        </div>
      </main>
    </div>
  );
}

function ChatShellAuthed() {
  const { user } = useUser();
  const first = user?.firstName?.trim();
  const greeting = first ? `Welcome back, ${first}` : "Welcome";

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-obsidian text-stone-100">
      <Ambient />
      <header className="sticky top-0 z-20 border-b border-white/[0.08] bg-obsidian/85 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/chat"
            className="group flex items-center gap-2 text-stone-100 transition-colors hover:text-gold"
          >
            <span className="font-display text-xl font-semibold italic tracking-tight text-stone-50 sm:text-2xl">
              Smit
            </span>
            <span className="hidden h-4 w-px bg-gold/50 sm:block" aria-hidden />
            <span className="hidden text-xs font-medium uppercase tracking-[0.2em] text-gold/90 sm:inline">
              Ecosystem
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Show when="signed-out">
              <SignInButton mode="modal">
                <button
                  type="button"
                  className="rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-sm font-medium text-gold transition hover:border-gold/55 hover:bg-gold/15"
                >
                  Sign in
                </button>
              </SignInButton>
            </Show>
            <Show when="signed-in">
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "h-9 w-9 ring-1 ring-gold/25",
                  },
                }}
              />
            </Show>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col">
        <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 pb-12 pt-10 sm:px-6 sm:pt-16">
          <div className="mb-10 text-center">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-gold shadow-[0_0_40px_-8px_rgba(212,168,67,0.35)]">
              <Sparkles className="h-6 w-6" strokeWidth={1.5} aria-hidden />
            </div>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-stone-50 sm:text-4xl">
              {greeting}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-stone-400 sm:text-base">
              Your AI workspace for conversations, services, and ideas — tuned
              for clarity and warmth.
            </p>
          </div>

          <ChatInputBlock
            hint={
              <>
                <Show when="signed-out">Sign in to start a conversation.</Show>
                <Show when="signed-in">
                  Full chat is coming in the next phase.
                </Show>
              </>
            }
          />
        </div>
      </main>
    </div>
  );
}

function ChatInputBlock({ hint }: { hint: React.ReactNode }) {
  return (
    <div className="mt-auto space-y-3">
      <label className="sr-only" htmlFor="chat-stub-input">
        Message
      </label>
      <div className="rounded-[2rem] bg-gradient-to-br from-gold/25 via-white/[0.06] to-gold/15 p-[1.5px] shadow-[0_0_48px_-12px_rgba(212,168,67,0.25)] transition-[box-shadow,background] duration-500 focus-within:from-gold/45 focus-within:via-white/10 focus-within:to-gold/25 focus-within:shadow-[0_0_60px_-8px_rgba(212,168,67,0.35)]">
        <div className="flex items-end gap-2 rounded-[calc(2rem-1.5px)] bg-obsidian-elevated/95 p-3 backdrop-blur-xl sm:p-4">
          <textarea
            id="chat-stub-input"
            rows={2}
            placeholder="Ask anything about courses, services, or collaborations…"
            className="min-h-[3.25rem] flex-1 resize-none bg-transparent text-sm text-stone-200 placeholder:text-stone-500 focus:outline-none focus:ring-0 sm:text-[15px]"
            aria-describedby="chat-stub-hint"
          />
          <button
            type="button"
            disabled
            className="shrink-0 rounded-full border border-gold/30 bg-gold/15 px-4 py-2.5 text-sm font-semibold text-gold/60"
            aria-hidden
          >
            Send
          </button>
        </div>
      </div>
      <p id="chat-stub-hint" className="text-center text-xs text-stone-500">
        {hint}
      </p>
    </div>
  );
}

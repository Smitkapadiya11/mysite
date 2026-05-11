import { auth } from "@clerk/nextjs/server";
import { ChatShell } from "@/components/chat/ChatShell";
import { isClerkConfigured } from "@/lib/clerk-config";

export default async function ChatPage() {
  const clerkOn = isClerkConfigured();
  const { userId } = clerkOn ? await auth() : { userId: null };

  return <ChatShell clerkEnabled={clerkOn} userId={userId} />;
}

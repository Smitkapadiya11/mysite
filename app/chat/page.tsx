import { auth } from "@clerk/nextjs/server";
import { ChatShell } from "@/components/chat/ChatShell";

export default async function ChatPage() {
  const { userId } = await auth();
  return <ChatShell userId={userId} />;
}

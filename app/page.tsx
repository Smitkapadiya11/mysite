// TODO — optional marketing landing; for now send users to chat

import { redirect } from "next/navigation";

export default function Home() {
  redirect("/chat");
}

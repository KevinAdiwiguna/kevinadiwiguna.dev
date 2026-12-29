import { Suspense } from "react";
import { MessageList } from "@/components/dashboard/message-list";
import { DashboardPageHeader } from "@/components/dashboard/page-header";
import { getAdminMessages } from "@/lib/data/admin";

export default function AdminMessagesPage() {
  return (
    <div>
      <DashboardPageHeader
        index="07"
        title="Inbox"
        description="Inbound packets from the terminal contact form. Mark read, reply by email, or delete."
      />
      <Suspense
        fallback={
          <div className="h-72 animate-pulse rounded-sm border border-line bg-surface/40" />
        }
      >
        <Messages />
      </Suspense>
    </div>
  );
}

async function Messages() {
  const messages = await getAdminMessages();
  return <MessageList messages={messages} />;
}

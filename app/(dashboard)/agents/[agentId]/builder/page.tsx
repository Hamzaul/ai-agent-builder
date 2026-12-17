import { Suspense } from "react";
import { BuilderPageContent } from "@/modules/agents/components/builder-page-content";

async function BuilderLoader({
  params,
}: {
  params: Promise<{ agentId: string }>;
}) {
  const { agentId } = await params;
  return <BuilderPageContent agentId={agentId} />;
}

export default function BuilderPage({
  params,
}: {
  params: Promise<{ agentId: string }>;
}) {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-muted-foreground">Loading builder...</div>}>
      <BuilderLoader params={params} />
    </Suspense>
  );
}

import { ModulePage } from "../../../features/enterprise/components/module-page";
import { AgentGrid } from "../../../features/enterprise/components/specialized-widgets";
import { moduleConfigs } from "../../../features/enterprise/data/mock-data";

export default function AiAgentsRoute() {
  return (
    <div className="space-y-6">
      <AgentGrid />
      <ModulePage config={moduleConfigs["ai-agents"]} />
    </div>
  );
}

import { ModulePage } from "../../../features/enterprise/components/module-page";
import { InsightBriefs } from "../../../features/enterprise/components/specialized-widgets";
import { moduleConfigs } from "../../../features/enterprise/data/mock-data";

export default function AiInsightsRoute() {
  return (
    <div className="space-y-6">
      <InsightBriefs />
      <ModulePage config={moduleConfigs["ai-insights"]} />
    </div>
  );
}

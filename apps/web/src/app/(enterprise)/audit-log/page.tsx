import { ModulePage } from "../../../features/enterprise/components/module-page";
import { AuditStream } from "../../../features/enterprise/components/specialized-widgets";
import { moduleConfigs, timeline } from "../../../features/enterprise/data/mock-data";

export default function AuditLogRoute() {
  return (
    <div className="space-y-6">
      <ModulePage config={moduleConfigs["audit-log"]} />
      <AuditStream items={timeline} />
    </div>
  );
}

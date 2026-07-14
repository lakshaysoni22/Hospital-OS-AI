import { ModulePage } from "../../../features/enterprise/components/module-page";
import { moduleConfigs } from "../../../features/enterprise/data/mock-data";

export default function InsuranceRoute() {
  return <ModulePage config={moduleConfigs.insurance} />;
}

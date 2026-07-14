import { ModulePage } from "../../../features/enterprise/components/module-page";
import { moduleConfigs } from "../../../features/enterprise/data/mock-data";

export default function AdminRoute() {
  return <ModulePage config={moduleConfigs.admin} />;
}

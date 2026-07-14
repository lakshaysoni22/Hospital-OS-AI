import { ModulePage } from "../../../features/enterprise/components/module-page";
import { moduleConfigs } from "../../../features/enterprise/data/mock-data";

export default function InventoryRoute() {
  return <ModulePage config={moduleConfigs.inventory} />;
}

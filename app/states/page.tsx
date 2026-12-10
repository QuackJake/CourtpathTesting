import { StatesView } from "@/components/views/StatesView";
import { getDataset } from "@/lib/data";

export default async function StatesPage() {
  const { cube, accounts, recent } = await getDataset();
  return <StatesView data={{ cube, accounts, recent }} />;
}

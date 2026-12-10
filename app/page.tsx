import { OverviewView } from "@/components/views/OverviewView";
import { getDataset } from "@/lib/data";

export default async function OverviewPage() {
  return <OverviewView data={await getDataset()} />;
}

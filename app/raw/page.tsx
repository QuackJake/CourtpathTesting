import { RawDataView } from "@/components/views/RawDataView";
import { getDataset } from "@/lib/data";

export default async function RawDataPage() {
  return <RawDataView data={await getDataset()} />;
}

import { CatSimulator } from "@/components/CatSimulator";
import { getBankSummary } from "@/lib/question-repository";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const bankSummary = await getBankSummary();
  return <CatSimulator initialBankSummary={bankSummary} />;
}

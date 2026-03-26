import { notFound } from "next/navigation";
import { getPersonPassport } from "@/lib/mock-data";
import PassportShell from "@/components/passport/PassportShell";

interface PageProps {
  params: Promise<{ personId: string }>;
}

export function generateStaticParams() {
  return [{ personId: "person-1" }, { personId: "person-2" }];
}

export default async function PassportPage({ params }: PageProps) {
  const { personId } = await params;
  const passport = getPersonPassport(personId);

  if (!passport) {
    notFound();
  }

  return <PassportShell passport={passport} />;
}

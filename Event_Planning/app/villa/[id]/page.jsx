import { notFound } from "next/navigation";
import SingleVilla from "../../../src/components/Villa/SingleVilla";
import { villas } from "../../../src/villas";

export function generateStaticParams() {
  return villas.map((villa) => ({ id: String(villa.id) }));
}

export default async function Page({ params }) {
  const { id } = await params;
  const villa = villas.find((item) => item.id === Number(id));

  if (!villa) {
    notFound();
  }

  return <SingleVilla id={id} />;
}

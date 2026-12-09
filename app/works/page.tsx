import type { Metadata } from "next";
import Footer from "@/components/Footer";
import WorksBrowser from "@/components/WorksBrowser";
import { worksSorted } from "@/content/works";

export const metadata: Metadata = { title: "All works — Deléur" };

export default function WorksPage() {
  return (
    <>
      <main className="main">
        <WorksBrowser works={worksSorted} />
      </main>
      <Footer />
    </>
  );
}

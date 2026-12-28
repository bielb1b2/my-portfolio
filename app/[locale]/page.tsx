import { Suspense } from "react";
import { Navigation } from "@/components/portfolio/Navigation";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { initial } from "@/lib/sections/selection";

export default function Home() {
  return (
    <Suspense fallback={<Portfolio selection={initial} />}>
      <Navigation />
    </Suspense>
  );
}

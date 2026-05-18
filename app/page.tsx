import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ExecutiveSummary } from "@/components/IntroNarrative";
import { FeatureGantt } from "@/components/FeatureGantt";
import { WeekBreakdown } from "@/components/ActivationPhases";
import {
  FrontDeskCatalog,
  MobileCatalog,
} from "@/components/ConciergeOperations";
import { KeyMilestones } from "@/components/TimelineJourney";
import { RisksMitigations } from "@/components/HospitalityLayer";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

/**
 * WOSOL · MAMLKA — 6-Week Timeline
 * Each section maps one-to-one to a page of the source PDF.
 *   §01 Hero ............... PDF page 1 (Cover)
 *   §02 ExecutiveSummary .... PDF page 2
 *   §03 FeatureGantt ........ PDF pages 3–4
 *   §04 WeekBreakdown ....... PDF page 5
 *   §05 FrontDeskCatalog .... PDF page 6
 *   §06 MobileCatalog ....... PDF page 7
 *   §07 KeyMilestones ....... PDF page 8
 *   §08 RisksMitigations .... PDF page 9
 */
export default function Page() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <ExecutiveSummary />
        <FeatureGantt />
        <WeekBreakdown />
        <FrontDeskCatalog />
        <MobileCatalog />
        <KeyMilestones />
        <RisksMitigations />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

import HybridRaceGuidePage, { hybridRaceGuideMetadata } from "@/components/guides/HybridRaceGuidePage";

export const generateMetadata = () => hybridRaceGuideMetadata("manila");
export default function ManilaGuidePage() { return <HybridRaceGuidePage slug="manila" />; }

import HybridRaceGuidePage, { hybridRaceGuideMetadata } from "@/components/guides/HybridRaceGuidePage";

export const generateMetadata = () => hybridRaceGuideMetadata("jakarta");
export default function JakartaGuidePage() { return <HybridRaceGuidePage slug="jakarta" />; }

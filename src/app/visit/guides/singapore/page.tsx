import HybridRaceGuidePage, { hybridRaceGuideMetadata } from "@/components/guides/HybridRaceGuidePage";

export const generateMetadata = () => hybridRaceGuideMetadata("singapore");
export default function SingaporeGuidePage() { return <HybridRaceGuidePage slug="singapore" />; }

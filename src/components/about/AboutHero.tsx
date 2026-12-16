import { Masthead } from "@/components/ui/Masthead";
import { albums } from "@/data/gallery";

export function AboutHero() {
  return <Masthead category="Our story" title="Comet Himalayan Paradise"
    intro="How a love of walking in Kumaon grew into a place to stay, live and work." src={albums[0].photos[4].src} />;
}

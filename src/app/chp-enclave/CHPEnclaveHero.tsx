import { Masthead } from "@/components/ui/Masthead";
import { albums } from "@/data/gallery";

export function CHPEnclaveHero() {
  return <Masthead category="Mountain residences" title="CHP Enclave"
    intro="A planned community of second homes in Kumaon, close to the Himalayas." src={albums[0].photos[11].src} />;
}

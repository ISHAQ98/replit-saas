import { Container } from "@/components/ui/container";
import { platformFeatures } from "@/lib/landing-data";
import { MobilePlatformSlider } from "./mobile-slider";
import { PlatformCard } from "./card";

export function PlatformSection() {
  return (
    <section className="pb-8 pt-16 desktop:pt-[120.1px]">
      <Container>
        <h2 className="text-center font-display text-[32px] leading-[32.1px] tracking-[-1.92px] text-text-agent-heading tablet-up:text-[40px] tablet-up:leading-[40.1px] tablet-up:tracking-[-2.4px] desktop:text-[48px] desktop:leading-none desktop:tracking-[-0.06em]">
          Powered by the Replit platform
        </h2>

        <MobilePlatformSlider />

        <div className="mt-12 hidden grid-cols-1 gap-3 tablet-up:grid tablet-up:grid-cols-2 desktop-wide:flex desktop-wide:flex-row">
          {platformFeatures.map((feature) => (
            <PlatformCard key={feature.id} feature={feature} />
          ))}
        </div>
      </Container>
    </section>
  );
}

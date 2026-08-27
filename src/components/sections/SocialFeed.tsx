import { SocialIcon } from "@/components/ui/SocialIcon";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FoodImage } from "@/components/ui/FoodImage";
import { Reveal } from "@/components/ui/Reveal";
import { socialPosts } from "@/data/social";
import { restaurant } from "@/data/restaurant";

export function SocialFeed() {
  const handle = restaurant.socialLinks.find((s) => s.platform === "Instagram");

  return (
    <section className="bg-bg py-20 sm:py-24" aria-labelledby="social-heading">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="social-heading" eyebrow={handle?.handle} title="Çıtırtıyı Takip Et" />
          <Button href={handle?.url ?? "#"} variant="secondary" icon={<SocialIcon platform="Instagram" />}>
            Takip Et
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {socialPosts.map((post, i) => (
            <Reveal key={post.id} delay={i * 40}>
              <a
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring group relative block aspect-square overflow-hidden rounded-lg"
              >
                <FoodImage
                  src={post.image}
                  alt={post.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 200px, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/40">
                  <SocialIcon platform="Instagram" className="h-6 w-6 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

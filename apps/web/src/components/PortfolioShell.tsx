import { ActionLink } from './ActionLink';
import { AmbientBackground } from './AmbientBackground';
import { BentoCard } from './BentoCard';
import { BentoGrid } from './BentoGrid';
import { SiteHeader } from './SiteHeader';

export function PortfolioShell() {
  return (
    <>
      <AmbientBackground />
      <div className="portfolio-shell min-h-screen">
        <SiteHeader />
        <main>
          <section className="hero" aria-labelledby="hero-title">
            <p>Frontend engineer · Portfolio v3</p>
            <h1 id="hero-title">
              I build interfaces that make complex ideas feel clear.
            </h1>
            <span>
              A new collection of product work, experiments, and lessons is
              taking shape here.
            </span>
          </section>
          <BentoGrid>
            <BentoCard
              id="about"
              eyebrow="About"
              title="Engineering with a designer's eye."
              description="I care about the system beneath the screen: semantics, performance, accessibility, and the small decisions that make software feel considered."
              tone="blue"
              span="wide"
            >
              <p>
                Portfolio v3 is being built in public as a focused Next.js
                system, one well-documented primitive at a time.
              </p>
            </BentoCard>
            <BentoCard
              eyebrow="Now"
              title="Building the foundation"
              description="Tokens, components, browser tests, and a responsive shell before content expansion."
              tone="cool"
            />
            <BentoCard
              eyebrow="Principle"
              title="Clarity over ceremony"
              description="The smallest robust solution wins. Complexity has to earn its place."
            />
            <BentoCard
              id="work"
              eyebrow="Selected work"
              title="Case studies are next."
              description="The new project archive will explain decisions, constraints, and outcomes instead of presenting a wall of screenshots."
              tone="warm"
              span="wide"
            >
              <a className="text-link" href="#contact">
                Follow the rebuild
              </a>
            </BentoCard>
            <BentoCard
              id="contact"
              eyebrow="Contact"
              title="Have an ambitious interface to build?"
              description="Start with the problem. We can work out the pixels from there."
              span="wide"
              footer={
                <ActionLink href="mailto:vincenyamu@gmail.com" size="large">
                  Start a conversation
                </ActionLink>
              }
            />
          </BentoGrid>
        </main>
        <footer className="site-footer">
          <span>Vinny Codes · Portfolio v3</span>
          <a href="mailto:vincenyamu@gmail.com">vincenyamu@gmail.com</a>
        </footer>
      </div>
    </>
  );
}

import { Reveal } from "@/components/reveal";
import { AboutPhotoTicker } from "@/components/about-photo-ticker";
import { WorkExperience } from "@/components/work-experience";

export const metadata = {
  title: "About Me",
  description: "Newman Ogbo's background, experience, and approach to product and visual design.",
};

export default function AboutPage() {
  return <article className="about-detail-page">
    <AboutPhotoTicker />

    <div className="about-detail-grid">
      <div className="about-story">
        <Reveal className="about-prose-block">
          <p className="about-kicker">Professional Background</p>
          <p>I’m Newman Ogbo, a Product &amp; Visual Designer with a strong interest in how ideas evolve into usable, meaningful digital products. My journey into design began not with aesthetics, but with curiosity about how people interact with systems, how technology shapes behavior, and how thoughtful structure can simplify complex problems.</p>
          <p>Early on, I became drawn to observing everyday challenges around access, connection, and usability. This curiosity gradually led me to design, where I found a discipline that allowed me to combine problem-solving, visual communication, and systems thinking into practical outcomes. Over time, my work expanded across web and mobile products, often within early-stage or founder-led environments where design decisions directly shaped the product’s direction.</p>
        </Reveal>

        <Reveal className="about-prose-block">
          <h2>Lipaworld — Product &amp; Visual Designer (Founder-led)</h2>
          <p>At Lipaworld, I worked as a Product &amp; Visual Designer on a fintech-adjacent marketplace focused on enabling access to everyday services across African countries. As a founder-led project, my role extended beyond interface design into product definition and long-term thinking. I led the decision to position the marketplace as the primary experience, intentionally abstracting financial complexity by placing the wallet and payment infrastructure in a supporting role. I designed scalable category structures, navigation systems, and visual hierarchies that could grow as new services were introduced. This experience strengthened my ability to design for trust, clarity, and scale within real-world constraints.</p>
        </Reveal>

        <Reveal className="about-prose-block">
          <h2>Meetro — Product Designer and Founder</h2>
          <p>At Meetro, I worked as a Product Designer on a community-driven platform aimed at helping people discover events and form real-life connections. My role involved defining user flows for event discovery, RSVPs, and profiles, while balancing usability with approachability. I contributed to core product decisions such as enabling users to be both event creators and attendees within a single profile, and supporting both public and private events. This project deepened my understanding of community design, social interaction patterns, and how digital products can encourage meaningful offline engagement.</p>
        </Reveal>

        <Reveal className="about-prose-block">
          <h2>Rivala — UI Designer</h2>
          <p>At Rivala, I worked as a UI Designer on a platform built to connect companies with affordable talent across different countries. I was responsible for designing the end-to-end interface for the MVP, translating product requirements into clear layouts, consistent components, and a cohesive visual language. This role sharpened my attention to visual hierarchy, system consistency, and clarity in multi-sided platforms where trust and efficiency are critical.</p>
        </Reveal>

        <Reveal className="about-prose-block">
          <h2>Caretaker — Product Designer</h2>
          <p>At Caretaker, a property management platform, I worked as a Product Designer contributing to the second version of the MVP. My focus was on refining workflows, improving information architecture, and enhancing usability for multiple user roles, including property managers and tenants. Working on an existing product taught me how to design within established constraints, iterate responsibly, and improve systems without disrupting core functionality.</p>
        </Reveal>

        <Reveal className="about-prose-block">
          <h2>Today</h2>
          <p>Across these experiences, my approach to design has become grounded in systems thinking, clarity, and real-world application. I see design as both a strategic and expressive discipline—one that requires understanding context, users, and constraints, while leaving room for exploration and craft. As I continue to grow, I’m interested in deepening my practice through academic exploration and research-led thinking, while remaining closely connected to building products that people genuinely use.</p>
        </Reveal>

        <Reveal className="about-prose-block about-outside-mobile">
          <p className="about-kicker">Outside Design</p>
          <p>When I’m not designing, you’ll often find me enjoying quality time with friends, either at the basketball court, hitting the gym or in a gaming session. Building meaningful relationships with people is something I value. It not only enriches my life but informs my design decisions.</p>
        </Reveal>
      </div>

      <aside className="about-sidebar">
        <Reveal><WorkExperience /></Reveal>

        <Reveal className="about-prose-block about-outside-desktop">
          <p className="about-kicker">Outside Design</p>
          <p>When I’m not designing, you’ll often find me enjoying quality time with friends, either at the basketball court, hitting the gym or in a gaming session. Building meaningful relationships with people is something I value. It not only enriches my life but informs my design decisions.</p>
        </Reveal>
      </aside>
    </div>
  </article>;
}

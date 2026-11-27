/**
 * Upick Project Detail Page
 */

import { ProjectDetailTemplate, ProjectDetailData } from "./ProjectDetailTemplate";

interface UpickProjectProps {
  onBack: () => void;
}

export function UpickProject({ onBack }: UpickProjectProps) {
  const projectData: ProjectDetailData = {
    title: "Upick",
    subtitle: "Pin. Identify. Comment. Know.",
    coverImage: "/images/projects/upick-cover.webp",
    tags: ["React", "Vite", "Supabase", "Product Design", "UI/UX Design", "Design Systems"],
    timeline: "Aug 2026 - Present",

    overview:
      "Upick is a local recommendation platform for Mongolia inspired by the need for authentic, organic reviews. It helps people discover restaurants, cafes, salons, nightlife, events, and camps/getaways through community reviews, a stamp passport with loyalty coupons, an AI concierge, and verified business info, in Mongolian and English. Co-founded and led product vision, architecture, user experience, and technical requirements from qualitative user research.",

    sections: [
      {
        title: "My Role",
        content: (
          <p>
            As co-founder, I defined the product vision and architecture to solve personal frustrations with
            finding authentic local places in Mongolia through uncorrupted, organic reviews. I translated
            qualitative user research into technical engineering requirements and coordinated cross-functional
            development.
          </p>
        ),
      },
      {
        title: "Consumer Features",
        content: (
          <div>
            <ul style={{ listStyleType: "disc" }}>
              <li>An editorial home: search, category tiles, a rotating "This week's special", events, deal coupons and a top 5</li>
              <li>Personal recommendations, a map with place previews, and search by category, price, district and specialty</li>
              <li><strong>Passport</strong> - check in to collect stamps, keep weekly streaks and monthly challenges, and earn 13 collectible awards</li>
              <li><strong>Coupons</strong> - NFC stamp cards (buy 5, get the 6th free) that update live across devices</li>
              <li><strong>AI Туслах</strong> - a concierge that suggests places through an LLM, falling back to local rules when it is offline or rate limited</li>
              <li>Named lists and shareable plan links, a three-step quick review, "add to calendar" for events, and anonymous reviews that still show the reviewer's badge</li>
            </ul>
          </div>
        ),
      },
      {
        title: "Business Tools",
        content: (
          <p>
            A business dashboard covering overview analytics, public profile editing, event posting,
            review management with verified-owner replies, loyalty stamp-card settings and voucher
            confirmation, and plan-based settings. Through U-Pick Connect, a business can ask to be
            verified, change plan or ask for help, and follow each request's status and reply.
          </p>
        ),
      },
      {
        title: "Owner Console",
        content: (
          <p>
            The U-Pick team runs the platform from an owner console that shares the same workspace
            design as the business dashboard: a queue of what is waiting on a decision, registration
            and business requests answered and applied in one step, editing and verifying any
            business, managing users and roles, user reports and data-deletion requests, and review
            moderation.
          </p>
        ),
      },
      {
        title: "Editorial Design",
        content: (
          <p>
            The October 2026 redesign turned the app into a magazine: every page opens with a ruled
            heading in a serif face, lists use hairline rows instead of boxed cards, and colour carries
            meaning - orange for something you can act on, blue for information. The consumer app,
            business dashboard and owner console share one design system, with full light and dark
            themes and no emoji anywhere.
          </p>
        ),
      },
      {
        title: "Why Mongolia First",
        content: (
          <p>
            Global review platforms cover Mongolia thinly, and the listings that do exist are often
            stale, unverified, or missing the details that actually decide where people go. Upick is
            built for the local market from the ground up - Mongolian-language interface throughout,
            district-level search, category-specific rating breakdowns rather than a single blunt
            star score, and specialty tags that reflect how people here actually choose a place: is
            it quiet, is the Wi-Fi good, is it suitable for working, is there rooftop seating, is it
            a date spot.
          </p>
        ),
      },
      {
        title: "Trust & Data Integrity",
        content: (
          <p>
            A review platform lives or dies on whether its content is real. We set explicit rules
            from the start: only manually collected public facts, owner-submitted official photos,
            official URLs, and original user reviews. Copied reviews, scraped ratings, unauthorised
            photos, and other platforms' user data are all out of bounds. Businesses can reply to
            reviews only once verified, and reviewers can comment anonymously - name and avatar
            hidden, badge still shown - so honest feedback does not carry a social cost in a small
            market where people know each other.
          </p>
        ),
      },
      {
        title: "Technical Details",
        content: (
          <div>
            <ul style={{ listStyleType: "disc" }}>
              <li>Frontend: Vite + React web app, with Leaflet maps and View Transitions between cards and place pages</li>
              <li>Backend: Supabase (auth, database, storage, Realtime for live passports, and an Edge Function for the AI concierge that keeps the model key server-side)</li>
              <li>Data seeding: Python scraper for initial place data</li>
              <li>Design: custom design system, tokens and UI kit built in Figma</li>
              <li>Auth: email/password with verification, password reset and strength requirements</li>
              <li>Accessibility and localisation: language and theme switching, replayable onboarding</li>
            </ul>
          </div>
        ),
      },
      {
        title: "Current Status",
        content: (
          <p>
            The app is a functional prototype with the consumer app, business dashboard and owner
            console built out, a full demo mode for each role, and the settings, legal pages, and
            account-deletion flows needed for app store review. Production launch still requires completing backend service-role work for final
            account deletion and moderation operations. Delivery, in-app payments, a full booking
            engine, and an AI recommendation engine are deliberately out of scope for the MVP.
          </p>
        ),
      },
    ],

    links: [],
    documents: [],
    screens: [
      "/images/projects/upick-home.webp",
      "/images/projects/upick-recommended.webp",
      "/images/projects/upick-passport.webp",
      "/images/projects/upick-profile.webp",
    ],
    gallery: [],
  };

  return <ProjectDetailTemplate data={projectData} onBack={onBack} />;
}

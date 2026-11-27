/**
 * Wavezz Project Detail Page
 *
 * 🎨 How to Customize: See RadikalProject.tsx for detailed instructions
 */

import { ProjectDetailTemplate, ProjectDetailData } from "./ProjectDetailTemplate";

interface WavezzProjectProps {
  onBack: () => void;
}

export function WavezzProject({ onBack }: WavezzProjectProps) {
  const projectData: ProjectDetailData = {
    title: "Wavezz",
    subtitle: "Community Habit-Formation Platform",
    coverImage: "/images/projects/wavezz-cover.webp",
    tags: ["React", "TypeScript", "SwiftUI", "Supabase", "UI/UX Design", "User Research", "Social Impact"],
    timeline: "Aug 2025 - Present",
    award: "UN Millennium Fellowship",
    funding: "¥3,000 University Funding",

    overview:
      "Wavezz is a community habit-formation platform and my capstone project, developed during the Millennium Fellowship, a civic leadership program run by United Nations Academic Impact and the Millennium Campus Network. The project explores how digital community engagement and personal productivity can help students sustain everyday wellbeing habits through social motivation and lightweight structure. Its unit is the Wave: a two-week run of one small thing, logged with a photo a day, alone or with people you know. It runs as a web app at wavezz.app and as a native SwiftUI iPhone app in TestFlight beta.",

    sections: [
      {
        title: "The Millennium Fellowship",
        content: (
          <p>
            Selected as a Millennium Fellow, one of 4,000+ chosen from over 60,000 applicants
            worldwide, through United Nations Academic Impact and the Millennium Campus Network.
            Wavezz is now my capstone project, supported by ¥3,000 in university funding. The fellowship combined
            structured civic leadership training with webinars led by UN leaders, which shaped the
            project management and social impact strategy behind Wavezz.
          </p>
        ),
      },
      {
        title: "Research & Build",
        content: (
          <ul style={{ listStyleType: "disc" }}>
            <li>
              Ran discovery through 30 user interviews, a competitive analysis of 15 habit and
              productivity apps, and a 20-article literature review
            </li>
            <li>
              Translated the pain points into 6 core features, built as a website and a native iOS
              app on TestFlight
            </li>
            <li>
              Authored the human-subjects (IRB) protocol for a three-phase study (interviews,
              prototype usability testing, and a one-week beta) with anonymized participant codes
              and secure data handling
            </li>
          </ul>
        ),
      },
      {
        title: "How Wavezz Works",
        content: (
          <ul style={{ listStyleType: "disc" }}>
            <li>
              <strong>Waves</strong> - personal, friends or public runs, daily or weekly, with
              invite codes, a scannable QR, and a members' chat for group Waves
            </li>
            <li>
              <strong>Tile grid</strong> - one tile per day, flipped with a tap, a number or a photo;
              days before you joined stay neutral, never "failed"
            </li>
            <li>
              <strong>Daily drops and the choice wheel</strong> - a small challenge each day in three
              effort levels, and a wheel that picks for you when you can't decide
            </li>
            <li>
              <strong>Gentle streaks and points</strong> - a missed day spends a freeze or halves the
              streak, never zeroes it; points buy sticker packs or a freeze for a friend
            </li>
            <li>
              <strong>Memories and vision board</strong> - every log lands in a private photo diary,
              and favourites can be pinned to a decorated board
            </li>
            <li>
              <strong>Privacy by default</strong> - each log can be shown, blurred or hidden; public
              Waves are for adults only, enforced on the server
            </li>
          </ul>
        ),
      },
      {
        title: "From Prototype to App",
        content: (
          <div>
            <p className="mb-3">
              Wavezz began as a Figma prototype called Challo. It was rebuilt as a React and
              TypeScript web app, then moved from a single-device prototype to a real product:
            </p>
            <ul style={{ listStyleType: "disc" }}>
              <li>Supabase accounts, row-level security, photo storage and server-checked social points</li>
              <li>A native SwiftUI iPhone app that ports every web screen, with Home Screen widgets</li>
              <li>Four visual styles, each in light and dark, plus text-size and reduced-motion settings</li>
              <li>Launch preparation for TestFlight: starter Waves, reviewer access, and no demo data</li>
            </ul>
          </div>
        ),
      },
      {
        title: "Usability Testing",
        content: (
          <div>
            <p className="mb-3">
              A usability survey of 10 testers in October 2026 rated accessibility 5.0/5, page
              titles 4.7, and navigation, aesthetics and customisation 4.6 each. Visual organisation
              scored lowest at 4.1, which led to a first-run tour, more spacing and less clutter on
              Home. Every tester asked for a mobile app, which became the native iPhone app.
            </p>
            <p>
              The third phase of the study, a one-week beta called the Touch Grass 7-day challenge,
              runs from 30 November to 6 December 2026.
            </p>
          </div>
        ),
      },
      {
        title: "Why Community",
        content: (
          <p>
            The premise behind Wavezz is that wellbeing habits fail privately and succeed socially.
            Most habit trackers treat consistency as a solo discipline problem; Wavezz treats it as a
            belonging problem, pairing each challenge with a group of people doing the same thing at
            the same time. The gamification exists to make that shared effort visible, not to
            manufacture pressure.
          </p>
        ),
      },
      {
        title: "The Fellowship Experience",
        content: (
          <p>
            Beyond building the product, the Millennium Fellowship was a semester-long civic
            leadership curriculum. Sessions with UN leaders covered project management, measuring
            social impact, and scoping an initiative so that it stays achievable - lessons that
            shaped Wavezz into something deliberately narrow rather than an everything-app for
            wellbeing.
          </p>
        ),
      },
    ],

    links: [
      {
        label: "wavezz.app",
        url: "https://wavezz.app",
      },
      {
        label: "Millennium Fellow Profile",
        url: "https://www.millenniumfellows.org/fellow/2025/dku/nemuulen-togtbaatar",
      },
    ],
    documents: [
      {
        title: "Millennium Fellowship Certificate",
        description: "Certificate of completion for the Millennium Fellowship Project, issued by UN Academic Impact and the Millennium Campus Network",
        fileName: "millennium-fellowship-certificate.pdf",
      },
    ],
    gallery: [
      "/images/projects/wavezz-how-it-works.webp",
      "/images/projects/wavezz-together.webp",
      "/images/projects/wavezz-memories.webp",
      "/images/projects/wavezz-medals.webp",
    ],
  };

  return <ProjectDetailTemplate data={projectData} onBack={onBack} />;
}

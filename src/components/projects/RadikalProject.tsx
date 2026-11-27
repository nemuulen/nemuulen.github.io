/**
 * RADIKAL Project Detail Page
 *
 * Content sourced from the Dii/IE169 project documentation:
 * proposal, midterm report, user research survey and prototype feedback survey.
 */

import { ProjectDetailTemplate, ProjectDetailData } from "./ProjectDetailTemplate";

interface RadikalProjectProps {
  onBack: () => void;
}

export function RadikalProject({ onBack }: RadikalProjectProps) {
  const projectData: ProjectDetailData = {
    title: "RADIKAL",
    subtitle: "AI-Powered Chinese Character Learning App",
    coverImage: "/images/projects/radikal-cover.webp",
    tags: [
      "React",
      "Capacitor (iOS)",
      "Supabase",
      "AI Integration",
      "Figma",
      "Mobile UI/UX",
      "User Research",
    ],
    timeline: "Apr 2025 - Present",
    funding: "¥15,000 Seed Funding + ¥20,000 Research Grant",

    overview:
      "RADIKAL (formerly Chinese Radical Lab) is a gamified, AI-powered mobile application that tackles one of the hardest parts of learning Mandarin: memorising characters. Where existing platforms lock learners into rigid curricula, RADIKAL lets them import vocabulary from any source and build memory through interactive character construction, personalised associations, and AI-generated stories. Built by Team Wision under DKU's Dii entrepreneurship programme (project code IE169), it is co-founded with Bilguun Dugarsuren, where I serve as team leader, developer, and lead on data collection and communications. Backed by ¥15,000 in seed funding and a ¥20,000 research grant, the product grew to 200+ beta testers, was iterated through usability testing with 120+ students across DKU and other Sino-foreign universities, and has launched on the iOS App Store (50+ downloads) and the web.",

    sections: [
      {
        title: "The Problem",
        content: (
          <div>
            <p className="mb-3">
              Chinese characters are a fundamentally different writing system from alphabetic
              languages, and learners consistently name them among the hardest parts of the language.
              Our own survey of 66 learners confirmed it: characters and tones tied as the most
              difficult element, at 32% and 38% respectively.
            </p>
            <p className="mb-3">The reasons learners gave were remarkably consistent:</p>
            <ul style={{ listStyleType: "disc" }}>
              <li>There are simply too many to memorise - "just the sheer amount of it makes me tired already"</li>
              <li>Similar-looking characters blur together - one respondent cited 辛 versus 幸</li>
              <li>Existing methods feel boring, overly formal, and offer no fun way in</li>
            </ul>
            <p className="mt-3">
              When asked what would actually help, learners asked for visual association, structure
              breakdown, storytelling, and radical deconstruction - precisely the techniques RADIKAL
              is built around.
            </p>
          </div>
        ),
      },
      {
        title: "Our Approach",
        content: (
          <div>
            <p className="mb-3">
              The core insight is that people rarely forget things they created themselves or felt
              something about. Rather than drilling repetition, RADIKAL asks learners to build and
              invent:
            </p>
            <ul style={{ listStyleType: "disc" }}>
              <li>
                <strong>Character Lab</strong> - experiment with radicals to construct real characters,
                and decompose existing ones to see how they are built
              </li>
              <li>
                <strong>Guess the meaning</strong> - infer a character's sense from its components
                before being told the answer
              </li>
              <li>
                <strong>Personal memory notes</strong> - leave your own association for how to remember
                a character
              </li>
              <li>
                <strong>AI-generated stories</strong> - when a learner is stuck, AI suggests a creative
                sentence or story, regenerable to taste and tuned to the learner's age and interests
              </li>
              <li>
                <strong>Character of the Day</strong>, streaks, XP, badges and a leaderboard to sustain
                daily engagement
              </li>
            </ul>
            <p className="mt-3">
              Crucially, learners can import vocabulary from any source, so the app supplements
              whatever curriculum they are already following rather than competing with it.
            </p>
          </div>
        ),
      },
      {
        title: "Validating the Method",
        content: (
          <div>
            <p className="mb-3">
              Before building features, we tested whether radical-based learning actually works. We
              ran a survey with <strong>66 respondents</strong> across DKU, NYU Shanghai and other
              institutions, spanning beginner through advanced (48% beginner, 39% intermediate, 14%
              advanced).
            </p>
            <p className="mb-3">
              Embedded in the survey was a blind test. We taught the radical logic, then asked
              participants to infer the meaning of three characters they had not studied - 囧, 呆 and
              鲁. The mean score was <strong>2.82 out of 3</strong>, with roughly 36 of 38 respondents
              correct on each character.
            </p>
            <p className="mb-3">Other findings that shaped the product:</p>
            <ul style={{ listStyleType: "disc" }}>
              <li>Visual associations and mnemonics rated most effective; flashcards rated only "so-so"</li>
              <li>56% find resources through websites rather than app stores - which is why we built the web prototype first</li>
              <li>~55% already use some form of online resource, and Duolingo dominates, with grammar depth its most cited weakness</li>
            </ul>
          </div>
        ),
      },
      {
        title: "Prototype & Public Demo",
        content: (
          <div>
            <p className="mb-3">
              We built a working web prototype first, on the reasoning that it is far faster to
              iterate on feedback before committing to mobile. It demonstrates the full core loop:
              radical-based learning, AI story elements, and game mechanics.
            </p>
            <p className="mb-3">
              On <strong>5 November 2025</strong> we demoed publicly at DKU's Chinese Teatime event to
              over <strong>30 participants</strong>, international students studying Chinese at every
              proficiency level. A follow-up prototype feedback survey drew{" "}
              <strong>32 responses</strong>, and among the three tested mechanics - story creating,
              guess the meaning, and Radical Lab - respondents rated the approach positively and
              asked for repeated quizzes, more interactivity, and AI chat practice.
            </p>
            <p>
              We ran a second showcase at Chinese Teatime on 25 March 2026, in collaboration with the
              Chinese as a Second Language Program.
            </p>
          </div>
        ),
      },
      {
        title: "Quarterly Milestones",
        content: (
          <div>
            <p className="mb-3">
              The midterm report documented progress across technical development, user research,
              community engagement, and team process as RADIKAL moved from concept toward a
              research-supported learning prototype.
            </p>
            <ul style={{ listStyleType: "disc" }}>
              <li>
                Built a web-based prototype first so the team could iterate faster before committing
                to the full mobile app
              </li>
              <li>
                Translated early wireframes into a clearer visual layout with basic navigation and
                gamification features
              </li>
              <li>
                Used the Chinese Teatime demo to test whether radical-based learning, stories, and
                visuals were understandable to real learners
              </li>
              <li>
                Turned public-demo feedback into product direction around guidance, interactivity,
                and personalization
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: "Technical Implementation",
        content: (
          <div>
            <ul style={{ listStyleType: "disc" }}>
              <li><strong>Frontend:</strong> React 18, React Router 7 and Vite 6 with Tailwind CSS and Shadcn/Radix UI; React Query cached to IndexedDB so the app opens fast on slow networks</li>
              <li><strong>Backend:</strong> Supabase for PostgreSQL with row-level security, Edge Functions, auth, storage and scheduled jobs; rewards, streaks and prices are decided on the server, never in the browser</li>
              <li><strong>Mobile:</strong> Capacitor 8 iPhone app, version 2.1 on the App Store (50+ downloads), with Apple In-App Purchase token packs verified on the server</li>
              <li><strong>AI:</strong> Kimi/Moonshot API through a Supabase Edge Function for short, radical-grounded mnemonic stories, covering 9,395 characters across HSK 1 to 9</li>
              <li>
                <strong>Dictionary:</strong> 18,947 characters across HSK 1 to 9, with pinyin, meanings,
                radical breakdowns, stroke counts and audio, built from Unihan, CC-CEDICT, Make Me a
                Hanzi and ivankra/hsk30
              </li>
              <li>
                <strong>Engagement:</strong> an opt-in 8 pm "Radikal Daily" notification on iOS and a
                weekly recap email, "The Radikal Weekly"
              </li>
              <li>
                <strong>Web:</strong> radikal.one on Cloudflare Workers, deployed on every push after CI checks
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: "Learning Modes",
        content: (
          <div>
            <p className="mb-3">
              Version 2 brings the learning modes from the final report together with new games and
              classroom tools:
            </p>
            <ul style={{ listStyleType: "disc" }}>
              <li><strong>Guess the Hanzi</strong> - quiz from mnemonic or definition to character</li>
              <li><strong>Hanzi Lab</strong> - assemble radicals into real characters, in Guided or Free mode; trays only offer radicals that combine</li>
              <li><strong>Test Yourself</strong> - flashcards, 4-choice quizzes and a timed match game; missed cards come back until you get them right</li>
              <li><strong>Memory Tiles</strong> - a matching game whose difficulty starts from your level</li>
              <li><strong>Handwriting</strong> - write any character or word and the app checks it, regardless of stroke order or size</li>
              <li><strong>Focus Mode</strong> - spaced repetition for characters due for review</li>
              <li><strong>Dictionary</strong> - search, radical breakdowns, audio and personal folders</li>
              <li><strong>Class Mode</strong> - teachers host a class with a short code, assign and add words, and follow progress in a ranked roster or a names-only view</li>
              <li><strong>Community</strong> - shared stories, tips and a leaderboard</li>
            </ul>
            <p className="mt-3">
              Guests can play every game without an account, and their progress moves over when they
              sign up. Answers from onboarding set each game's starting level and the themes of the AI
              stories.
            </p>
          </div>
        ),
      },
      {
        title: "Design Iteration",
        content: (
          <p>
            The home screen went through several rounds of visual direction - from a warm orange
            palette, through saturated red and purple gradients, to the current layout: a Character
            of the Day card surrounded by bright, colour-coded cards for each game. Version 2 also
            set a type system (Inter for text, Nunito for headings, Lora for pinyin), kept every
            control at least 44px tall and no text below 11px, and added a text-size setting and
            Reduced Motion support. The screens above show the current app.
          </p>
        ),
      },
      {
        title: "Business Model",
        content: (
          <div>
            <p className="mb-3">
              RADIKAL runs on a freemium model monetised through AI tokens, where each generation
              costs one token. Tokens are sold in bundles, earned free through daily streaks, or
              earned by watching ads, so the app stays usable for learners who cannot pay. For
              schools and universities we offer time-based institutional licences.
            </p>
            <p>
              We estimate a target market of roughly 15 million tech-savvy learners aged 10-25
              globally, within a digital language learning industry projected to reach $14.8 billion
              by 2028. The project supports UN SDG 4 (Quality Education).
            </p>
            <p className="mt-3">
              The final pricing plan includes a free tier with 3 daily tokens, paid token packs, and
              institutional licensing at $6 per student for a 6-month term. On iOS, token packs are
              sold through Apple In-App Purchase and verified on the server before tokens are credited.
            </p>
          </div>
        ),
      },
      {
        title: "Challenges",
        content: (
          <div>
            <p className="mb-3">
              The most significant challenge was our own inexperience. We intended to build mobile
              from the start, but quickly recognised we lacked depth in both UI/UX and mobile
              engineering - so we deliberately stepped back to a web prototype to learn faster and
              iterate cheaper.
            </p>
            <p>
              The second was data. Personalised learning, Character of the Day, and AI story
              generation all depend on a structured, reliable character dataset, and sourcing and
              cleaning an open one proved considerably harder than anticipated.
            </p>
          </div>
        ),
      },
      {
        title: "What's Next",
        content: (
          <div>
            <ul style={{ listStyleType: "disc" }}>
              <li>Finish the classroom study with 36 students in 200-level Chinese courses at DKU's Center for Teaching and Learning, and turn the results into the next release</li>
              <li>Add server push so the Radikal Daily stays fresh without opening the app</li>
              <li>Handle App Store refund notifications for token packs</li>
              <li>Keep extending the hand-checked meanings and themed word sets in the dictionary</li>
            </ul>
          </div>
        ),
      },
      {
        title: "Team",
        content: (
          <div>
            <p className="mb-2">
              <strong>Team Wision</strong> - DKU Dii Innovation & Entrepreneurship, project IE169
            </p>
            <ul style={{ listStyleType: "disc" }}>
              <li>
                <strong>Nemuulen Togtbaatar</strong> (Computation &amp; Design, 2027) - Team Leader,
                Developer, data collection and survey distribution, communications
              </li>
              <li>
                <strong>Bilguun Dugarsuren</strong> (Applied Mathematics &amp; Computational Science,
                2028) - Survey and logic flow design, Developer, Team Treasurer
              </li>
            </ul>
          </div>
        ),
      },
    ],

    links: [
      {
        label: "radikal.one",
        url: "https://radikal.one",
      },
      {
        label: "Interactive Prototype",
        url: "https://dahlia-seven-32363242.figma.site",
      },
    ],

    documents: [
      {
        title: "Final Report",
        description: "Dii final report: product design, technical architecture, business model and go-to-market plan",
        fileName: "radikal-final-report.pdf",
      },
      {
        title: "Project Proposal",
        description: "Full entrepreneurship proposal: market analysis, business strategy, financials",
        fileName: "radikal-proposal.pdf",
      },
      {
        title: "Midterm Report",
        description: "Quarterly progress, challenges, roadmap and budget (IE169)",
        fileName: "radikal-midterm-report.pdf",
      },
      {
        title: "User Research Report",
        description: "Survey of 66 Chinese learners on pain points and memorisation methods",
        fileName: "radikal-user-research-report.pdf",
      },
      {
        title: "Prototype Feedback Report",
        description: "Feedback from 32 participants following the Chinese Teatime demo",
        fileName: "radikal-prototype-feedback.pdf",
      },
    ],

    screens: [
      "/images/projects/radikal-app-home.webp",
      "/images/projects/radikal-app-character.webp",
      "/images/projects/radikal-app-ai-story.webp",
      "/images/projects/radikal-app-guess-hanzi.webp",
      "/images/projects/radikal-app-hanzi-lab.webp",
      "/images/projects/radikal-app-test-types.webp",
      "/images/projects/radikal-app-dictionary.webp",
      "/images/projects/radikal-app-class-mode.webp",
    ],
    gallery: [
      "/images/projects/radikal-app-store-header.webp",
    ],
  };

  return <ProjectDetailTemplate data={projectData} onBack={onBack} />;
}

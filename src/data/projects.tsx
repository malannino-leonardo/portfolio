import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight, ExternalLink, Link2, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiChakraui,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReactquery,
  SiSanity,
  SiShadcnui,
  SiSocketdotio,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVuedotjs,
  SiHtml5,
  SiCss,
  SiPhp,
  SiXampp,
  SiVite,
  SiResend
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";
const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  const hasLive = Boolean(live && live.trim().length > 0);
  const hasRepo = Boolean(repo && repo.trim().length > 0);

  if (!hasLive && !hasRepo) return null;

  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {hasLive && (
        <Link
          className="font-mono underline flex gap-2 cursor-can-hover"
          rel="noopener"
          target="_new"
          href={live!}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {hasRepo && (
        <Link
          className="font-mono underline flex gap-2 cursor-can-hover"
          rel="noopener"
          target="_new"
          href={repo!}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
const PROJECT_SKILLS = {
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  chakra: {
    title: "Chakra UI",
    bg: "black",
    fg: "white",
    icon: <SiChakraui />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  prisma: {
    title: "prisma",
    bg: "black",
    fg: "white",
    icon: <SiPrisma />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  mongo: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
  express: {
    title: "Express",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  reactQuery: {
    title: "React Query",
    bg: "black",
    fg: "white",
    icon: <SiReactquery />,
  },
  shadcn: {
    title: "ShanCN UI",
    bg: "black",
    fg: "white",
    icon: <SiShadcnui />,
  },
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: {
    title: "Tailwind",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  docker: {
    title: "Docker",
    bg: "black",
    fg: "white",
    icon: <SiDocker />,
  },
  yjs: {
    title: "Y.js",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>Y</strong>js
      </span>
    ),
  },
  firebase: {
    title: "Firebase",
    bg: "black",
    fg: "white",
    icon: <SiFirebase />,
  },
  sockerio: {
    title: "Socket.io",
    bg: "black",
    fg: "white",
    icon: <SiSocketdotio />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  vue: {
    title: "Vue.js",
    bg: "black",
    fg: "white",
    icon: <SiVuedotjs />,
  },
  react: {
    title: "React.js",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  sanity: {
    title: "Sanity",
    bg: "black",
    fg: "white",
    icon: <SiSanity />,
  },
  spline: {
    title: "Spline",
    bg: "black",
    fg: "white",
    icon: <SiThreedotjs />,
  },
  gsap: {
    title: "GSAP",
    bg: "black",
    fg: "white",
    icon: "",
  },
  framerMotion: {
    title: "Framer Motion",
    bg: "black",
    fg: "white",
    icon: <TbBrandFramerMotion />,
  },
  supabase: {
    title: "Supabase",
    bg: "black",
    fg: "white",
    icon: <SiSupabase />,
  },
  html: {
    title: "HTML",
    bg: "black",
    fg: "white",
    icon: <SiHtml5 />,
  },
  css: {
    title: "CSS",
    bg: "black",
    fg: "white",
    icon: <SiCss />,
  },
  php: {
    title: "PHP",
    bg: "black",
    fg: "white",
    icon: <SiPhp />,
  },
  xampp: {
    title: "XAMPP",
    bg: "black",
    fg: "white",
    icon: <SiXampp />,
  },
  vite: {
    title: "Vite",
    bg: "black",
    fg: "white",
    icon: <SiVite />,
  },
  resend: {
    title: "Resend",
    bg: "black",
    fg: "white",
    icon: <SiResend />,
  },
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live?: string;
};
const projects: Project[] = [
  {
    id: "rubiks-cube-simulator",
    category: "Puzzle game",
    title: "Rubik's Cube Simulator",
    src: "/assets/projects-screenshots/rubiks-cube-simulator/landing.webp",
    screenshots: ["landing.webp"],
    skills: {
      frontend: [
        PROJECT_SKILLS.python,
      ],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.supabase,
      ],
    },
    live: "https://giansob.itch.io/rubiks-cube-simulator",
    github: "https://github.com/soban-gianluca/Rubik-Simulator",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A 3D Rubik&apos;s Cube for your PC, with timed modes and online leaderboards.
          </TypographyP>
          <TypographyP className="font-mono ">
            You turn the cube with the mouse or the keyboard, race the clock or other players, and keep a record of your best times. If you get stuck, a built-in solver suggests the next move.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Main menu</TypographyH3>
          <p className="font-mono mb-2">
            Everything starts from one menu: solo play, multiplayer, statistics, achievements, customization, settings and controls. Your username and region sit at the bottom, next to the button that edits your profile.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/rubiks-cube-simulator/main-menu.webp`,
            ]}
          />
          <TypographyH3 className="my-4 mt-8">Game modes</TypographyH3>
          <div className="font-mono mb-2">
            <ul className="list-disc ml-6">
              <li>Free Play gives you a solved cube with no timer. Press X to scramble it whenever you like.</li>
              <li>Easy, Medium and Hard start from a five move, a ten move and a fully random scramble.</li>
              <li>Limited Time asks you to solve a 15 move scramble before the clock runs out, with 1, 5, 10 or 15 minutes to choose from.</li>
              <li>Limited Moves gives you the same scramble with a budget of 15 to 50 moves.</li>
              <li>Daily Cube is one scramble a day for everyone, ranked worldwide.</li>
              <li>Roguelike Run is five timed cubes in a row, each with a longer scramble. Between cubes you pick a power card: an extra undo, a peek at the solver or a 10 second clock freeze.</li>
            </ul>
            <p className="mt-2">
              Each mode has its own background, from a sunset over the hills to a nebula, and the time and move count stay at the bottom of the screen.
            </p>
          </div>
          <SlideShow
            images={[
              `${BASE_PATH}/rubiks-cube-simulator/modes.webp`,
              `${BASE_PATH}/rubiks-cube-simulator/medium-mode.webp`,
              `${BASE_PATH}/rubiks-cube-simulator/hard-mode.webp`,
              `${BASE_PATH}/rubiks-cube-simulator/limited-time.webp`,
            ]}
          />
          <TypographyH3 className="my-4 mt-8">Multiplayer</TypographyH3>
          <p className="font-mono mb-2">
            Up to 8 players can share a lobby. The host either sends a six letter code or makes the lobby public, so anyone can find it in the match browser. The host also picks the mode (Easy, Medium, Hard, Limited Time or Limited Moves), everyone gets the same scramble, and a chat keeps people talking while they wait. Each player&apos;s ping shows next to their name.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/rubiks-cube-simulator/multiplayer-lobby.webp`,
            ]}
          />
          <TypographyH3 className="my-4 mt-8">Achievements and customization</TypographyH3>
          <p className="font-mono mb-2">
            There are 60 achievements, split into groups like beginner, progression, speed, daily, multiplayer and a set of secret ones. Most of them unlock something on the Customization page: 36 cube skins, from Cotton Candy to Magma Core, and the 2x2, 4x4 and 5x5 cubes, which open up after your first solve on Easy, Medium and Hard.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/rubiks-cube-simulator/achievements.webp`,
              `${BASE_PATH}/rubiks-cube-simulator/customization.webp`,
            ]}
          />
          <TypographyH3 className="my-4 mt-8">Statistics</TypographyH3>
          <p className="font-mono mb-2">
            The Statistics page has three tabs. Personal records keeps your best time, moves and TPS for every mode. The global leaderboard can be filtered by mode and by region (Europe, Americas, Asia, Oceania and Africa), and the daily leaderboard ranks everyone on that day&apos;s cube. Records sync online and are also saved on your PC, so you keep them when you play offline.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/rubiks-cube-simulator/global-leaderboard.webp`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "hyrise-studio",
    category: "Freelancer Platform",
    title: "Hyrise Studio",
    src: "/assets/projects-screenshots/hyrise-studio/landing.webp",
    screenshots: ["landing.webp"],
    live: "",
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.ts,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.prisma,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.supabase,
        PROJECT_SKILLS.docker,
      ],
    },
    get content(): JSX.Element {
      return (
        <div>
          <TypographyP className="font-mono ">
            Hyrise Studio is a platform where clients order digital work, like websites, video editing or social media management, and the studio&apos;s freelancers deliver it.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <p className="font-mono mb-2 mt-4">
            The home page opens with a search bar: describe your project in one sentence and the match quiz suggests a service and a freelancer for it, with a fallback ranking when the AI is unavailable. Further down, the page covers the disciplines the studio works in and how it helps a business grow online, from search results to reviews. The whole site is available in Italian, English, Spanish, French and German.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/hyrise-studio/home.webp`,
              `${BASE_PATH}/hyrise-studio/home2.webp`,
            ]}
          />

          <TypographyH3 className="my-4 ">Services</TypographyH3>
          <p className="font-mono mb-2">
            The service catalogue goes from social media management and video editing to music production and full stack web development. You can search it or filter by category, and each service opens a page with the details. Prices are set after a consultation.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/hyrise-studio/services.webp`,
            ]}
          />

          <TypographyH3 className="my-4 ">Team</TypographyH3>
          <p className="font-mono mb-2">
            The team page groups people by role: founder, team leads and specialists. Each card lists the services that person handles and links to their full profile.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/hyrise-studio/team.webp`,
            ]}
          />

          <TypographyH3 className="my-4 ">Projects</TypographyH3>
          <p className="font-mono mb-2">
            A searchable list of delivered work, from websites to video editing, which you can filter by type. Each card shows the stack used and opens the project page.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/hyrise-studio/projects.webp`,
            ]}
          />

          <TypographyH3 className="my-4 ">Agenda</TypographyH3>
          <p className="font-mono mb-2">
            Staff have an internal agenda with day, week and month views, plus tabs for to-dos and orders. Calendars can be shared, the Sync button exports them as an ICS feed for other calendar apps, and reminders arrive by email.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/hyrise-studio/agenda.webp`,
            ]}
          />

          <TypographyH3 className="my-4 ">Account Dashboard</TypographyH3>
          <p className="font-mono mb-2">
            The profile page shows completed and ongoing orders, total spending and loyalty points, along with every device currently signed in. From here you can also download a copy of your data as a JSON file or delete your account.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/hyrise-studio/account-dashboard.webp`,
            ]}
          />

          <TypographyH3 className="my-4 ">Account security</TypographyH3>
          <p className="font-mono mb-2">
            Under Security you can turn on two factor authentication with an authenticator app or email codes, add passkeys to sign in with your fingerprint or device PIN, link a Google or Discord account and change your password.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/hyrise-studio/account-security.webp`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "portfolio",
    category: "Portfolio website",
    title: "My Portfolio",
    src: "/assets/projects-screenshots/portfolio/landing.webp",
    screenshots: ["landing.webp"],
    live: "http://leomal.it/",
    github: "https://github.com/malannino-leonardo/Portfolio",
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.shadcn,
        PROJECT_SKILLS.aceternity,
        PROJECT_SKILLS.framerMotion,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.spline,
      ],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            Hey there! This is my little corner on the web where I mix creativity and code in a fun and relaxed way.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">
            Beautiful 3D Objects{" "}
          </TypographyH3>
          <p className="font-mono mb-2">
            Did you check out that 3D keyboard modal? It&apos;s super cool!
            The whole keyboard pops out in 3D right on the site 🤯, and when you smash a key,
            it shows off a skill in a fun, goofy way. It&apos;s like typing, but way cooler.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/portfolio/home.webp`,
              `${BASE_PATH}/portfolio/skills.webp`,
            ]}
          />
          <TypographyH3 className="my-4 ">Space Theme</TypographyH3>
          <p className="font-mono mb-2">
            Dark background + floating particles = super cool space vibes.
          </p>
          <SlideShow images={[`${BASE_PATH}/portfolio/navbar.webp`]} />
          <TypographyH3 className="my-4 mt-8">Projects</TypographyH3>

          <p className="font-mono mb-2">
            Here are my coolest projects.
            Just the good stuff, no boring bits.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/portfolio/projects.webp`,
              `${BASE_PATH}/portfolio/project.webp`,
            ]}
          />
          <p className="font-mono mb-2 mt-8 text-center">
            This site isn&apos;t just a portfolio. It&apos;s got its own style.
          </p>
        </div>
      );
    },
  },
  {
    id: "macos-style-portfolio",
    category: "Portfolio website",
    title: "MacOS Style Portfolio",
    src: "/assets/projects-screenshots/macos-style-portfolio/landing.webp",
    screenshots: ["landing.webp"],
    live: "https://sunforgione.com/",
    github: "",
    skills: {
      frontend: [PROJECT_SKILLS.html, PROJECT_SKILLS.css, PROJECT_SKILLS.js],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            A portfolio site that looks and feels like your Mac, with smooth animations, windows you can drag around, and a really cool desktop-like vibe.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow
            images={[
              `${BASE_PATH}/macos-style-portfolio/home.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Desktop Experience</TypographyH3>
          <p className="font-mono mb-2">
            The site works just like your Mac desktop. You can drag windows around, use a dock to jump between things, and everything animates smoothly to keep it feeling alive and interactive.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/macos-style-portfolio/pfp.webp`,
              `${BASE_PATH}/macos-style-portfolio/about-me.webp`,
              `${BASE_PATH}/macos-style-portfolio/notes-app.webp`,
              `${BASE_PATH}/macos-style-portfolio/photos-folder.webp`,
              `${BASE_PATH}/macos-style-portfolio/videos-folder.webp`,
              `${BASE_PATH}/macos-style-portfolio/contacts.webp`,
              `${BASE_PATH}/macos-style-portfolio/reviews.webp`,
              `${BASE_PATH}/macos-style-portfolio/trash.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">OS Starting Animation</TypographyH3>
          <p className="font-mono mb-2">
            You get to see that cool Mac startup animation when you first visit, which sets the mood for the whole experience and makes everything feel really immersive right away.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/macos-style-portfolio/os-starting.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">User Selection</TypographyH3>
          <p className="font-mono mb-2">
            Pick a user profile to get started, kind of like logging into your Mac. Each profile gives you your own personalized setup.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/macos-style-portfolio/user-selection.webp`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "football-championship-website",
    category: "Sports website",
    title: "Universitarian Football Championship",
    src: "/assets/projects-screenshots/football-championship-website/landing.webp",
    screenshots: ["landing.webp"],
    live: "https://tuc-units.infinityfree.me/",
    github: "",
    skills: {
      frontend: [PROJECT_SKILLS.html, PROJECT_SKILLS.css, PROJECT_SKILLS.js],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.php,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.supabase,
        PROJECT_SKILLS.xampp,
      ],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            The website of the Universitarian Football Championship (TUC) in Trieste, with fixtures, results, standings, team rosters and the tournament&apos;s history.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/football-championship-website/home.webp`]} />

          <TypographyH3 className="my-4 mt-8">The tournament</TypographyH3>
          <p className="font-mono mb-2">
            TUC is a 7-a-side tournament between the faculties of the University of Trieste, with a group stage, knockout rounds and prizes for the winners. The tournament page has a map of the pitch with directions, the evening schedule from Monday to Friday, what happens when bad weather or an unplayable pitch postpones a match, and a roll of honour with every winner since 2019.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/football-championship-website/il-torneo.webp`,
              `${BASE_PATH}/football-championship-website/descrizione-torneo.webp`,
              `${BASE_PATH}/football-championship-website/giornate-e-orari.webp`,
              `${BASE_PATH}/football-championship-website/albo-doro.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Teams</TypographyH3>
          <p className="font-mono mb-2">
            Each team card shows the faculty, the captain, the group and how many players are registered, and opens the full roster.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/football-championship-website/le-squadre.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Fixtures and results</TypographyH3>
          <p className="font-mono mb-2">
            Matches are grouped by phase, and you can expand or collapse each phase. Every match shows the date, kick-off time, both team logos and the final score.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/football-championship-website/calendario-e-risultati.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Standings and bracket</TypographyH3>
          <p className="font-mono mb-2">
            Every group has its own table with points, wins, draws, losses and goal difference. Ties are broken by goal difference, goals scored, goals conceded, wins and fair play score, and the top four of each group go through to the round of 16. From there a bracket follows the knockout stage up to the final and the third place match. The same page also lists top scorers, best players and discipline.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/football-championship-website/classifica.webp`,
              `${BASE_PATH}/football-championship-website/tabellone.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Awards</TypographyH3>
          <p className="font-mono mb-2">
            Team and individual awards from every edition, such as tournament winner, top scorer and MVP. You can search by player, team or award, and filter by edition and category.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/football-championship-website/premi.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">About us</TypographyH3>
          <p className="font-mono mb-2">
            TUC is organized by Studenti in Movimento, an independent student list at the University of Trieste. This page presents the association, its work on student representation and the other events it runs.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/football-championship-website/sim.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Registration</TypographyH3>
          <p className="font-mono mb-2">
            The registration page covers requirements, deadlines and fees. Players sign up with their personal details, student number, team, position and shirt number, then upload the signed registration form as a PDF.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/football-championship-website/iscrizioni.webp`,
              `${BASE_PATH}/football-championship-website/modulo-iscrizione.webp`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "eu-puzzle",
    category: "Puzzle game",
    title: "EU Puzzle",
    src: "/assets/projects-screenshots/eu-puzzle/landing.webp",
    screenshots: ["home.webp"],
    live: "https://eu-puzzle.netlify.app/",
    github: "https://github.com/malannino-leonardo/eu-puzzle",
    skills: {
      frontend: [PROJECT_SKILLS.html, PROJECT_SKILLS.css, PROJECT_SKILLS.js],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.supabase,
      ],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            An interactive map game where you rebuild the European Union by dragging its 27 member states back into place. It comes in English and Italian, with music and sound effects.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/eu-puzzle/home.webp`]} />

          <TypographyH3 className="my-4 mt-8">Difficulty levels</TypographyH3>
          <p className="font-mono mb-2">
            Easy shows the country outlines and snaps pieces from far away. Medium leaves the board empty, so you need to know which countries border each other. On Hard every piece starts rotated: right-click to turn it 90 degrees, then place it precisely. During a game the top bar shows your progress, difficulty and time, next to buttons for reset, the tutorial and a hint that circles the smallest country still loose. Each country you place shows its capital, population and a short fact.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/eu-puzzle/difficulty.webp`,
              `${BASE_PATH}/eu-puzzle/in-game.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Quiz</TypographyH3>
          <p className="font-mono mb-2">
            The quiz has four topics with 10 questions each: what the EU is, how it works, what it changes in your daily life and what&apos;s on its agenda. Every question has a related picture and a link to its source, and a wrong answer shows the correct one with a short explanation. Your best score for each topic is saved.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/eu-puzzle/quiz-mode.webp`,
              `${BASE_PATH}/eu-puzzle/quiz-correct.webp`,
              `${BASE_PATH}/eu-puzzle/quiz-wrong.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Records and leaderboard</TypographyH3>
          <p className="font-mono mb-2">
            The Statistics page has your personal records and a leaderboard for each difficulty. You can play as a guest, or sign in with a magic link sent to your email to save your best times to your account and appear on the leaderboard.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/eu-puzzle/leaderboard.webp`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "la-bottega-del-cicchetto",
    category: "Night bar website",
    title: "La Bottega del Cicchetto",
    src: "/assets/projects-screenshots/la-bottega-del-cicchetto/home.webp",
    screenshots: ["home.webp"],
    live: "https://labottegadelcicchetto.it/",
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.ts,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.supabase,
      ],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            A complete website for La Bottega del Cicchetto, a night bar in Trieste, Italy.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <SlideShow images={[`${BASE_PATH}/la-bottega-del-cicchetto/home.webp`]} />

          <TypographyH3 className="my-4 mt-8">Menu & Categories</TypographyH3>
          <p className="font-mono mb-2">
            Showcasing the menu of La Bottega del Cicchetto with categories, photos, descriptions, allergens, prices and discounts dedicated to universitarian students.
            <br></br>
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/la-bottega-del-cicchetto/menu-categories.webp`,
              `${BASE_PATH}/la-bottega-del-cicchetto/menu-items.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Events & Special events</TypographyH3>
          <p className="font-mono mb-2">
            Showcasing the events & Special events of La Bottega del Cicchetto.
            <br></br>
          </p>

          <SlideShow
            images={[
              `${BASE_PATH}/la-bottega-del-cicchetto/events.webp`,
              `${BASE_PATH}/la-bottega-del-cicchetto/frosty-weekend.webp`,
            ]}
          />
          <TypographyH3 className="my-4 mt-8">Merchandise</TypographyH3>
          <p className="font-mono mb-2">
            Showcasing the merch of La Bottega del Cicchetto, including online purchases with local pickup option.
            <br></br>
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/la-bottega-del-cicchetto/shop.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Consultation</TypographyH3>
          <p className="font-mono mb-2">
            Showcasing the consultation info of La Bottega del Cicchetto.
            <br></br>
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/la-bottega-del-cicchetto/consulenze.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Account & settings</TypographyH3>
          <p className="font-mono mb-2">
            Manage your account and customize your settings.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/la-bottega-del-cicchetto/profile.webp`,
              `${BASE_PATH}/la-bottega-del-cicchetto/account.webp`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "agenda-app",
    category: "Agenda web app",
    title: "Agenda web app",
    src: "/assets/projects-screenshots/agenda/home.webp",
    screenshots: ["home.webp"],
    live: "https://agenda-app-leo.vercel.app/",
    github: "https://github.com/malannino-leonardo/agenda-app",
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.vite,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.ts,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.supabase,
      ],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            A complete web application for managing daily tasks and schedules, designed to help you stay organized and on top of your responsibilities.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <SlideShow images={[`${BASE_PATH}/agenda/home.webp`]} />

          <TypographyH3 className="my-4 mt-8">Agenda section</TypographyH3>
          <p className="font-mono mb-2">
            Showcasing the agenda section of the web app, including daily, weekly and monthly tasks organized in different calendars.
            <br></br>
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/agenda/agenda.webp`,
              `${BASE_PATH}/agenda/new-calendar.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Tasks section</TypographyH3>
          <p className="font-mono mb-2">
            Showcasing the tasks section of the web app, including pending tasks, completed tasks and overdue tasks.
            <br></br>
          </p>

          <SlideShow
            images={[
              `${BASE_PATH}/agenda/tasks.webp`,
              `${BASE_PATH}/agenda/new-task.webp`,
            ]}
          />
          <TypographyH3 className="my-4 mt-8">Projects section</TypographyH3>
          <p className="font-mono mb-2">
            Showcasing the projects section of the web app, including projects, tasks and events.
            <br></br>
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/agenda/projects.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Account & settings</TypographyH3>
          <p className="font-mono mb-2">
            Manage your account and customize your settings.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/agenda/account-settings.webp`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "aerocare",
    category: "Aircraft detailing website",
    title: "AerocareFVG",
    src: "/assets/projects-screenshots/aerocare/home.webp",
    screenshots: ["home.webp"],
    live: "https://aerocarefvg.it/",
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.vite,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.ts,
      ],
      backend: [
        PROJECT_SKILLS.resend,
      ],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            Custom web application for showcasing an aircraft detailing company, including services, aircrafts types and contact information.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <SlideShow
            images={[
              `${BASE_PATH}/aerocare/home.webp`,
              `${BASE_PATH}/aerocare/servizi.webp`,
              `${BASE_PATH}/aerocare/settori.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Services page</TypographyH3>
          <p className="font-mono mb-2">
            Showcasing the services page of the web app, including Interior Cleaning, Deep Interior Cleaning, Exterior Detailing, Full Aircraft Detail and Periodic Cleaning.
            <br></br>
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/aerocare/servizi-page.webp`,
              `${BASE_PATH}/aerocare/servizi-page2.webp`,
              `${BASE_PATH}/aerocare/servizi-page3.webp`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Contacts section</TypographyH3>
          <p className="font-mono mb-2">
            Showcasing the contacts section of the web app, including contact form, phone number, WhatsApp, email address and social media links.
            <br></br>
          </p>

          <SlideShow
            images={[
              `${BASE_PATH}/aerocare/contatti.webp`,
            ]}
          />
        </div>
      );
    },
  },
];
export default projects;

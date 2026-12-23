import { SVGProps } from "react";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Chip,
  Link,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Switch,
} from "@heroui/react";
import { JSX } from "react/jsx-runtime";
import { useTheme } from "../hooks/useTheme";

export const MoonIcon = (props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) => {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      height="1em"
      role="presentation"
      viewBox="0 0 24 24"
      width="1em"
      {...props}
    >
      <path
        d="M21.53 15.93c-.16-.27-.61-.69-1.73-.49a8.46 8.46 0 01-1.88.13 8.409 8.409 0 01-5.91-2.82 8.068 8.068 0 01-1.44-8.66c.44-1.01.13-1.54-.09-1.76s-.77-.55-1.83-.11a10.318 10.318 0 00-6.32 10.21 10.475 10.475 0 007.04 8.99 10 10 0 002.89.55c.16.01.32.02.48.02a10.5 10.5 0 008.47-4.27c.67-.93.49-1.519.32-1.79z"
        fill="currentColor"
      />
    </svg>
  );
};

export const SunIcon = (props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) => {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      height="1em"
      role="presentation"
      viewBox="0 0 24 24"
      width="1em"
      {...props}
    >
      <g fill="currentColor">
        <path d="M19 12a7 7 0 11-7-7 7 7 0 017 7z" />
        <path d="M12 22.96a.969.969 0 01-1-.96v-.08a1 1 0 012 0 1.038 1.038 0 01-1 1.04zm7.14-2.82a1.024 1.024 0 01-.71-.29l-.13-.13a1 1 0 011.41-1.41l.13.13a1 1 0 010 1.41.984.984 0 01-.7.29zm-14.28 0a1.024 1.024 0 01-.71-.29 1 1 0 010-1.41l.13-.13a1 1 0 011.41 1.41l-.13.13a1 1 0 01-.7.29zM22 13h-.08a1 1 0 010-2 1.038 1.038 0 011.04 1 .969.969 0 01-.96 1zM2.08 13H2a1 1 0 010-2 1.038 1.038 0 011.04 1 .969.969 0 01-.96 1zm16.93-7.01a1.024 1.024 0 01-.71-.29 1 1 0 010-1.41l.13-.13a1 1 0 011.41 1.41l-.13.13a.984.984 0 01-.7.29zm-14.02 0a1.024 1.024 0 01-.71-.29l-.13-.14a1 1 0 011.41-1.41l.13.13a1 1 0 010 1.41.97.97 0 01-.7.3zM12 3.04a.969.969 0 01-1-.96V2a1 1 0 012 0 1.038 1.038 0 01-1 1.04z" />
      </g>
    </svg>
  );
};

const FEATURES = [
  {
    title: "Stream or Go Offline",
    body: "Direct-play streaming straight from your own Audiobookshelf server, or download a book first and listen with zero connection at all.",
  },
  {
    title: "E-books & Podcasts",
    body: "Read EPUB, PDF, and CBZ/CBR titles and follow your podcast feeds — the same library, the same app.",
  },
  {
    title: "Built for the Road",
    body: "Background playback, lock-screen and notification controls, plus Android Auto and CarPlay support.",
  },
  {
    title: "Always in Sync",
    body: "Real-time progress sync across every device you own, so picking a book back up never means hunting for your place.",
  },
  {
    title: "Bookmarks & Chapters",
    body: "Jump straight to a chapter or drop a bookmark mid-scene — find your way back exactly where you left off.",
  },
  {
    title: "Linked Books & Streaks",
    body: "Link an audiobook to its ebook to switch between listening and reading, and keep a streak going with an optional daily reminder.",
  },
  {
    title: "Make It Yours",
    body: "Swappable UI skins, adjustable playback speed, and a sleep timer that actually turns things off.",
  },
];

const PERCOLATE_FEATURES = [
  {
    title: "Your Library, Your Server",
    body: "Audiobooks, ebooks and comics on a server you or someone you know runs. Upload your own, and download for offline listening.",
  },
  {
    title: "Read Together",
    body: "Add friends, share books, listen together, and join circles that hide spoilers until you catch up.",
  },
  {
    title: "Private by Default",
    body: "Invite-only accounts, two-step sign-in, child accounts with a guardian, and you can export or delete your data in the app.",
  },
];

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col transition-colors duration-300">
      {/* Navbar */}
      <Navbar maxWidth="xl" position="static" className="shadow-sm bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md">
        <NavbarBrand className="hidden md:flex">
          <span className="font-bold text-xl text-primary">Steeped</span>
        </NavbarBrand>
        <NavbarContent justify="end">
          <NavbarItem>
            <a href="https://github.com/CodeNeedsCoffee/Steeped" className="text-gray-700 dark:text-gray-300 transition-colors">
              GitHub
            </a>
          </NavbarItem>
          <NavbarItem>
            <Link href="https://www.audiobookshelf.org/">
              <Button color="primary" variant="flat">
                Audiobookshelf
              </Button>
            </Link>
          </NavbarItem>

          {/* 🌗 Theme Switch */}
          <NavbarItem>
            <Switch
              isSelected={theme === "dark"}
              onValueChange={toggleTheme}
              aria-label="Toggle theme"
              color="secondary"
              size="lg"
              thumbIcon={({ isSelected, className }) =>
                isSelected ? <MoonIcon className={className} /> : <SunIcon className={className} />
              }
            >
            </Switch>
          </NavbarItem>
        </NavbarContent>
      </Navbar>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col justify-center items-center text-center px-6 py-20">
        <img
          className="w-48 h-48 mb-10"
          src="/web-app-manifest-512x512.png"
          alt="Steeped logo"
        />
        <h1 className="text-5xl font-bold mb-4">
          Get <span className="text-primary">Steeped</span> in your next story
        </h1>
        <p className="text-lg text-default-500 max-w-2xl mb-6">
          Steeped is an independent app for your own self-hosted{" "}
          <span className="font-semibold">Audiobookshelf</span> server, with support for{" "}
          <span className="font-semibold">Percolate</span> on the way. It has a modern design and
          swappable skins. It isn't affiliated with or endorsed by the Audiobookshelf team; full credit
          to that project for the server and API it talks to.
        </p>
        <Chip color="secondary" variant="flat" className="mb-8">
          On the App Store now · Android in progress
        </Chip>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="https://apps.apple.com/us/app/steeped-modern-audiobooks/id6797693643">
            <Button variant="solid" color="primary">
              Download on the App Store
            </Button>
          </Link>
          <Link href="https://testflight.apple.com/join/xESRcEcP">
            <Button variant="bordered">Join the TestFlight beta</Button>
          </Link>
          <Link href="https://github.com/CodeNeedsCoffee/Steeped">
            <Button variant="light">View on GitHub</Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 bg-muted/40">
        <h2 className="text-3xl font-bold text-center mb-10">What's Inside</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {FEATURES.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <h3 className="text-xl font-semibold text-primary">{feature.title}</h3>
              </CardHeader>
              <CardBody>
                <p>{feature.body}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      {/* Percolate */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-3">Percolate, Coming Soon</h2>
        <p className="text-default-500 max-w-2xl mx-auto mb-10">
          <Link href="https://github.com/CodeNeedsCoffee/Percolate">Percolate</Link> is a self-hosted,
          open-source library server with social reading. An upcoming version of Steeped connects to it
          alongside Audiobookshelf.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto text-left">
          {PERCOLATE_FEATURES.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <h3 className="text-xl font-semibold text-primary">{feature.title}</h3>
              </CardHeader>
              <CardBody>
                <p>{feature.body}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center border-t border-default-100">
        <p className="text-sm text-default-500">
          © {new Date().getFullYear()} CodeNeedsCoffee — Steeped is an independent, unofficial project,
          not affiliated with Audiobookshelf. Built with ❤️ using Coffee and Code (HeroUI, React, and Vite).
        </p>
        <p className="text-sm mt-2 flex justify-center gap-4">
          <a href="/privacy" className="text-primary">Privacy policy</a>
          <a href="/delete-account" className="text-primary">Delete your account</a>
        </p>
      </footer>
    </div>
  );
}

export default App;

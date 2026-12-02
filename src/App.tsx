import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  X
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { BackgroundCubesGrid } from "@/components/ui/background-cubes-grid";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { TextFlippingBoard } from "@/components/ui/text-flipping-board";
import { resume } from "@/data/resume";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" }
];

const iconByKind = {
  github: Github,
  linkedin: Linkedin
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("projects");

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), 2600);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    navItems.forEach((item) => {
      const node = document.getElementById(item.href.slice(1));
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const [previewProjectIndex, setPreviewProjectIndex] = useState(0);
  const previewProject = resume.projects[previewProjectIndex];
  const title = resume.title.replace("Ã‚Â·", "-").replace("Â·", "-").replace("·", "-");
  const contactLinks = useMemo(
    () => [
      { label: resume.email, href: `mailto:${resume.email}`, icon: Mail },
      { label: resume.phone, href: `tel:${resume.phone}`, icon: Phone },
      ...resume.socials
    ],
    []
  );

  return (
    <div className="relative isolate min-h-screen bg-transparent text-charcoal">
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-70" aria-hidden="true">
        <BackgroundCubesGrid
          variant="isometric"
          cellSize={180}
          topColor="#e8eaed"
          leftColor="#d5d9de"
          rightColor="#c3c8cf"
          amplitude={0.2}
          speed={2.5}
          glowColor="#747b84"
          glow={0.2}
          className="absolute inset-0"
        />
      </div>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="portfolio-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            role="status"
            aria-label="Loading portfolio"
            className="dark fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-charcoal text-ivory"
          >
            <DottedGlowBackground
              className="absolute inset-0"
              opacity={0.55}
              gap={12}
              radius={1.4}
              color="#89919b"
              glowColor="#d5d9de"
              backgroundOpacity={0}
              speedMin={0.3}
              speedMax={1.2}
              speedScale={0.8}
            />
            <div className="relative z-20 flex w-full flex-col items-center px-4 text-center">
              <div className="w-fit max-w-full">
                <TextFlippingBoard
                  text={resume.name.toUpperCase()}
                  compact
                  duration={1.6}
                  className="w-fit max-w-full rounded-none bg-transparent p-0 shadow-none"
                />
              </div>
              <div className="mt-7 flex items-center gap-3 text-xs font-black uppercase tracking-[0.24em] text-ivory/60">
                <span className="size-2 rounded-full bg-copper shadow-[0_0_12px_rgba(207,211,216,0.8)]" />
                Loading portfolio
              </div>
              <div className="mt-5 h-1 w-40 overflow-hidden rounded-full bg-ivory/10">
                <motion.div
                  initial={{ width: "8%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.4, ease: "easeInOut" }}
                  className="h-full rounded-full bg-copper"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-charcoal/10 bg-ivory/95 backdrop-blur-xl">
        <div className="mx-auto flex h-20 w-full items-center justify-between px-[clamp(1.25rem,3vw,4rem)]">
          <a href="#top" className="font-display text-lg font-extrabold tracking-normal">
            {resume.name}
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-4 py-3 text-base font-semibold text-charcoal/70 transition hover:bg-charcoal/5 hover:text-charcoal",
                  activeSection === item.href.slice(1) && "bg-charcoal text-ivory hover:bg-charcoal hover:text-ivory"
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <IconLink href={`mailto:${resume.email}`} label="Email">
              <Mail size={20} />
            </IconLink>
            <a
              href={resume.sourceFile}
              className="inline-flex min-h-12 items-center gap-2 rounded-md bg-charcoal px-5 py-3 text-base font-bold text-ivory shadow-sm transition hover:-translate-y-0.5 hover:bg-burgundy"
            >
              <Download size={19} />
              Resume
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
            className="inline-flex size-11 items-center justify-center rounded-md border border-charcoal/15 bg-white/60 text-charcoal md:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-charcoal/10 bg-ivory px-5 py-4 md:hidden">
            <nav className="grid gap-2" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md px-4 py-4 text-base font-bold text-charcoal/75 hover:bg-charcoal/5"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        <section className="relative isolate overflow-hidden pt-20">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(232,234,237,0.3)_0%,rgba(232,234,237,0.14)_72%,rgba(232,234,237,0)_100%)]" />
          <div className="grid min-h-[calc(100vh-5rem)] w-full items-center gap-12 px-[clamp(1.25rem,4.5vw,6rem)] py-[clamp(3rem,5vh,5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(520px,42vw)] lg:gap-[clamp(3rem,5vw,7rem)]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="w-full max-w-none"
            >
              <p className="mb-6 inline-flex items-center gap-2 rounded-md border border-charcoal/15 bg-white/60 px-4 py-3 text-base font-bold text-burgundy shadow-sm">
                <Sparkles size={18} />
                {title}
              </p>
              <h1 className="max-w-[11ch] font-display text-[clamp(4.5rem,7vw,10.5rem)] font-black leading-[0.9] tracking-normal text-charcoal">
                {resume.name}
              </h1>
              <p className="mt-7 max-w-[58rem] text-[clamp(1.35rem,1.55vw,2rem)] font-semibold leading-[1.55] text-charcoal/78">
                {resume.summary}
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#projects"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-md bg-charcoal px-7 py-4 text-base font-extrabold text-ivory transition hover:-translate-y-0.5 hover:bg-burgundy"
                >
                  View work
                  <ArrowUpRight size={21} />
                </a>
                <a
                  href={resume.sourceFile}
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-md border border-charcoal/20 bg-white/70 px-7 py-4 text-base font-extrabold text-charcoal transition hover:-translate-y-0.5 hover:bg-white"
                >
                  <Download size={21} />
                  Download resume
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 text-base font-bold text-charcoal/70">
                <span className="inline-flex items-center gap-2">
                  <MapPin size={19} />
                  {resume.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Mail size={19} />
                  {resume.email}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-[min(760px,92vw)] lg:mx-0 lg:max-w-none lg:justify-self-end"
            >
              <div className="min-h-[560px] overflow-hidden rounded-lg border border-white/25 bg-charcoal p-5 text-ivory shadow-2xl shadow-charcoal/30 sm:p-6 lg:min-h-[520px]">
                <div className="flex h-full flex-col rounded-md border border-ivory/15 bg-[linear-gradient(145deg,rgba(232,234,237,0.08),rgba(207,211,216,0.12))] p-6 sm:p-8 xl:p-8 2xl:p-10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-copper">
                      <Code2 size={32} />
                      <span className="text-xs font-black uppercase tracking-[0.16em] text-ivory/60">Project preview</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold tabular-nums text-ivory/55">
                        {String(previewProjectIndex + 1).padStart(2, "0")} / {String(resume.projects.length).padStart(2, "0")}
                      </span>
                      <button
                        type="button"
                        aria-label={`Show next project: ${resume.projects[(previewProjectIndex + 1) % resume.projects.length].name}`}
                        onClick={() => setPreviewProjectIndex((index) => (index + 1) % resume.projects.length)}
                        className="inline-flex size-11 items-center justify-center rounded-full border border-ivory/25 bg-ivory/10 text-ivory transition hover:-translate-y-0.5 hover:border-ivory/60 hover:bg-ivory hover:text-charcoal"
                      >
                        <ArrowRight size={19} />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-1 items-center py-12">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={previewProject.name}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -18 }}
                        transition={{ duration: 0.32, ease: "easeOut" }}
                      >
                        <h2 className="font-display text-5xl font-black leading-[1.05] sm:text-6xl lg:text-5xl 2xl:text-6xl">
                          {previewProject.name}
                        </h2>
                        <p className="mt-5 max-w-[34rem] text-lg leading-8 text-ivory/75">
                          {previewProject.shortDescription}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <Section id="projects" eyebrow="Selected work" title="Projects built around practical use">
          <div className="grid auto-rows-fr gap-7 md:grid-cols-2 2xl:grid-cols-3">
            {resume.projects.map((project) => (
              <article key={project.name} className="flex h-full flex-col rounded-lg border border-white/15 bg-charcoal p-8 text-ivory shadow-ember sm:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-black uppercase text-copper">{project.year}</p>
                    <h3 className="mt-3 min-h-20 font-display text-3xl font-black leading-tight text-ivory">{project.name}</h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-md bg-ivory px-4 py-2 text-sm font-black text-charcoal">{project.role}</span>
                    {project.repositoryLink && (
                      <a href={project.repositoryLink} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`} className="inline-flex items-center gap-2 rounded-md border border-ivory/25 px-4 py-2 text-sm font-bold text-ivory hover:bg-ivory hover:text-charcoal">
                        <Github size={17} /> GitHub <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </div>
                <p className="mt-6 min-h-40 text-base leading-7 text-ivory/75">{project.description}</p>
                <p className="mt-6 border-l-4 border-copper pl-5 text-base font-bold text-ivory/85">{project.metric}</p>
                <div className="mt-auto pt-3">
                  <TagList items={project.stack} tone="dark" />
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" eyebrow="Capabilities" title="Languages, tools, and working habits">
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">
            {resume.skills.map((group) => (
              <article key={group.group} className="min-h-72 rounded-lg border border-charcoal/10 bg-white/70 p-8">
                <Code2 className="text-burgundy" size={32} />
                <h3 className="mt-6 font-display text-3xl font-black leading-tight">{group.group}</h3>
                <div className="mt-7 flex flex-wrap gap-3">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-md bg-charcoal px-4 py-3 text-sm font-bold text-ivory">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-lg border border-charcoal/10 bg-white/70 p-7 sm:p-9">
            <h3 className="font-display text-3xl font-black">Coding profiles</h3>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {resume.codingProfiles.map((profile) => (
                <a key={profile.label} href={profile.href} target="_blank" rel="noreferrer" className="group rounded-md border border-charcoal/10 bg-ivory p-5 transition hover:-translate-y-0.5 hover:border-burgundy/40">
                  <span className="flex items-center justify-between font-black text-charcoal">
                    {profile.label}<ArrowUpRight size={18} className="text-burgundy transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  <span className="mt-2 block text-sm font-semibold leading-6 text-charcoal/65">{profile.detail}</span>
                </a>
              ))}
            </div>
          </div>
        </Section>

        <Section id="education" eyebrow="Path" title="Education and certifications">
          <div className="grid gap-7 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-5">
              {resume.education.map((item) => (
                <article key={item.institution} className="rounded-lg border border-charcoal/10 bg-white/70 p-8">
                  <div className="flex items-start gap-5">
                    <BookOpen className="mt-1 shrink-0 text-burgundy" size={30} />
                    <div>
                      <h3 className="font-display text-3xl font-black leading-tight">{item.institution}</h3>
                      <p className="mt-2 text-base font-bold text-charcoal/65">{item.program}</p>
                      <p className="mt-4 text-base leading-7 text-charcoal/70">
                        {item.period} - {item.detail}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="rounded-lg bg-charcoal p-8 text-ivory sm:p-10">
              <Award className="text-copper" size={36} />
              <h3 className="mt-5 font-display text-4xl font-black">Certifications</h3>
              <div className="relative isolate mt-7">
                {resume.certifications.map((certification, index) => (
                  <div
                    key={certification}
                    className={cn(
                      "relative z-10 -mt-3 rounded-md border p-5 text-sm font-bold leading-7 shadow-xl transition duration-200 first:mt-0 hover:z-30 hover:-translate-y-1 sm:p-6",
                      index % 2 === 0
                        ? "border-neutral-300 bg-neutral-700 text-neutral-50"
                        : "border-neutral-300 bg-white text-neutral-800",
                      index % 2 === 0 ? "mr-5 sm:mr-8" : "ml-5 sm:ml-8"
                    )}
                  >
                    {certification}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <section className="bg-charcoal py-8 text-ivory">
          <div className="mx-auto grid w-full gap-4 px-[clamp(1.25rem,4.5vw,6rem)] sm:grid-cols-2 lg:grid-cols-4">
            {resume.achievements.slice(0, 4).map((achievement) => (
              <div key={achievement.label} className="py-4">
                <p className="font-display text-2xl font-black text-copper sm:text-3xl">
                  {achievement.value}
                </p>
                <p className="mt-2 text-sm font-black uppercase tracking-normal text-ivory/65">{achievement.label}</p>
              </div>
            ))}
          </div>
        </section>

        <Section id="contact" eyebrow="Contact" title="Let's build something useful">
          <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr]">
            <article className="rounded-lg bg-burgundy p-8 text-ivory sm:p-10">
              <BriefcaseBusiness className="text-copper" size={38} />
              <h3 className="mt-6 font-display text-4xl font-black">{resume.experience[0]?.role}</h3>
              <p className="mt-3 text-base font-bold text-ivory/65">{resume.experience[0]?.company} · {resume.experience[0]?.period}</p>
              <p className="mt-7 text-lg leading-9 text-ivory/78">{resume.experience[0]?.description}</p>
              <ul className="mt-8 space-y-4">
                {resume.experience[0]?.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-4 text-base font-bold leading-7 text-ivory/86">
                    <span className="mt-2.5 size-2.5 shrink-0 rounded-sm bg-copper" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>

            <div className="rounded-lg border border-charcoal/10 bg-white/70 p-8 sm:p-10">
              <p className="max-w-3xl text-xl font-semibold leading-10 text-charcoal/72">
                I'm open to project collaborations, internships, and opportunities to build full-stack applications
                and AI-powered products that solve practical problems.
              </p>
              <div className="mt-9 grid gap-4 sm:grid-cols-2">
                {contactLinks.map((link) => {
                  const Icon = "icon" in link ? link.icon : iconByKind[link.kind as keyof typeof iconByKind] ?? ArrowUpRight;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      className="group flex min-h-20 items-center justify-between gap-4 rounded-md border border-charcoal/10 bg-ivory px-5 py-4 text-base font-black text-charcoal transition hover:-translate-y-0.5 hover:border-burgundy/40"
                    >
                      <span className="inline-flex min-w-0 items-center gap-3">
                        <Icon className="shrink-0 text-burgundy" size={23} />
                        <span className="truncate">{link.label}</span>
                      </span>
                      <ArrowUpRight className="shrink-0 text-charcoal/45 transition group-hover:text-burgundy" size={20} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </Section>
      </main>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 py-20 sm:py-24 xl:py-28">
      <div className="mx-auto w-full px-[clamp(1.25rem,4.5vw,6rem)]">
        <div className="mb-10 max-w-5xl sm:mb-12">
          <p className="text-base font-black uppercase text-burgundy">{eyebrow}</p>
          <h2 className="mt-4 font-display text-5xl font-black leading-tight sm:text-6xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function TagList({ items, tone = "light" }: { items: string[]; tone?: "light" | "dark" }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {items.map((item) => (
        <span
          key={item}
          className={cn(
            "rounded-md px-4 py-2 text-sm font-bold",
            tone === "dark" ? "bg-ivory/10 text-copper" : "bg-charcoal/6 text-charcoal/70"
          )}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      className="inline-flex size-12 items-center justify-center rounded-md border border-charcoal/15 bg-white/55 text-charcoal transition hover:-translate-y-0.5 hover:border-burgundy/40 hover:text-burgundy"
    >
      {children}
    </a>
  );
}

export default App;

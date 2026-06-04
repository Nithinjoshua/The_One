import {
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
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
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
  const [activeSection, setActiveSection] = useState("projects");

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

  const primaryProject = resume.projects[0];
  const secondaryProjects = resume.projects.slice(1);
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
    <div className="min-h-screen bg-ivory text-charcoal">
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
          <div className="absolute inset-0 -z-10 bg-ivory lg:bg-[linear-gradient(112deg,#f5f1ea_0%,#f5f1ea_54%,#e7d1a5_54%,#e7d1a5_66%,#6d1f36_66%,#6d1f36_100%)]" />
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
              <div className="h-[min(72vh,760px)] min-h-[560px] overflow-hidden rounded-lg border border-white/25 bg-charcoal p-5 text-ivory shadow-2xl shadow-charcoal/30 sm:p-6 lg:min-h-[520px]">
                <div className="flex h-full flex-col justify-between rounded-md border border-ivory/15 bg-[linear-gradient(145deg,rgba(245,241,234,0.08),rgba(200,155,60,0.12))] p-6 sm:p-8 xl:p-8 2xl:p-10">
                  <div>
                    <div className="flex items-center justify-between">
                      <Code2 className="text-copper" size={40} />
                      <span className="rounded-md bg-ivory px-4 py-2 text-sm font-black uppercase text-charcoal">
                        Portfolio
                      </span>
                    </div>
                    <h2 className="mt-8 font-display text-5xl font-black leading-tight sm:text-6xl lg:text-5xl 2xl:text-6xl">
                      {primaryProject.name}
                    </h2>
                    <p className="mt-5 text-lg leading-8 text-ivory/75">{primaryProject.description}</p>
                  </div>

                  <div>
                    <div className="grid grid-cols-2 gap-4">
                      {resume.achievements.slice(0, 4).map((achievement) => (
                        <div key={achievement.label} className="rounded-md bg-ivory/10 p-4 2xl:p-5">
                          <p className="font-display text-3xl font-black text-copper 2xl:text-4xl">
                            {achievement.value.toLocaleString()}
                            {achievement.suffix}
                          </p>
                          <p className="mt-2 text-sm font-bold uppercase leading-5 text-ivory/60">
                            {achievement.label}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      {primaryProject.stack.map((item) => (
                        <span key={item} className="rounded-md border border-copper/35 px-4 py-2 text-sm font-bold text-copper">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="border-y border-charcoal/10 bg-charcoal py-8 text-ivory">
          <div className="mx-auto grid w-full gap-4 px-[clamp(1.25rem,4.5vw,6rem)] sm:grid-cols-2 lg:grid-cols-4">
            {resume.achievements.slice(0, 4).map((achievement) => (
              <div key={achievement.label} className="py-4">
                <p className="font-display text-4xl font-black text-copper sm:text-5xl">
                  {achievement.value.toLocaleString()}
                  {achievement.suffix}
                </p>
                <p className="mt-2 text-sm font-black uppercase tracking-normal text-ivory/65">{achievement.label}</p>
              </div>
            ))}
          </div>
        </section>

        <Section id="projects" eyebrow="Selected work" title="Projects built around practical use">
          <div className="grid items-start gap-7 lg:grid-cols-[1.02fr_0.98fr]">
            <article className="rounded-lg bg-charcoal p-8 text-ivory shadow-ember sm:p-10 xl:p-12">
              <div className="flex flex-wrap items-start justify-between gap-5">
                <div>
                  <p className="text-base font-black uppercase text-copper">{primaryProject.year}</p>
                  <h3 className="mt-3 font-display text-5xl font-black leading-tight">{primaryProject.name}</h3>
                </div>
                <span className="rounded-md bg-ivory px-4 py-3 text-sm font-black text-charcoal">{primaryProject.role}</span>
              </div>
              <p className="mt-7 text-xl leading-10 text-ivory/75">{primaryProject.description}</p>
              <p className="mt-8 border-l-4 border-copper pl-5 text-base font-bold text-ivory/85">{primaryProject.metric}</p>
              <TagList items={primaryProject.stack} tone="dark" />
            </article>

            <div className="grid gap-7">
              {secondaryProjects.map((project) => (
                <article key={project.name} className="rounded-lg border border-charcoal/10 bg-white/65 p-8 shadow-sm sm:p-9">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-black uppercase text-burgundy">{project.year}</p>
                      <h3 className="mt-3 font-display text-4xl font-black leading-tight text-charcoal">{project.name}</h3>
                    </div>
                    <span className="rounded-md bg-charcoal/5 px-4 py-2 text-sm font-black text-charcoal/70">
                      {project.role}
                    </span>
                  </div>
                  <p className="mt-6 text-lg leading-9 text-charcoal/70">{project.description}</p>
                  <TagList items={project.stack} />
                </article>
              ))}
            </div>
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
              <div className="mt-7 grid gap-4">
                {resume.certifications.map((certification) => (
                  <div key={certification} className="rounded-md border border-ivory/12 bg-ivory/7 p-5 text-base font-bold leading-7">
                    {certification}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section id="contact" eyebrow="Contact" title="Let's build something useful">
          <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr]">
            <article className="rounded-lg bg-burgundy p-8 text-ivory sm:p-10">
              <BriefcaseBusiness className="text-copper" size={38} />
              <h3 className="mt-6 font-display text-4xl font-black">{resume.experience[0]?.role}</h3>
              <p className="mt-3 text-base font-bold text-ivory/65">{resume.experience[0]?.period}</p>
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
                I'm open to project collaborations, internships, and opportunities where web development, AI/ML learning,
                and accessibility-focused product thinking can meet real users.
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
    <section id={id} className="scroll-mt-28 border-t border-charcoal/10 py-20 sm:py-24 xl:py-28">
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

import { Github, Linkedin, Mail } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { CinematicSection } from "@/components/cinematic-section";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

const BLUR_FADE_DELAY = 0.04;

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: DATA.contact.linkedin,
    icon: Linkedin,
    external: true,
    ariaLabel: "LinkedIn Profile",
  },
  {
    name: "GitHub",
    href: DATA.contact.github,
    icon: Github,
    external: true,
    ariaLabel: "GitHub Profile",
  },
  {
    name: "Email",
    href: DATA.contact.email,
    icon: Mail,
    external: false,
    ariaLabel: `Send email to ${DATA.contact.emailDisplay}`,
  },
] as const;

function SocialLinks({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const buttonSize =
    size === "sm" ? "size-8 sm:size-9" : "size-9 sm:size-10";
  const iconSize = size === "sm" ? "size-4" : "size-4 sm:size-[18px]";

  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {SOCIAL_LINKS.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.name}
            href={item.href}
            aria-label={item.ariaLabel}
            title={item.name}
            {...(item.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className={cn(
              "inline-flex items-center justify-center rounded-full border border-border/80 bg-card/60 text-muted-foreground shadow-sm",
              "transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-accent hover:text-foreground",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              buttonSize
            )}
          >
            <Icon className={iconSize} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

export default function Page() {
  return (
    <main className="flex flex-col min-h-[100dvh] space-y-10">
      {/* Hero Section */}
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-4 flex justify-between items-center">
            <div className="flex-col flex flex-1 space-y-1.5">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
                yOffset={8}
                text={`Hi, I'm ${DATA.firstName}`}
                emoji={{ value: "👋", className: "text-3xl sm:text-5xl" }}
              />
              <BlurFadeText
                className="max-w-[600px] md:text-xl text-muted-foreground"
                delay={BLUR_FADE_DELAY * 2}
                text={DATA.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2.5}>
                <SocialLinks className="pt-2" />
              </BlurFade>
            </div>

            <BlurFade delay={BLUR_FADE_DELAY} className="shrink-0">
              <Avatar className="size-24 sm:size-28 border border-border/80 shadow-sm">
                <AvatarImage
                  alt={DATA.name}
                  src={DATA.avatarUrl}
                  className="object-[50%_25%]"
                />
                <AvatarFallback className="text-xl sm:text-2xl font-semibold">
                  {DATA.initials}
                </AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="space-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <h2 className="text-xl font-bold">About</h2>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <div className="max-w-full text-pretty font-sans text-sm text-muted-foreground space-y-3 leading-relaxed">
            {DATA.about.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </BlurFade>
      </section>

      {/* Work Experience Section */}
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">Work Experience</h2>
          </BlurFade>

          {DATA.work.length > 0 ? (
            DATA.work.map((work, id) => (
              <BlurFade
                key={`${work.company}-${id}`}
                delay={BLUR_FADE_DELAY * 6 + id * 0.05}
              >
                <ResumeCard
                  logoUrl={work.logoUrl}
                  altText={work.company}
                  title={work.company}
                  subtitle={work.title}
                  href={work.href}
                  badges={work.badges}
                  period={
                    work.start
                      ? `${work.start} - ${work.end ?? "Present"}`
                      : work.end
                  }
                  description={work.description}
                />
              </BlurFade>
            ))
          ) : (
            <BlurFade delay={BLUR_FADE_DELAY * 6}>
              <div className="rounded-lg border border-dashed border-border/80 bg-card/40 px-4 py-5 text-xs sm:text-sm text-muted-foreground">
                No formal work experience added yet. Currently focused on
                academics, building projects, and open to internship
                opportunities.
              </div>
            </BlurFade>
          )}
        </div>
      </section>

      {/* Education Section */}
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">Education</h2>
          </BlurFade>
          {DATA.education.map((education, id) => (
            <BlurFade
              key={`${education.school}-${education.degree}`}
              delay={BLUR_FADE_DELAY * 8 + id * 0.05}
            >
              <ResumeCard
                href={education.href}
                logoUrl={education.logoUrl}
                altText={education.school}
                title={education.school}
                subtitle={education.degree}
                period={
                  education.start
                    ? `${education.start} - ${education.end}`
                    : education.end
                }
              />
            </BlurFade>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-1.5">
            {DATA.skills.map((skill, id) => (
              <BlurFade
                key={skill}
                delay={BLUR_FADE_DELAY * 10 + id * 0.05}
              >
                <Badge>{skill}</Badge>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Cinematic Section */}
      <CinematicSection />

      {/* Projects Section */}
      <section id="projects">
        <div className="space-y-12 w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 11}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm font-medium">
                  My Projects
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Check out my latest work
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  I enjoy building clean, practical web applications and
                  exploring AI/ML ideas. More projects will be added here as I
                  build.
                </p>
              </div>
            </div>
          </BlurFade>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto">
            {DATA.projects.map((project, id) => (
              <BlurFade
                key={project.title}
                delay={BLUR_FADE_DELAY * 12 + id * 0.05}
                inView
              >
                <ProjectCard
                  title={project.title}
                  href={project.href}
                  description={project.description}
                  dates={project.dates}
                  technologies={project.technologies}
                  isPlaceholder={project.isPlaceholder}
                />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <div className="grid items-center justify-center gap-4 px-4 text-center md:px-6 w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 13} inView>
            <div className="space-y-3">
              <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm font-medium">
                Contact
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                Get in Touch
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Want to chat? Feel free to{" "}
                <a
                  href={DATA.contact.email}
                  className="text-blue-500 hover:underline"
                >
                  send me an email
                </a>{" "}
                or connect via{" "}
                <a
                  href={DATA.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline"
                >
                  GitHub
                </a>{" "}
                and{" "}
                <a
                  href={DATA.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline"
                >
                  LinkedIn
                </a>
                . I&apos;ll respond whenever I can.
              </p>
              <SocialLinks className="justify-center pt-3" />
            </div>
          </BlurFade>
        </div>
      </section>

      <footer className="pb-16 sm:pb-12 text-center text-xs text-muted-foreground flex flex-col items-center gap-3">
        <SocialLinks className="justify-center" size="sm" />
        <p>© {new Date().getFullYear()} {DATA.name}. Built with Next.js &amp; Tailwind CSS.</p>
      </footer>
    </main>
  );
}

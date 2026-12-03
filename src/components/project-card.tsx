import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  title: string;
  href?: string;
  description: string;
  dates: string;
  technologies: readonly string[];
  isPlaceholder?: boolean;
}

/**
 * Clean, recruiter-friendly project showcase card matching the portfolio grid.
 */
export function ProjectCard({
  title,
  href,
  description,
  dates,
  technologies,
  isPlaceholder = false,
}: ProjectCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-lg border bg-card text-card-foreground transition-all duration-300 ease-out h-full p-4",
        isPlaceholder
          ? "border-dashed border-border/80 bg-card/40"
          : "hover:shadow-lg hover:border-foreground/20"
      )}
    >
      <div className="flex flex-col space-y-1.5 flex-grow">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            {href && !isPlaceholder ? (
              <Link
                href={href}
                className="inline-flex items-center gap-1 font-semibold tracking-tight text-base hover:underline"
              >
                {title}
                <ArrowUpRight className="size-3.5 text-muted-foreground" />
              </Link>
            ) : (
              <h3 className="inline-flex items-center gap-1.5 font-semibold tracking-tight text-base">
                {isPlaceholder && (
                  <Sparkles className="size-3.5 text-muted-foreground" />
                )}
                {title}
              </h3>
            )}
            <time className="block font-sans text-xs text-muted-foreground">
              {dates}
            </time>
          </div>
        </div>
        <p className="font-sans text-xs text-muted-foreground leading-relaxed pt-1">
          {description}
        </p>
      </div>

      {technologies.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1 pt-2">
          {technologies.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="px-1.5 py-0.5 text-[10px] font-medium"
            >
              {tech}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}

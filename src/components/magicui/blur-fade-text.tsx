"use client";

import { useMemo } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface BlurFadeTextProps {
  text: string;
  className?: string;
  variant?: Variants;
  characterDelay?: number;
  delay?: number;
  yOffset?: number;
  animateByCharacter?: boolean;
  emoji?: {
    value: string;
    className?: string;
  };
}

/**
 * Reveals hero headings and taglines with a smooth blur-fade entrance.
 */
export default function BlurFadeText({
  text,
  className,
  variant,
  characterDelay = 0.03,
  delay = 0,
  yOffset = 8,
  animateByCharacter = false,
  emoji,
}: BlurFadeTextProps) {
  const defaultVariants: Variants = {
    hidden: { y: yOffset, opacity: 0, filter: "blur(8px)" },
    visible: { y: 0, opacity: 1, filter: "blur(0px)" },
  };

  const combinedVariants = variant || defaultVariants;
  const characters = useMemo(() => Array.from(text), [text]);

  if (animateByCharacter) {
    return (
      <div className="flex">
        <AnimatePresence>
          {characters.map((char, i) => (
            <motion.span
              key={i}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={combinedVariants}
              transition={{
                delay: delay + i * characterDelay,
                ease: "easeOut",
              }}
              className={cn("inline-block", className)}
              style={{ width: char.trim() === "" ? "0.2em" : "auto" }}
            >
              {char}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="flex items-center group">
      <AnimatePresence>
        <motion.span
          key="text"
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={combinedVariants}
          transition={{
            delay,
            duration: 0.45,
            ease: "easeOut",
          }}
          className={cn("inline-block", className)}
        >
          {text}
        </motion.span>
        {emoji && (
          <motion.span
            key="emoji"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={{
              hidden: { y: yOffset, opacity: 0, filter: "blur(8px)" },
              visible: { y: 0, opacity: 1, filter: "blur(0px)" },
            }}
            transition={{
              delay: delay + 0.06,
              duration: 0.45,
              ease: "easeOut",
            }}
            className={cn(
              "inline-block ml-2 group-hover:animate-wave origin-[70%_70%]",
              emoji.className
            )}
          >
            {emoji.value}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

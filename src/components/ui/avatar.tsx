"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface AvatarContextValue {
  imageLoaded: boolean;
  setImageLoaded: React.Dispatch<React.SetStateAction<boolean>>;
}

const AvatarContext = React.createContext<AvatarContextValue | null>(null);

interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {}

export function Avatar({ className, children, ...props }: AvatarProps) {
  const [imageLoaded, setImageLoaded] = React.useState(false);

  return (
    <AvatarContext.Provider value={{ imageLoaded, setImageLoaded }}>
      <span
        className={cn(
          "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
          className
        )}
        {...props}
      >
        {children}
      </span>
    </AvatarContext.Provider>
  );
}

interface AvatarImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {}

export function AvatarImage({
  className,
  src,
  alt,
  onLoad,
  onError,
  ...props
}: AvatarImageProps) {
  const context = React.useContext(AvatarContext);
  const [hasError, setHasError] = React.useState(false);
  const imgRef = React.useRef<HTMLImageElement>(null);

  React.useEffect(() => {
    setHasError(false);
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      context?.setImageLoaded(true);
    } else {
      context?.setImageLoaded(false);
    }
  }, [src]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!src || hasError) {
    return null;
  }

  return (
    // eslint-disable-next-line @next/next/img-element
    <img
      ref={imgRef}
      src={src}
      alt={alt || ""}
      onLoad={(e) => {
        context?.setImageLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        setHasError(true);
        context?.setImageLoaded(false);
        onError?.(e);
      }}
      className={cn(
        "relative z-10 aspect-square h-full w-full shrink-0 object-cover",
        className
      )}
      {...props}
    />
  );
}

interface AvatarFallbackProps extends React.HTMLAttributes<HTMLSpanElement> {}

export function AvatarFallback({
  className,
  children,
  ...props
}: AvatarFallbackProps) {
  const context = React.useContext(AvatarContext);

  if (context?.imageLoaded) {
    return null;
  }

  return (
    <span
      className={cn(
        "absolute inset-0 flex h-full w-full items-center justify-center rounded-full bg-muted text-foreground font-medium",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

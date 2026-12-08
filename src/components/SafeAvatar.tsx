import React, { useEffect, useState } from "react";

interface SafeAvatarProps {
  src?: string | null | undefined;
  name?: string | null | undefined;
  className?: string | undefined;
  imgClassName?: string | undefined;
  fallbackClassName?: string | undefined;
  fallbackText?: string | undefined;
  title?: string | undefined;
  onClick?: (() => void) | undefined;
}

export function SafeAvatar({
  src,
  name,
  className = "",
  imgClassName = "w-full h-full object-cover",
  fallbackClassName = "",
  fallbackText,
  title,
  onClick,
}: SafeAvatarProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const cleanSrc = typeof src === "string" ? src.trim() : "";
  const showImage =
    Boolean(cleanSrc) &&
    cleanSrc !== "null" &&
    cleanSrc !== "undefined" &&
    !hasError;

  const trimmedName = (name || "").trim();
  const initials =
    fallbackText ?? (trimmedName ? trimmedName[0]!.toUpperCase() : "?");

  return (
    <div className={className} title={title} onClick={onClick}>
      {showImage ? (
        <img
          src={cleanSrc}
          alt={trimmedName || "Avatar"}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      ) : (
        <span className={fallbackClassName}>{initials}</span>
      )}
    </div>
  );
}

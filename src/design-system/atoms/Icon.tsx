import React from "react";

type IconVariant = "success" | "error";

interface IconProps {
  variant: IconVariant;
}

export const Icon: React.FC<IconProps> = ({ variant }) => {
  const iconClass = `toast-icon toast-icon--${variant}`;

  return (
    <span className={iconClass} aria-hidden="true">
      {variant === "success" ? "✔" : "✖"}
    </span>
  );
};

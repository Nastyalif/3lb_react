import React from "react";

interface CloseButtonProps {
  onClick?: () => void;
}

export const CloseButton: React.FC<CloseButtonProps> = ({ onClick }) => {
  return (
    <button
      type="button"
      className="toast-close-btn"
      aria-label="Закрити повідомлення"
      onClick={onClick}
    >
      ×
    </button>
  );
};

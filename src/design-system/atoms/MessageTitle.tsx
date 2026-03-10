import React from "react";

interface MessageTitleProps {
  children: React.ReactNode;
}

export const MessageTitle: React.FC<MessageTitleProps> = ({ children }) => {
  return <h2 className="toast-title">{children}</h2>;
};

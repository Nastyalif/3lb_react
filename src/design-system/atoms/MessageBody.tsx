import React from "react";

interface MessageBodyProps {
  children: React.ReactNode;
}

export const MessageBody: React.FC<MessageBodyProps> = ({ children }) => {
  return <p className="toast-body">{children}</p>;
};

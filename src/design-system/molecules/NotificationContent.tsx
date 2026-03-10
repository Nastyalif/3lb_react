import React from "react";
import { MessageTitle } from "../atoms/MessageTitle";
import { MessageBody } from "../atoms/MessageBody";
import { CloseButton } from "../atoms/CloseButton";

interface NotificationContentProps {
  title: string;
  body: string;
}

export const NotificationContent: React.FC<NotificationContentProps> = ({
  title,
  body,
}) => {
  return (
    <div className="toast-content">
      <div className="toast-text">
        <MessageTitle>{title}</MessageTitle>
        <MessageBody>{body}</MessageBody>
      </div>
      <CloseButton />
    </div>
  );
};

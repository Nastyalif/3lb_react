import React from "react";
import { Icon } from "../atoms/Icon";
import { NotificationContent } from "../molecules/NotificationContent";

type ToastVariant = "success" | "error";

interface NotificationToastProps {
  variant: ToastVariant;
  title: string;
  body: string;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({
  variant,
  title,
  body,
}) => {
  return (
    <div className={`toast toast--${variant}`}>
      <Icon variant={variant} />
      <NotificationContent title={title} body={body} />
    </div>
  );
};

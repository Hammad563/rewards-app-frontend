import React from "react";
import clsx from "clsx";

type AlertType = "error" | "success" | "info";

interface AlertProps {
  type?: AlertType;
  message: string;
  className?: string;
}

export default function Alert({ type = "info", message, className }: AlertProps) {
  const baseStyles = "p-4 rounded border max-w-xl";

  const styles = {
    error: "bg-red-50 border-red-200 text-red-700",
    success: "bg-green-50 border-green-200 text-green-700",
    info: "bg-blue-50 border-blue-200 text-blue-700",
  };

  return (
    <div className={clsx(baseStyles, styles[type], className)}>
      {message}
    </div>
  )
}
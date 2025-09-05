import type { FC } from "react";

interface BtnProps {
  type?: "primary" | "danger";
  text?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
}

export const Btn: FC<BtnProps> = ({
  type = "primary",
  text,
  onClick,
  icon,
}) => {
  const baseStyles =
    "flex items-center gap-x-2 p-2 text-lg rounded-xl transition-colors cursor-pointer";
  const typeStyles = {
    primary: "bg-blue-500 hover:bg-blue-600 text-white",
    danger: "bg-red-500 hover:bg-red-600 text-white",
  };
  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${typeStyles[type]}`}
      disabled={!onClick}
    >
      {icon}
      {text && <span>{text}</span>}
    </button>
  );
};

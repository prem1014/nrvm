import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
}

const Button = ({
  children,
  variant = "primary",
  className,
  ...props
}: Props) => {
  const styles = {
    primary:
      "bg-teal-700 hover:bg-teal-800 text-white",

    secondary:
      "bg-amber-500 hover:bg-amber-600 text-white",

    outline:
      "border border-slate-300 hover:bg-slate-100 text-slate-700",
  };

  return (
    <button
      className={clsx(
        "rounded-full px-6 py-3 font-semibold transition-all duration-300",
        styles[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
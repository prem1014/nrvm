import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const Card = ({ children }: Props) => {
  return (
    <div
      className="
      rounded-2xl
      bg-white
      shadow-sm
      border
      border-slate-200
      p-6
      transition
      hover:shadow-xl
      "
    >
      {children}
    </div>
  );
};

export default Card;
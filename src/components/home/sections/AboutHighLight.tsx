import { FaCheckCircle } from "react-icons/fa";

interface AboutHighlightsProps {
  items: string[];
}

const AboutHighlights = ({ items }: AboutHighlightsProps) => {
  return (
    <ul className="mt-8 space-y-4">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-3 text-slate-700"
        >
          <FaCheckCircle className="text-teal-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
};

export default AboutHighlights;
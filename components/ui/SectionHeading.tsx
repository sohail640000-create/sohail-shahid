import { ArrowDownRight } from "lucide-react";
export function SectionHeading({
  eyebrow,
  title,
  description,
  index,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  index: string;
}) {
  return (
    <div className="section-heading">
      <div className="section-index">
        <span>{index}</span>
        <ArrowDownRight aria-hidden="true" size={15} strokeWidth={1.7} />
        <span>{eyebrow}</span>
      </div>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

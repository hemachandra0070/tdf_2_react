import Reveal from "@/components/Reveal";

type SectionHeadingProps = {
  kicker: string;
  title: string;
  description?: string;
};

export default function SectionHeading({ kicker, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="section-head">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </Reveal>
  );
}

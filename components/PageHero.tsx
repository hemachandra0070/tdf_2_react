import Reveal from "@/components/Reveal";

type PageHeroProps = {
  kicker: string;
  title: string;
  description: string;
  id?: string;
};

export default function PageHero({ kicker, title, description, id }: PageHeroProps) {
  return (
    <section className="border-b border-[#1f1f1f] bg-bg py-[4.2rem] pb-[2.8rem]">
      <div className="container-shell max-w-[920px]">
        <Reveal>
          <p className="kicker">{kicker}</p>
          <h1 id={id}>{title}</h1>
          <p>{description}</p>
        </Reveal>
      </div>
    </section>
  );
}

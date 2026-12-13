import Reveal from "@/components/Reveal";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

const PageHeader = ({ eyebrow, title, description }: PageHeaderProps) => (
  <Reveal className="mb-16">
    <p className="eyebrow text-gold-400">{eyebrow}</p>
    <h1 className="display mt-3 text-5xl text-navy-200 md:text-7xl">{title}</h1>
    <p className="mt-5 max-w-xl text-lg text-navy-400">{description}</p>
  </Reveal>
);

export default PageHeader;

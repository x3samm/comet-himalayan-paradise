import Image from "next/image";

interface MastheadProps {
  children?: React.ReactNode;
  category: string;
  title: string;
  intro: string;
  src: string;
}

export function Masthead({category,title,intro,src,children}: MastheadProps) {
  return (
    <section className="chp-mast">
      <Image src={src} fill priority alt="" sizes="100vw"/>
      <div>
        <p className="folio">{category}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
        {children}
      </div>
    </section>
  );
}

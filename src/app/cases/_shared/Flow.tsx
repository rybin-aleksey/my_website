import Image from "next/image";
import styles from "./case.module.css";

type FlowProps = {
  src: string;
  alt: string;
  height: number;
  className?: string;
};

export function Flow({ src, alt, height, className }: FlowProps) {
  return (
    <a href={src} className={styles.flow} target="_blank" rel="noopener noreferrer">
      <Image src={src} alt={alt} width={3540} height={height} className={className} unoptimized />
      <span className="visually-hidden">Открыть схему в полном размере в новой вкладке</span>
    </a>
  );
}

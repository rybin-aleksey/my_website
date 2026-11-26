import styles from "./Factoids.module.css";

type Factoid = { value: string; label: string; note: string };

// Ключевые цифры кейса под обложкой.
export function Factoids({ items, label }: { items: Factoid[]; label: string }) {
  return (
    <section aria-label={label}>
      <ul className={styles.list}>
        {items.map(({ value, label, note }) => (
          <li key={value + label} className={styles.item}>
            <p className={styles.value}>{value}</p>
            <p className={styles.label}>{label}</p>
            <p className={styles.note}>{note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

import styles from "./Ticker.module.css";

export function Ticker({ items }: { items: string[] }) {
  return (
    <div className={styles.ticker} aria-hidden="true">
      <div className={styles.track}>
        {[0, 1].map((copy) => (
          <div className={styles.group} key={copy}>
            {items.map((item) => (
              <span className={styles.item} key={`${copy}-${item}`}>
                {item}
                <span className={styles.mark}>*</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

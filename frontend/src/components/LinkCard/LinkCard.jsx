import { useState } from "react";
import styles from "./LinkCard.module.css";

export default function LinkCard({ link }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(link.shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.card}>
      {link.meta.image && (
        <img
          className={styles.image}
          src={link.meta.image}
          alt={link.meta.title ?? ""}
          onError={(e) => (e.target.style.display = "none")}
        />
      )}

      <div className={styles.body}>
        {link.meta.title && <h3 className={styles.title}>{link.meta.title}</h3>}

        {link.meta.description && (
          <p className={styles.description}>{link.meta.description}</p>
        )}

        <div className={styles.footer}>
          <a
            className={styles.shortUrl}
            href={link.shortUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.shortUrl}
          </a>

          <button className={styles.copyBtn} onClick={handleCopy}>
            {copied ? "✓ Copied" : "Copy"}
          </button>
        </div>

        <p className={styles.originalUrl}>{link.originalUrl}</p>
      </div>
    </div>
  );
}

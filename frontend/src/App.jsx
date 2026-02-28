import { useState } from "react";
import { createLink } from "./api/links.js";
import UrlForm from "./components/UrlForm/index.js";
import LinkCard from "./components/LinkCard/index.js";
import styles from "./App.module.css";

export default function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (url) => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const link = await createLink(url);
      setResult(link);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.logo}>Shortener</h1>
        <p className={styles.tagline}>Shorten URLs. Preview metadata.</p>
      </header>

      <main className={styles.main}>
        <UrlForm onSubmit={handleSubmit} loading={loading} />

        {error && <div className={styles.error}>{error}</div>}

        {result && (
          <div className={styles.result}>
            <LinkCard link={result} />
          </div>
        )}
      </main>
    </div>
  );
}

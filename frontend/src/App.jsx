import { useCreateLink } from "./hooks/useCreateLink.js";
import UrlForm from "./components/UrlForm/index.js";
import LinkCard from "./components/LinkCard/index.js";
import styles from "./App.module.css";

export default function App() {
  const { result, loading, error, submit } = useCreateLink();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.logo}>Shortener</h1>
        <p className={styles.tagline}>Shorten URLs. Preview metadata.</p>
      </header>

      <main className={styles.main}>
        <UrlForm onSubmit={submit} loading={loading} />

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

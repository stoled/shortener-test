import { useState } from "react";
import styles from "./UrlForm.module.css";

function isValidUrl(str) {
  try {
    const url = new URL(str.trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export default function UrlForm({ onSubmit, loading }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = value.trim();

    if (!trimmed) {
      setError("Please enter a URL");
      return;
    }

    if (!isValidUrl(trimmed)) {
      setError("Must be a valid URL (http:// or https://)");
      return;
    }

    setError("");
    onSubmit(trimmed);
  };

  const handleChange = (e) => {
    setValue(e.target.value);
    if (error) setError("");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <input
          className={`${styles.input} ${error ? styles.inputError : ""}`}
          type="url"
          placeholder="https://your-long-url.com"
          value={value}
          onChange={handleChange}
          disabled={loading}
          autoFocus
          spellCheck={false}
        />
        <button
          className={styles.button}
          type="submit"
          disabled={loading || !value.trim()}
        >
          {loading ? "Loading..." : "Shorten"}
        </button>
      </div>

      {error && <p className={styles.error}>{error}</p>}
    </form>
  );
}

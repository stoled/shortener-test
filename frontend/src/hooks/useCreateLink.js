import { useState } from "react";
import { createLink } from "../api/links.js";

export function useCreateLink() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (url) => {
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

  return { result, loading, error, submit };
}

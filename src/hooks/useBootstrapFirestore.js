import { useEffect, useState } from "react";

import { bootstrapFirestore } from "../firebase/bootstrap";

export function useBootstrapFirestore() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    bootstrapFirestore()
      .catch((firebaseError) => {
        if (active) {
          setError(firebaseError.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return { loading, error };
}

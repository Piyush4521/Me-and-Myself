import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";

import db from "../firebase/firestore";

export function useFirestoreDocument(collectionName, documentId, fallback = null) {
  const [data, setData] = useState(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const documentReference = doc(db, collectionName, documentId);

    const unsubscribe = onSnapshot(
      documentReference,
      (snapshot) => {
        setData(
          snapshot.exists()
            ? {
                id: snapshot.id,
                ...snapshot.data(),
              }
            : fallback,
        );
        setLoading(false);
        setError("");
      },
      (firebaseError) => {
        setLoading(false);
        setError(firebaseError.message);
      },
    );

    return unsubscribe;
  }, [collectionName, documentId, fallback]);

  return { data, loading, error };
}

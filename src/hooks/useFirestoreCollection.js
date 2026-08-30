import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";

import db from "../firebase/firestore";

export function useFirestoreCollection(
  collectionName,
  { fallback = [], orderField = "order", orderDirection = "asc" } = {},
) {
  const [data, setData] = useState(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const collectionReference = collection(db, collectionName);
    const collectionQuery = orderField
      ? query(collectionReference, orderBy(orderField, orderDirection))
      : collectionReference;

    const unsubscribe = onSnapshot(
      collectionQuery,
      (snapshot) => {
        setData(
          snapshot.docs.map((documentSnapshot) => ({
            id: documentSnapshot.id,
            ...documentSnapshot.data(),
          })),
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
  }, [collectionName, orderDirection, orderField]);

  return { data, loading, error };
}

import {
  doc,
  getDoc,
  serverTimestamp,
  writeBatch,
} from "firebase/firestore";

import db from "./firestore";
import { APP_SCHEMA_VERSION, collectionSeeds, documentSeeds } from "./seedData";

let bootstrapPromise;

function withAuditFields(data) {
  return {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

async function seedMissingDocuments() {
  const batch = writeBatch(db);
  let writeCount = 0;

  const documentEntries = Object.entries(documentSeeds);

  for (const [path, value] of documentEntries) {
    const pathSegments = path.split("/");
    const reference = doc(db, ...pathSegments);
    const snapshot = await getDoc(reference);

    if (!snapshot.exists()) {
      batch.set(reference, withAuditFields(value));
      writeCount += 1;
    }
  }

  const collectionEntries = Object.entries(collectionSeeds);

  for (const [collectionName, records] of collectionEntries) {
    for (const record of records) {
      const reference = doc(db, collectionName, record.id);
      const snapshot = await getDoc(reference);

      if (!snapshot.exists()) {
        const fields = { ...record };
        delete fields.id;
        batch.set(reference, withAuditFields(fields));
        writeCount += 1;
      }
    }
  }

  const schemaReference = doc(db, "appMeta", "schema");
  batch.set(
    schemaReference,
    {
      version: APP_SCHEMA_VERSION,
      bootstrappedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
  writeCount += 1;

  if (writeCount > 0) {
    await batch.commit();
  }
}

export async function bootstrapFirestore() {
  if (!bootstrapPromise) {
    bootstrapPromise = seedMissingDocuments().catch((error) => {
      bootstrapPromise = undefined;
      throw error;
    });
  }

  return bootstrapPromise;
}

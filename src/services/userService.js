import { db } from "./firebase";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";

export const upsertUser = async (user) => {
  if (!user) return;

  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);

  const base = {
    uid: user.uid,
    email: user.email || "",
    displayName: user.displayName || "",
  };

  if (snap.exists()) {
    await setDoc(
      ref,
      {
        ...base,
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );
  } else {
    await setDoc(ref, {
      ...base,
      createdAt: serverTimestamp(),
    });
  }
};


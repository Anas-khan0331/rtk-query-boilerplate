"use client";

import { makeStore } from "@/app/lib/store";
import { useRef } from "react";
import { Provider } from "react-redux";

export default function StoreProvider({ children }) {
  // Use a ref to store the store instance
  const storeRef = useRef();

  if (!storeRef.current) {
    // Create the store instance only the first time this renders
    storeRef.current = makeStore();
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}

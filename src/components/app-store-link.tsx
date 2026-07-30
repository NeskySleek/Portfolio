"use client";

import { ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

type Store = "ios" | "android";

function detectStore(): Store {
  const userAgent = navigator.userAgent;
  return /iPhone|iPad|iPod|Macintosh/i.test(userAgent) ? "ios" : "android";
}

export function AppStoreLink({ ios, android }: { ios: string; android: string }) {
  const [store, setStore] = useState<Store>("android");

  useEffect(() => {
    setStore(detectStore());
  }, []);

  const href = store === "ios" ? ios : android;
  const storeName = store === "ios" ? "App Store" : "Google Play";

  return (
    <a className="case-store-link" href={href} target="_blank" rel="noreferrer" aria-label={`Open Lipaworld on ${storeName}`}>
      <ExternalLink aria-hidden="true" />
      <span>View live app</span>
      <small>{storeName}</small>
    </a>
  );
}

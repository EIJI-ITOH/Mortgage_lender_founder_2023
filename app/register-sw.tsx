"use client";

import { useEffect } from "react";

export default function RegisterSW() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // 登録に失敗しても通常のWeb表示には影響しない
      });
    }
  }, []);
  return null;
}

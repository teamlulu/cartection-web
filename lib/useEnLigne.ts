import { useSyncExternalStore } from "react";

function abonner(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

export function useEnLigne() {
  return useSyncExternalStore(
    abonner,
    () => navigator.onLine,
    () => true
  );
}

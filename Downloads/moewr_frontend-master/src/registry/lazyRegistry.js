import { lazy } from "react";
// A stalled chunk request must settle so the nearest boundary can offer recovery.
export default function lazyRegistry(loader, timeoutMs = 15000) {
  return lazy(
    () =>
      new Promise((resolve, reject) => {
        const timer = setTimeout(
          () => reject(new Error("Registry module load timed out")),
          timeoutMs,
        );
        Promise.resolve()
          .then(loader)
          .then(resolve, reject)
          .finally(() => clearTimeout(timer));
      }),
  );
}

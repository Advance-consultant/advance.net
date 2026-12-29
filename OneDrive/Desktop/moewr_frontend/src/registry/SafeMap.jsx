import { Suspense } from "react";
import lazyRegistry from "./lazyRegistry";
import RegistryBoundary from "./RegistryBoundary";
import { LoadingState } from "./ui";
const Map = lazyRegistry(() => import("./Map"));
export default function SafeMap(props) {
  return (
    <RegistryBoundary>
      <Suspense fallback={<LoadingState label="loadingMap" />}>
        <Map {...props} />
      </Suspense>
    </RegistryBoundary>
  );
}

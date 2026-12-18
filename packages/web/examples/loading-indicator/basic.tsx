import { LoadingIndicator } from "../../src/components/loading-indicator";

export function BasicLoadingIndicator({ rendering = true }: { rendering?: boolean }) {
  return rendering ? <LoadingIndicator label="Rendering" contained /> : null;
}

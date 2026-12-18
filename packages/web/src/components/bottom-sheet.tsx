import type { ReactNode } from "react";
import { Sheet } from "./sheet";

export interface BottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Title. Names the sheet. */
  title: string;
  children?: ReactNode;
  /** Remove blur above moving content. */
  solid?: boolean;
  className?: string;
}

export function BottomSheet(props: BottomSheetProps) {
  return <Sheet {...props} edge="bottom" />;
}

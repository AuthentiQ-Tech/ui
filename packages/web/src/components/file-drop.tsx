import { useState, type DragEvent, type ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * A drop target for a file. The dashed outline is outline, and the drag
 * state fills secondary-container.
 */

export interface FileDropProps {
  /** Name of the target. */
  label: string;
  /** What the operator should drop. */
  hint?: string;
  /** Called with the dropped or chosen files. */
  onFiles: (files: FileList) => void;
  /** Accept filter for the file picker. */
  accept?: string;
  /** Extra content, such as a chosen file name. */
  children?: ReactNode;
  className?: string;
}

export function FileDrop({ label, hint, onFiles, accept, children, className }: FileDropProps) {
  const [over, setOver] = useState(false);

  function take(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setOver(event.type !== "dragleave" && event.type !== "drop");
    if (event.type === "drop" && event.dataTransfer.files.length > 0) onFiles(event.dataTransfer.files);
  }

  return (
    <label
      data-drag={over ? "" : undefined}
      className={cn(
        "flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-large border-2 border-dashed border-outline px-6 py-8 text-center",
        "data-drag:border-transparent data-drag:bg-secondary-container data-drag:text-on-secondary-container",
        className,
      )}
      onDragEnter={take}
      onDragOver={take}
      onDragLeave={take}
      onDrop={take}
    >
      <span className="text-title-small text-on-surface">{label}</span>
      {hint ? <span className="text-body-medium text-on-surface-variant">{hint}</span> : null}
      {children}
      <input
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(event) => {
          if (event.currentTarget.files && event.currentTarget.files.length > 0) onFiles(event.currentTarget.files);
        }}
      />
    </label>
  );
}

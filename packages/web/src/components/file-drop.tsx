import { useId, useState, type ComponentPropsWithRef, type DragEvent, type ReactNode } from "react";
import { UploadIcon } from "@authentiq-tech/icons";
import { cn } from "../lib/cn";
import { Ripple } from "./ripple";

export interface FileDropProps extends Omit<ComponentPropsWithRef<"label">, "htmlFor" | "onDrop" | "onDragEnter" | "onDragLeave" | "onDragOver"> {
  /** Name of the target. */
  label: string;
  /** What the operator should drop. */
  hint?: string;
  /** Called with the dropped or chosen files. */
  onFiles: (files: FileList) => void;
  /** Accept filter for the file picker. */
  accept?: string;
  /** Lock both paths while a job is running. */
  disabled?: boolean;
  /** Validation message supplied by the host. */
  error?: string | undefined;
  /** Passive content such as the chosen filename. */
  children?: ReactNode;
}

export function FileDrop({ label, hint, onFiles, accept, children, className, disabled = false, error, ...rest }: FileDropProps) {
  const [over, setOver] = useState(false);
  const description = useId();
  if (disabled && over) setOver(false);

  function take(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    if (event.type === "dragleave" && event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return;
    const { files, types } = event.dataTransfer;
    const dropping = event.type === "drop";
    setOver(!disabled && !dropping && event.type !== "dragleave" && Array.from(types).includes("Files"));
    if (!disabled && dropping && files.length) onFiles(files);
  }

  return (
    <label
      data-drag={over ? "" : undefined}
      data-dragging={over || undefined}
      data-disabled={disabled || undefined}
      data-error={!!error || undefined}
      className={cn(
        "aq-drop state-layer flex min-h-32 min-w-0 cursor-pointer flex-col items-center justify-center gap-2 rounded-large bg-surface-container-high px-6 py-8 text-center wrap-anywhere text-on-surface compact:gap-1 compact:px-3 compact:py-4",
        className,
      )}
      onDragEnter={take}
      onDragOver={take}
      onDragLeave={take}
      onDrop={take}
      {...rest}
    >
      <UploadIcon animate={false} aria-hidden="true" className="aq-drop-icon size-6"/>
      <span dir="auto" className="text-title-small">{label}</span>
      <span id={description} className="grid max-w-full gap-1 text-body-medium empty:hidden">
        {hint && <span dir="auto" className="aq-drop-hint">{hint}</span>}
        {children}
        {error && <span dir="auto" role="alert" className="aq-drop-error">{error}</span>}
      </span>
      <input type="file" accept={accept} disabled={disabled} aria-label={label}
        aria-describedby={description} aria-invalid={!!error} className="sr-only"
        onChange={event => {
          const files = event.currentTarget.files;
          if (files?.length) onFiles(files);
          event.currentTarget.value = "";
        }}/>
      <Ripple disabled={disabled}/>
    </label>
  );
}

import { useState } from "react";

export default function UploadDropzone({ onFiles, disabled }) {
  const [isDragging, setIsDragging] = useState(false);

  function handleChange(event) {
    onFiles(Array.from(event.target.files));
    event.target.value = "";
  }

  function handleDragOver(event) {
    event.preventDefault();
    if (!disabled) setIsDragging(true);
  }

  function handleDragLeave() {
    setIsDragging(false);
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    if (!disabled) onFiles(Array.from(event.dataTransfer.files));
  }

  const stateClasses = disabled
    ? "cursor-not-allowed opacity-50 border-rule"
    : isDragging
      ? "border-civic bg-civic/5"
      : "border-rule bg-white hover:border-civic";

  return (
    <label
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`group flex cursor-pointer flex-col items-center border border-dashed px-6 py-10 text-center transition focus-within:ring-2 focus-within:ring-civic focus-within:ring-offset-2 ${stateClasses}`}
    >
      <input
        type="file"
        accept="application/pdf,image/jpeg,image/png"
        multiple
        disabled={disabled}
        onChange={handleChange}
        className="sr-only"
      />

      <span
        aria-hidden="true"
        className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-civic/10 text-civic"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 16V4" />
          <path d="M7 9l5-5 5 5" />
          <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
        </svg>
      </span>

      <span className="block font-serif text-xl">
        {isDragging ? "Yahan chhodo" : "Upload agreement pages"}
      </span>
      <span className="mt-2 block text-sm text-ink/70">
        PDF, ya har printed page ki photo (JPG ya PNG). Zyada se zyada 10 files.
      </span>
      <span className="mt-3 block text-sm font-medium text-civic group-hover:underline">
        Files chuno ya yahan drag karo
      </span>
    </label>
  );
}
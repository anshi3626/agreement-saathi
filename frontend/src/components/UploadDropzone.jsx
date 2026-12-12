export default function UploadDropzone({ onFiles, disabled }) {
  function handleChange(event) {
    onFiles(Array.from(event.target.files));
    event.target.value = "";
  }

  function handleDrop(event) {
    event.preventDefault();
    if (!disabled) onFiles(Array.from(event.dataTransfer.files));
  }

  return (
    <label
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
      className="block cursor-pointer border border-dashed border-rule bg-white px-6 py-10 text-center hover:border-civic"
    >
      <input
        type="file"
        accept="application/pdf,image/jpeg,image/png"
        multiple
        disabled={disabled}
        onChange={handleChange}
        className="sr-only"
      />
      <span className="block font-serif text-xl">Upload agreement pages</span>
      <span className="mt-2 block text-sm text-ink/70">
        A PDF, or photos (JPG or PNG) of each printed page. Up to 10 files.
      </span>
    </label>
  );
}
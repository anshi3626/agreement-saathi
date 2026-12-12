const base = import.meta.env.VITE_API_BASE_URL || "";

async function request(path, options) {
  const res = await fetch(`${base}${path}`, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "Something went wrong. Please try again.");
  }
  return data;
}

export function fetchSamples() {
  return request("/api/samples");
}

export async function fetchSampleFile(sample) {
  const res = await fetch(`${base}/api/samples/${sample.id}/file`);
  if (!res.ok) {
    throw new Error("Could not load this sample.");
  }
  const blob = await res.blob();
  return new File([blob], `${sample.id}.pdf`, { type: "application/pdf" });
}

export function analyzeDocuments(files) {
  const form = new FormData();
  files.forEach((file) => form.append("files", file));
  return request("/api/analyze", { method: "POST", body: form });
}
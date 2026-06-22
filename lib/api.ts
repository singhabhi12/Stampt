const MAX_PX = 1024;

export function prepareImage(blobUrl: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      let w = img.naturalWidth;
      let h = img.naturalHeight;
      if (w > MAX_PX || h > MAX_PX) {
        const scale = Math.min(MAX_PX / w, MAX_PX / h);
        w = Math.round(w * scale);
        h = Math.round(h * scale);
      }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d")!.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = blobUrl;
  });
}

export interface GenerateRequest {
  image: string;
  inkFamily: string;
  themeId: string;
  labels: {
    subject: string;
    series: string;
    location?: string;
    year: string;
  };
}

export async function generateStamp(req: GenerateRequest): Promise<string> {
  const res = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Generation failed (${res.status})`);
  }
  const data = await res.json();
  return data.finalImageUrl;
}

export interface SaveStampRequest {
  collectionId?: string;
  newCollectionTitle?: string;
  inkId: string;
  themeId: string;
  sourceImageUrl?: string;
  finalImageUrl: string;
  subject: string;
  series?: string;
  location?: string;
  year?: string;
}

export async function saveStamp(req: SaveStampRequest) {
  const res = await fetch("/api/stamps", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Save failed (${res.status})`);
  }
  return res.json();
}

export async function fetchCollections() {
  const res = await fetch("/api/collections");
  if (!res.ok) throw new Error("Failed to fetch collections");
  return res.json();
}

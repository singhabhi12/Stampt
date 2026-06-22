const MAX_PX = 1024;

function prepareImage(blobUrl) {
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

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = blobUrl;
  });
}

export async function blobUrlToBase64(blobUrl) {
  return prepareImage(blobUrl);
}

export async function generateStage1(photoDataUrl, inkFamily) {
  const res = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stage: 1, image: photoDataUrl, inkFamily }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Stage 1 failed (${res.status})`);
  }
  return (await res.json()).imageUrl;
}

export async function generateStage2(inkPlateDataUrl, themeId, labels) {
  const res = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stage: 2, image: inkPlateDataUrl, themeId, labels }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Stage 2 failed (${res.status})`);
  }
  return (await res.json()).imageUrl;
}

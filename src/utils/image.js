export function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("read_failed"));
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("image_load_failed"));
    img.src = src;
  });
}

export async function compressImageFile(file, { maxDimension = 1280, maxBytes = 1024 * 1024, quality = 0.82 } = {}) {
  if (!file || !file.type || !/^image\/(jpeg|png|webp|jpg)$/.test(file.type)) {
    throw new Error("unsupported_type");
  }
  const dataUrl = await readFileAsDataURL(file);
  const img = await loadImage(dataUrl);

  let { width, height } = img;
  const scale = Math.min(1, maxDimension / Math.max(width, height));
  width = Math.max(1, Math.round(width * scale));
  height = Math.max(1, Math.round(height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas_unavailable");
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  // Prefer JPEG for photos for size; use webp if supported and smaller
  const tryTypes = ["image/webp", "image/jpeg"];
  let best = null;

  for (const type of tryTypes) {
    let q = quality;
    for (let i = 0; i < 6; i++) {
      const out = canvas.toDataURL(type, q);
      const approxBytes = Math.floor((out.split(",")[1]?.length || 0) * 0.75);
      if (!best || approxBytes < best.bytes) best = { dataUrl: out, bytes: approxBytes, type, width, height };
      if (approxBytes <= maxBytes) return { dataUrl: out, bytes: approxBytes, type, width, height };
      q -= 0.12;
      if (q < 0.4) break;
    }
  }

  // If still too big, shrink dimensions further
  let current = best;
  let w = width;
  let h = height;
  for (let step = 0; step < 4; step++) {
    w = Math.round(w * 0.8);
    h = Math.round(h * 0.8);
    if (w < 400 || h < 400) break;
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const cx = c.getContext("2d");
    cx.fillStyle = "#FFFFFF";
    cx.fillRect(0, 0, w, h);
    cx.drawImage(img, 0, 0, w, h);
    for (const type of ["image/webp", "image/jpeg"]) {
      const out = c.toDataURL(type, 0.72);
      const approxBytes = Math.floor((out.split(",")[1]?.length || 0) * 0.75);
      current = { dataUrl: out, bytes: approxBytes, type, width: w, height: h };
      if (approxBytes <= maxBytes) return current;
    }
  }

  if (current && current.bytes <= maxBytes * 1.5) return current; // allow slight overage; caller enforces total
  throw new Error("too_large");
}

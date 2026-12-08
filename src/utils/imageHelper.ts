export interface PreparedImage {
  base64: string;
  mimeType: string;
  previewUrl: string;
  fileName: string;
}

const MAX_DIMENSION = 1400;

function readBlobAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Could not read image file."));
      }
    };
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.readAsDataURL(blob);
  });
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not decode image."));
    img.src = src;
  });
}

async function compressDataUrlToJpeg(dataUrl: string): Promise<{ base64: string; mimeType: string }> {
  const img = await loadImageElement(dataUrl);
  let { width, height } = img;

  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    if (width >= height) {
      height = Math.round((height * MAX_DIMENSION) / width);
      width = MAX_DIMENSION;
    } else {
      width = Math.round((width * MAX_DIMENSION) / height);
      height = MAX_DIMENSION;
    }
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Could not prepare image for upload.");
  }
  ctx.drawImage(img, 0, 0, width, height);

  const jpegDataUrl = canvas.toDataURL("image/jpeg", 0.86);
  const commaIdx = jpegDataUrl.indexOf(",");
  return {
    base64: commaIdx >= 0 ? jpegDataUrl.slice(commaIdx + 1) : jpegDataUrl,
    mimeType: "image/jpeg",
  };
}

export async function prepareFileForUpload(file: File): Promise<PreparedImage> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please choose a photo file (JPG, PNG, or WebP).");
  }
  if (file.size > 20 * 1024 * 1024) {
    throw new Error("That photo is larger than 20 MB. Please choose a smaller image.");
  }

  const rawDataUrl = await readBlobAsDataUrl(file);
  const { base64, mimeType } = await compressDataUrlToJpeg(rawDataUrl);

  return {
    base64,
    mimeType,
    previewUrl: rawDataUrl,
    fileName: file.name,
  };
}

export async function prepareSampleUrlForUpload(url: string, label: string): Promise<PreparedImage> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Could not load sample image.");
  }
  const blob = await response.blob();
  const rawDataUrl = await readBlobAsDataUrl(blob);
  const { base64, mimeType } = await compressDataUrlToJpeg(rawDataUrl);

  return {
    base64,
    mimeType,
    previewUrl: url,
    fileName: `${label}.jpg`,
  };
}

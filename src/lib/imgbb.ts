import { apiFetch } from "./api";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const base64 = result.split(",")[1] || result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.readAsDataURL(file);
  });
}

export async function uploadImageToImgBB(file: File): Promise<string> {
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error("Please select a valid JPG, PNG, WebP, or GIF image.");
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("Image size must be 5 MB or less.");
  }

  const clientKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

  // 1. Direct upload to ImgBB API if client key is provided
  if (clientKey && clientKey !== "your_imgbb_api_key") {
    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(clientKey)}`,
      {
        method: "POST",
        body: formData,
      }
    );

    const json = await res.json();
    if (!res.ok || !json?.success) {
      throw new Error(json?.error?.message || "ImgBB upload failed.");
    }

    return json.data.display_url || json.data.url;
  }

  // 2. Fallback to secure server-side ImgBB proxy endpoint
  const imageBase64 = await fileToBase64(file);
  const res = await apiFetch<{ success: boolean; url: string }>(
    "/api/users/upload-image",
    {
      method: "POST",
      body: JSON.stringify({
        imageBase64,
        name: file.name.replace(/\.[^.]+$/, ""),
      }),
    }
  );

  return res.url;
}

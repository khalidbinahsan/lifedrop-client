/** Uploads an image file to ImgBB and returns its public URL. */
export async function uploadImage(file: File): Promise<string> {
  const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (!key) throw new Error("Image upload is not configured");
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file");
  if (file.size > 4 * 1024 * 1024) throw new Error("Image must be smaller than 4 MB");

  const body = new FormData();
  body.append("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.data?.display_url) throw new Error("Image upload failed");
  return json.data.display_url as string;
}

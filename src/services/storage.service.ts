
import { supabase } from "../lib/supabase";

export const uploadImage = async (file: File, folder: string) => {
  const fileExt = file.name.split(".").pop();
  const fileName = `${Date.now()}.${fileExt}`;
  const filePath = `${folder}/${fileName}`;

  const { data, error } = await supabase.storage
    .from("portfolio-images")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) throw error;

  const { data: publicUrlData } = supabase.storage
    .from("portfolio-images")
    .getPublicUrl(data.path);

  return publicUrlData.publicUrl;
};

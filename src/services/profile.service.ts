
import { supabase } from "../lib/supabase";

export interface IProfile {
  id: string;
  full_name: string;
  job_title: string | null;
  bio: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  avatar_url: string | null;
  years_experience: string;

  // CV
  cv_url: string | null;

  // Contact Information
  contact_email: string | null;
  phone_number: string | null;
  whatsapp_number: string | null;

  // Social Media
  facebook_url: string | null;
  instagram_url: string | null;
}

export const getProfile = async () => {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .single();

  if (error) {
    throw error;
  }

  return data as IProfile;
};

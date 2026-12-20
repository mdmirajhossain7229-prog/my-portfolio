
import { supabase } from "../lib/supabase";

export interface IExperience {
  id: number;
  user_id: string;
  type: string;
  title: string;
  organization: string;
  period: string;
  description: string | null;
  icon: string | null;
  sort_order: number;
}

export const getExperiencesCount = async () => {
  const { count, error } = await supabase
    .from("experiences")
    .select("*", { count: "exact", head: true });

  if (error) {
    throw error;
  }

  return count ?? 0;
};

export const getExperiences = async () => {
  const { data, error } = await supabase
    .from("experiences")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    throw error;
  }

  return data as IExperience[];
};

export const addExperience = async (
  experience: Omit<IExperience, "id">
) => {
  const { data, error } = await supabase
    .from("experiences")
    .insert(experience)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateExperience = async (
  id: number,
  experience: Partial<IExperience>
) => {
  const { data, error } = await supabase
    .from("experiences")
    .update(experience)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteExperience = async (id: number) => {
  const { error } = await supabase
    .from("experiences")
    .delete()
    .eq("id", id);

  if (error) throw error;
};


import { supabase } from "../lib/supabase";

export interface IEducation {
  id: number;
  user_id: string;
  degree: string;
  institution: string;
  field_of_study: string | null;
  start_year: string | null;
  end_year: string | null;
  description: string | null;
  icon: string | null;
  sort_order: number;
}

export const getEducation = async () => {
  const { data, error } = await supabase
    .from("education")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) throw error;
  return data as IEducation[];
};

export const addEducation = async (
  education: Omit<IEducation, "id">
) => {
  const { data, error } = await supabase
    .from("education")
    .insert(education)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateEducation = async (
  id: number,
  education: Partial<IEducation>
) => {
  const { data, error } = await supabase
    .from("education")
    .update(education)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteEducation = async (id: number) => {
  const { error } = await supabase
    .from("education")
    .delete()
    .eq("id", id);

  if (error) throw error;
};

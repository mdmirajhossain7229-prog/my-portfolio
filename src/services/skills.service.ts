
import { supabase } from "../lib/supabase";

export interface ISkill {
  id: number;
  name: string;
  category: string;
  icon: string | null;
  proficiency: number;
  sort_order: number;
}

export const getSkillsCount = async () => {
  const { count, error } = await supabase
    .from("skills")
    .select("*", { count: "exact", head: true });

  if (error) {
    throw error;
  }

  return count ?? 0;
};

export const getSkills = async () => {
  const { data, error } = await supabase
    .from("skills")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    throw error;
  }

  return data as ISkill[];
};

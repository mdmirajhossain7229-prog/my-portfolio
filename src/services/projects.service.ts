
import { supabase } from "../lib/supabase";

export const getProjectsCount = async () => {
  const { count, error } = await supabase
    .from("projects")
    .select("*", { count: "exact", head: true })
    .neq("slug", "insaf-ecom");

  if (error) {
    throw error;
  }

  return count ?? 0;
};

export const getProjects = async () => {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .neq("slug", "insaf-ecom")
    .order("sort_order", { ascending: true });

  if (error) {
    throw error;
  }

  return data;
};

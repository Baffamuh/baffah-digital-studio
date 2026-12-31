import type { SupabaseClient } from "@supabase/supabase-js";

import { supabase } from "@/integrations/supabase/client";

/**
 * The signed-in browser client, loosely typed for screens that work across several tables.
 * Database access rules decide what each account may read or change.
 */
export const adminDb = () => supabase as unknown as SupabaseClient;

export type Row = Record<string, unknown> & { id: string };

export const asText = (value: unknown) => (typeof value === "string" ? value : "");

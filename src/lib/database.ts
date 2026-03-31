import { insforge } from "./insforge";
import type { SocketMessage } from "@insforge/sdk";

/* ──────────────── Types ──────────────── */

export type DbJob = {
  id: string;
  title: string;
  company: string;
  company_slug: string;
  salary: string;
  location: string;
  industry: string;
  tags: string[];
  funding: string;
  headcount: string;
  recruiter_name: string;
  recruiter_title: string;
  recruiter_online: boolean;
  posted: string;
  urgent: boolean;
  verified: boolean;
  created_at: string;
};

export type DbMessage = {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  created_at: string;
};

export type DbApplication = {
  id: string;
  job_id: string;
  user_id: string;
  status: "applied" | "screening" | "interview" | "hired" | "rejected";
  created_at: string;
};

/* ──────────────── Jobs ──────────────── */

export async function getJobs(filters?: {
  search?: string;
  industry?: string;
  funding?: string;
  limit?: number;
}) {
  let query = insforge.database.from("jobs").select("*").order("created_at", { ascending: false });

  if (filters?.search) {
    query = query.or(`title.ilike.%${filters.search}%,company.ilike.%${filters.search}%`);
  }
  if (filters?.industry && filters.industry !== "Any") {
    query = query.eq("industry", filters.industry);
  }
  if (filters?.funding && filters.funding !== "Any") {
    query = query.eq("funding", filters.funding);
  }
  if (filters?.limit) {
    query = query.limit(filters.limit);
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as DbJob[];
}

export async function getJobById(id: string) {
  const { data, error } = await insforge.database
    .from("jobs")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data as DbJob;
}

/* ──────────────── Companies ──────────────── */

export async function getCompanies() {
  const { data, error } = await insforge.database
    .from("companies")
    .select("*")
    .order("name");
  if (error) throw error;
  return data ?? [];
}

/* ──────────────── Applications ──────────────── */

export async function createApplication(jobId: string) {
  const { data: userData } = await insforge.auth.getCurrentUser();
  if (!userData?.user) throw new Error("Not authenticated");

  const { data, error } = await insforge.database
    .from("applications")
    .insert({ job_id: jobId, user_id: userData.user.id, status: "applied" })
    .select()
    .single();

  if (error) throw error;
  return data as DbApplication;
}

export async function getUserApplications() {
  const { data: userData } = await insforge.auth.getCurrentUser();
  if (!userData?.user) return [];

  const { data, error } = await insforge.database
    .from("applications")
    .select("*, jobs(*)")
    .eq("user_id", userData.user.id)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

/* ──────────────── Messages ──────────────── */

export async function getMessages(conversationId: string) {
  const { data, error } = await insforge.database
    .from("messages")
    .select("*")
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: true });

  if (error) throw error;
  return (data ?? []) as DbMessage[];
}

export async function sendMessage(conversationId: string, content: string) {
  const { data: userData } = await insforge.auth.getCurrentUser();
  if (!userData?.user) throw new Error("Not authenticated");

  const { data, error } = await insforge.database
    .from("messages")
    .insert({ conversation_id: conversationId, sender_id: userData.user.id, content })
    .select()
    .single();

  if (error) throw error;
  return data as DbMessage;
}

/**
 * Subscribe to realtime messages in a conversation
 */
export async function subscribeToMessages(
  conversationId: string,
  onMessage: (msg: DbMessage) => void
) {
  await insforge.realtime.connect();
  await insforge.realtime.subscribe(`messages:${conversationId}`);
  insforge.realtime.on("new_message", (payload: SocketMessage) => {
    onMessage(payload.data as unknown as DbMessage);
  });
  return () => {
    insforge.realtime.unsubscribe(`messages:${conversationId}`);
  };
}

/* ──────────────── Conversations ──────────────── */

export async function getConversations() {
  const { data: userData } = await insforge.auth.getCurrentUser();
  if (!userData?.user) return [];

  const { data, error } = await insforge.database
    .from("conversations")
    .select("*, messages(content, created_at)")
    .or(`participant_a.eq.${userData.user.id},participant_b.eq.${userData.user.id}`)
    .order("updated_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

/* ──────────────── User Profile ──────────────── */

export async function getUserProfile(userId: string) {
  const { data, error } = await insforge.database
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) throw error;
  return data;
}

export async function updateUserProfile(updates: Record<string, unknown>) {
  const { data: userData } = await insforge.auth.getCurrentUser();
  if (!userData?.user) throw new Error("Not authenticated");

  const { data, error } = await insforge.database
    .from("profiles")
    .upsert({ id: userData.user.id, ...updates })
    .select()
    .single();

  if (error) throw error;
  return data;
}

"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import type { AppUser } from "@/lib/types";

/** The logged-in user's profile from the API (fresh role and status). */
export function useMe() {
  const { data: session, isPending: sessionPending } = useSession();
  const query = useQuery({
    queryKey: ["me", session?.user.email],
    enabled: !!session?.user,
    queryFn: async () => (await api.get<AppUser>("/users/me")).data,
  });
  return {
    session,
    me: query.data,
    isLoading: sessionPending || (!!session?.user && query.isPending),
    refetch: query.refetch,
  };
}

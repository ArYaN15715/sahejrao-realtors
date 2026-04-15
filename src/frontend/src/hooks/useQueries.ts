import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Lead, SubmitLeadResult } from "../backend";

export function useBackendActor() {
  return useActor(createActor);
}

export function useGetLeads() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Lead[]>({
    queryKey: ["leads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLeads();
    },
    enabled: !!actor && !isFetching,
  });
}

export interface SubmitLeadInput {
  name: string;
  phone: string;
  requirement: string;
}

export function useSubmitLead() {
  const { actor } = useBackendActor();
  return useMutation<SubmitLeadResult, Error, SubmitLeadInput>({
    mutationFn: async (data: SubmitLeadInput) => {
      if (!actor)
        throw new Error("Service unavailable. Please try again shortly.");
      return actor.submitLead(data.name, data.phone, data.requirement);
    },
  });
}

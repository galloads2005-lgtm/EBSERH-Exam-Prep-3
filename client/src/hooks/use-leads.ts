import { useMutation } from "@tanstack/react-query";
import { api, type LeadInput, type LeadResponse } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCreateLead() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: LeadInput) => {
      const res = await fetch(api.leads.create.path, {
        method: api.leads.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.leads.create.responses[400].parse(await res.json());
          throw new Error(error.message || "Verifique os dados preenchidos.");
        }
        throw new Error("Ocorreu um erro ao processar seu cadastro.");
      }
      
      return api.leads.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Inscrição confirmada!",
        description: "Enviamos as instruções de acesso para o seu e-mail.",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Ops, algo deu errado.",
        description: error.message,
        variant: "destructive",
      });
    }
  });
}

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertLeadSchema } from "@shared/schema";
import { useCreateLead } from "@/hooks/use-leads";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LeadCaptureDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type FormData = z.infer<typeof insertLeadSchema>;

export function LeadCaptureDialog({ open, onOpenChange }: LeadCaptureDialogProps) {
  const [isSuccess, setIsSuccess] = useState(false);
  const createLead = useCreateLead();

  const form = useForm<FormData>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  });

  const onSubmit = (data: FormData) => {
    createLead.mutate(data, {
      onSuccess: () => {
        setIsSuccess(true);
        setTimeout(() => {
          onOpenChange(false);
          setIsSuccess(false);
          form.reset();
        }, 3000);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={(val) => {
      if (!val) {
        setIsSuccess(false);
        form.reset();
      }
      onOpenChange(val);
    }}>
      <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden bg-white border-0 shadow-2xl rounded-2xl">
        <div className="h-2 bg-gradient-to-r from-primary via-blue-500 to-accent" />
        
        <div className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center justify-center py-8 text-center"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <DialogTitle className="text-2xl font-bold text-gray-900 mb-2">
                  Material Liberado!
                </DialogTitle>
                <DialogDescription className="text-base text-gray-600">
                  Seus dados foram confirmados. Verifique seu e-mail para acessar as 300 questões simuladas.
                </DialogDescription>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <DialogHeader className="mb-6">
                  <DialogTitle className="text-2xl font-extrabold text-gray-900 text-center sm:text-left">
                    Dê o primeiro passo rumo à aprovação
                  </DialogTitle>
                  <DialogDescription className="text-base text-gray-600 text-center sm:text-left">
                    Preencha seus dados para acessar as 300 questões focadas no padrão EBSERH.
                  </DialogDescription>
                </DialogHeader>

                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-semibold text-gray-700">Nome Completo</Label>
                    <Input
                      id="name"
                      placeholder="Ex: Ana Silva"
                      {...form.register("name")}
                      className="h-12 bg-gray-50 border-gray-200 focus:bg-white focus:border-primary focus:ring-primary/20 transition-colors"
                    />
                    {form.formState.errors.name && (
                      <p className="text-sm text-red-500 font-medium">{form.formState.errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-semibold text-gray-700">E-mail Profissional</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="ana@email.com"
                      {...form.register("email")}
                      className="h-12 bg-gray-50 border-gray-200 focus:bg-white focus:border-primary focus:ring-primary/20 transition-colors"
                    />
                    {form.formState.errors.email && (
                      <p className="text-sm text-red-500 font-medium">{form.formState.errors.email.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-semibold text-gray-700">WhatsApp</Label>
                    <Input
                      id="phone"
                      placeholder="(11) 99999-9999"
                      {...form.register("phone")}
                      className="h-12 bg-gray-50 border-gray-200 focus:bg-white focus:border-primary focus:ring-primary/20 transition-colors"
                    />
                    {form.formState.errors.phone && (
                      <p className="text-sm text-red-500 font-medium">{form.formState.errors.phone.message}</p>
                    )}
                  </div>

                  <Button 
                    type="submit" 
                    disabled={createLead.isPending}
                    className="w-full h-14 mt-4 text-lg font-bold bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg shadow-green-600/25 hover:shadow-xl hover:shadow-green-600/30 transition-all rounded-xl hover:-translate-y-0.5"
                  >
                    {createLead.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Processando...
                      </>
                    ) : (
                      "QUERO MEU ACESSO AGORA"
                    )}
                  </Button>
                  
                  <p className="text-xs text-center text-gray-500 mt-4 flex items-center justify-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Seus dados estão 100% seguros.
                  </p>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}

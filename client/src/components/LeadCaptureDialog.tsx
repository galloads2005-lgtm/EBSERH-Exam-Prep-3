import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface LeadCaptureDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LeadCaptureDialog({ open, onOpenChange }: LeadCaptureDialogProps) {
  const handleRedirect = () => {
    window.location.href = "https://pay.lowify.com.br/checkout?product_id=SFu2iO";
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden bg-white border-0 shadow-2xl rounded-2xl">
        <div className="h-2 bg-gradient-to-r from-primary via-blue-500 to-accent" />
        
        <div className="p-6 sm:p-8">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-2xl font-extrabold text-gray-900 text-center sm:text-left">
              Dê o primeiro passo rumo à aprovação
            </DialogTitle>
            <DialogDescription className="text-base text-gray-600 text-center sm:text-left">
              Preencha seus dados para acessar as 300 questões focadas no padrão EBSERH.
            </DialogDescription>
          </DialogHeader>

          <Button 
            onClick={handleRedirect}
            className="w-full h-14 mt-4 text-lg font-bold bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg shadow-green-600/25 hover:shadow-xl hover:shadow-green-600/30 transition-all rounded-xl hover:-translate-y-0.5"
          >
            QUERO MEU ACESSO AGORA
          </Button>
          
          <p className="text-xs text-center text-gray-500 mt-4 flex items-center justify-center gap-1.5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Seus dados estão 100% seguros.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

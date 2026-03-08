import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { LeadCaptureDialog } from "@/components/LeadCaptureDialog";
import { Button } from "@/components/ui/button";
import doctorImage from "@assets/Captura_de_tela_2026-03-08_032058_1772950889639.png";
import { 
  CheckCircle2, 
  Target, 
  BookOpen, 
  Stethoscope, 
  Syringe,
  ShieldCheck,
  TrendingUp,
  BrainCircuit,
  Medal
} from "lucide-react";

export default function Home() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const offerSectionRef = useRef<HTMLElement>(null);

  const scrollToOffer = () => {
    offerSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="min-h-screen bg-white selection:bg-primary/20">
      <LeadCaptureDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-28 lg:pt-32 lg:pb-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white -z-10" />
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="text-center lg:text-left order-2 lg:order-1"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/80 text-primary font-semibold text-sm mb-6 shadow-sm border border-blue-200">
                <Target className="w-4 h-4" />
                <span>Edital 2026 Confirmado</span>
              </motion.div>
              
              <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6 text-balance">
                O caminho mais curto para sua aprovação na <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">EBSERH</span>
              </motion.h1>
              
              <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-slate-600 mb-10 text-balance max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Prepare-se com o material mais focado e assertivo do mercado. Domine o padrão de prova da EBSERH com nosso simulado exclusivo e garanta sua vaga.
              </motion.p>
              
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  onClick={scrollToOffer}
                  className="h-16 px-8 text-lg font-bold bg-[#16A34A] hover:bg-[#15803D] text-white rounded-xl shadow-xl shadow-green-600/25 hover:shadow-2xl hover:shadow-green-600/30 transition-all hover:-translate-y-1"
                >
                  QUERO PASSAR NA EBSERH
                </Button>
              </motion.div>
              
              <motion.div variants={fadeInUp} className="mt-6 flex items-center justify-center lg:justify-start gap-2 text-sm text-slate-500 font-medium">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>Acesso Imediato</span>
                <span className="mx-2">•</span>
                <ShieldCheck className="w-5 h-5 text-blue-500" />
                <span>Compra 100% Segura</span>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative order-1 lg:order-2"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl transform rotate-3 scale-105" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-white">
                {/* landing page hero confident nursing professional */}
                <img 
                  src={doctorImage} 
                  alt="Enfermeira estudando" 
                  className="w-full h-auto object-cover aspect-auto md:aspect-[4/3]"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-8">
                  <div className="flex items-center gap-4 text-white">
                    <div className="p-3 bg-white/20 backdrop-blur-md rounded-xl">
                      <TrendingUp className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="font-bold text-xl">Método Comprovado</p>
                      <p className="text-white/80 text-sm">Focado 100% no edital</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* O QUE VOCÊ VAI RECEBER */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Por que este material é diferente?</h2>
            <p className="text-lg text-slate-600">Material cirúrgico, sem enrolação. Tudo o que você precisa para dominar as questões da banca organizadora.</p>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { icon: BookOpen, title: "300 Questões Simulado EBSERH", desc: "Questões rigorosamente selecionadas, no nível de dificuldade real da prova da EBSERH." },
              { icon: BrainCircuit, title: "Gabarito Comentado", desc: "Entenda o 'porquê' de cada alternativa. Aprenda a pensar como a banca organizadora." },
              { icon: Target, title: "Foco nos Assuntos Críticos", desc: "Mapeamento das disciplinas e temas que historicamente mais reprovam candidatos." }
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp} className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover-elevate group">
                <div className="w-14 h-14 bg-blue-100 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PARA QUEM É */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Para quem é este material?</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">Desenvolvido exclusivamente para profissionais de enfermagem que buscam estabilidade e excelentes salários na rede EBSERH.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-3xl p-10 hover:border-primary/50 transition-colors"
            >
              <Stethoscope className="w-12 h-12 text-blue-400 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Enfermeiro</h3>
              <ul className="space-y-3">
                {['Questões de alta complexidade', 'Gestão e Legislação do SUS', 'Assistência Sistematizada'].map((txt, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>{txt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-3xl p-10 hover:border-accent/50 transition-colors"
            >
              <Syringe className="w-12 h-12 text-green-400 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Técnico de Enfermagem</h3>
              <ul className="space-y-3">
                {['Procedimentos técnicos específicos', 'Biossegurança e controle', 'Questões práticas do dia a dia'].map((txt, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span>{txt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* POR QUE ISSO AJUDA (Methodology) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            >
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 text-balance">
                Por que este simulado é a chave para sua aprovação?
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-slate-600 mb-8 leading-relaxed">
                Ler teoria não é suficiente. A aprovação exige treino prático com as "pegadinhas" exatas que a banca utiliza para eliminar candidatos despreparados.
              </motion.p>
              
              <div className="space-y-6">
                {[
                  { title: "Mapeamento Psicológico da Banca", desc: "As 300 questões reproduzem o estilo exato de cobrança da instituição organizadora." },
                  { title: "Treino de Resistência", desc: "Prepare seu cérebro para a maratona da prova real, reduzindo a ansiedade e nervosismo." },
                  { title: "Identificação de Lacunas", desc: "Descubra exatamente onde você está errando ANTES do dia da prova." }
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeInUp} className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                      <Medal className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary rounded-3xl transform -rotate-3 scale-105 opacity-10" />
              {/* landing page methodology studying practice exam */}
              <img 
                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1000" 
                alt="Prática de prova" 
                className="relative rounded-3xl shadow-xl w-full h-auto object-cover aspect-square"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* OFERTA EXCLUSIVA - PRICING SECTION */}
      <section ref={offerSectionRef} className="py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Badge de Oferta */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
              <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-yellow-400 text-slate-900 font-black text-sm shadow-lg">
                <span>👑</span>
                <span>OFERTA EXCLUSIVA</span>
              </div>
            </div>

            {/* Card Principal */}
            <div className="border-4 border-yellow-400 rounded-3xl p-10 md:p-14 bg-white shadow-2xl">
              
              {/* Preço */}
              <div className="text-center mb-12">
                <p className="text-slate-500 text-sm font-semibold mb-2">INVESTIMENTO</p>
                <div className="flex items-center justify-center gap-4 flex-wrap">
                  <span className="text-2xl text-slate-400 line-through font-semibold">De R$ 178,00</span>
                  <div className="text-center">
                    <p className="text-slate-600 text-sm font-medium">Por apenas</p>
                    <p className="text-5xl md:text-6xl font-black text-green-600">R$ 14,90</p>
                    <p className="text-slate-600 text-sm mt-1">Economia de 92%</p>
                  </div>
                </div>
              </div>

              {/* O que você vai receber */}
              <div className="mb-12 space-y-4">
                <h3 className="text-2xl font-black text-slate-900 text-center mb-8">O que você vai receber:</h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    "✓ 300 Questões Simulado EBSERH",
                    "✓ Gabarito Completo Comentado",
                    "✓ Foco nos Temas Críticos",
                    "✓ Nível de Dificuldade Real"
                  ].map((item, i) => (
                    <motion.div key={i} variants={fadeInUp} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                      <span className="text-green-600 font-black text-lg shrink-0">✓</span>
                      <span className="text-slate-700 font-medium">{item.replace('✓ ', '')}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Bônus */}
              <div className="mb-12 bg-amber-50 border-2 border-yellow-300 rounded-2xl p-8">
                <h4 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
                  <span>🎁</span>
                  <span>BÔNUS EXCLUSIVOS (Valor: R$ 163,10)</span>
                </h4>
                
                <div className="space-y-4">
                  {[
                    { emoji: "📋", title: "Checklist de Estudo para a EBSERH", desc: "Organize seus estudos semana por semana" },
                    { emoji: "📝", title: "Mini Simulado Extra com 50 Questões", desc: "Questões adicionais para praticar ainda mais" },
                    { emoji: "🏥", title: "Resumo Rápido do SUS", desc: "Conceitos essenciais em uma página" },
                    { emoji: "⏰", title: "Cronograma de Estudo para a Semana da Prova", desc: "Como revisar efetivamente nos últimos dias" }
                  ].map((bonus, i) => (
                    <motion.div key={i} variants={fadeInUp} className="flex gap-4 pb-4 border-b border-yellow-200 last:border-b-0">
                      <div className="text-2xl shrink-0">{bonus.emoji}</div>
                      <div>
                        <p className="font-bold text-slate-900">{bonus.title}</p>
                        <p className="text-sm text-slate-600 mt-0.5">{bonus.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <motion.div variants={fadeInUp} className="flex flex-col gap-4">
                <Button 
                  onClick={() => setIsDialogOpen(true)}
                  className="w-full h-16 text-lg font-black bg-[#16A34A] hover:bg-[#15803D] text-white rounded-xl shadow-xl shadow-green-600/30 hover:shadow-2xl hover:shadow-green-600/40 transition-all hover:-translate-y-1"
                >
                  GARANTIR MEU ACESSO AGORA
                </Button>
                <p className="text-center text-sm text-slate-500 font-medium">
                  ✓ Acesso Imediato | ✓ Suporte por 7 Dias | ✓ Garantia de Satisfação
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* GUARANTEE */}
      <section className="py-20 bg-blue-50 border-y border-blue-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <ShieldCheck className="w-20 h-20 text-primary mb-6" />
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Garantia Incondicional de 7 Dias</h2>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl text-balance">
              Temos tanta confiança na qualidade do nosso material que oferecemos uma garantia absoluta. Baixe as questões, analise o conteúdo. Se achar que não vai te ajudar a passar na EBSERH, devolvemos 100% do seu investimento. Risco zero para você.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Sua vaga na EBSERH está te esperando.
          </h2>
          <p className="text-xl text-slate-600 mb-10">
            Não deixe para amanhã a preparação que garante o seu futuro profissional.
          </p>
          <Button 
            onClick={() => setIsDialogOpen(true)}
            className="h-16 px-10 text-xl font-bold bg-[#16A34A] hover:bg-[#15803D] text-white rounded-full shadow-2xl shadow-green-600/30 hover:shadow-green-600/40 transition-all hover:scale-105"
          >
            ACESSAR O SIMULADO AGORA
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 py-12 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-slate-400 font-medium mb-2">
            EBSERH Aprovação 2026 &copy; {new Date().getFullYear()} - Todos os direitos reservados.
          </p>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto">
            Este site não é afiliado ou endossado pela EBSERH. Somos uma empresa independente focada em material educacional para concursos públicos.
          </p>
        </div>
      </footer>
    </div>
  );
}

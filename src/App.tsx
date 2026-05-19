/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { 
  Star, MessageCircle, ArrowRight, CheckCircle2, 
  MapPin, Award, Target, Activity, Heart, Shield, 
  Sparkles, Check, ChevronRight, ChevronLeft, Info,
  X, ZoomIn
} from 'lucide-react';

const WHATSAPP_LINK = "https://contate.me/ios/lucianepersonal";
const INSTAGRAM_LINK = "https://www.instagram.com/luleonelpersonal/";

// Helper for scroll animations
interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}
const FadeIn: React.FC<FadeInProps> = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [showSticky, setShowSticky] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setShowSticky(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollResults = (dir: 'left' | 'right') => {
    if (resultsRef.current) {
      const scrollAmount = window.innerWidth > 768 ? 400 : 300;
      resultsRef.current.scrollBy({ left: dir === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollTestimonials = (dir: 'left' | 'right') => {
    if (testimonialsRef.current) {
      const scrollAmount = window.innerWidth > 768 ? 450 : 320;
      testimonialsRef.current.scrollBy({ left: dir === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-bg-main overflow-x-hidden font-sans text-text-main selection:bg-brand-premium/30">
      {/* Scroll Progress Indicator */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-brand-premium/50 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Floating WhatsApp Button */}
      <motion.a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: showSticky ? 1 : 0 }}
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-brand-action text-[#09090F] rounded-full animate-pulse-glow transition-all hover:scale-110 active:scale-95 lg:hidden"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </motion.a>

      {/* SEC 1: HERO */}
      <section className="relative min-h-[90vh] flex items-center pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-brand-premium/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-[20%] left-[-10%] w-[50vw] h-[50vw] bg-brand-trust/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl flex flex-col items-center"
          >
            <div className="mb-8 flex flex-col items-center gap-5">
              <div className="w-32 h-32 sm:w-[140px] sm:h-[140px] rounded-3xl overflow-hidden border border-border-premium shadow-[0_10px_30px_rgba(212,165,116,0.15)] bg-card p-1">
                <img 
                  src="https://i.imgur.com/MEUFjFl.jpeg" 
                  alt="Luciane Leonel" 
                  className="w-full h-full rounded-2xl object-cover object-[center_35%]" 
                />
              </div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2, type: "spring", bounce: 0.6 }}
                className="relative group cursor-default"
              >
                <motion.div 
                  className="absolute inset-0 bg-brand-premium/30 blur-xl rounded-full"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative inline-flex items-center gap-2 px-6 py-3 rounded-full border border-brand-premium/80 bg-bg-main/80 text-brand-premium text-sm font-bold backdrop-blur-md shadow-[0_0_25px_rgba(245,183,0,0.5)] tracking-wide"
                >
                  <motion.div animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                    <Star className="w-4 h-4 fill-brand-premium" />
                  </motion.div>
                  <span>ESPECIALISTA EM EMAGRECIMENTO FEMININO E MASCULINO</span>
                  <motion.div animate={{ rotate: [0, -20, 20, 0], scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}>
                    <Star className="w-4 h-4 fill-brand-premium" />
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.1] mb-6">
              Perca Peso, Defina Seu Corpo e <span className="text-gradient font-bold italic">Recupere Sua Autoestima</span> Sem Dietas Extremas
            </h1>
            
            <p className="text-lg md:text-xl text-text-secondary mb-10 leading-relaxed max-w-2xl">
              <strong className="text-text-main font-semibold">Acabe com o efeito sanfona. 💪❤️</strong><br/>
              Tenha um acompanhamento focado na sua rotina e na sua realidade. Resultados percebidos nos primeiros <strong className="text-brand-premium font-bold">30 dias</strong> de treino inteligente e humanizado.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10 w-full sm:w-auto justify-center">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-brand-action text-brand-action font-bold rounded-full overflow-hidden transition-all duration-500 hover:shadow-[0_0_25px_rgba(37,211,102,0.5)] w-full sm:w-auto"
              >
                <span className="relative z-10 flex items-center gap-2 transition-colors duration-500 group-hover:text-[#09090F]">
                  <MessageCircle className="w-5 h-5" />
                  QUERO MINHA AVALIAÇÃO GRATUITA
                </span>
                <div className="absolute inset-0 bg-brand-action -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              </a>
              
              <a 
                href="#resultados"
                className="relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-card/80 backdrop-blur-md border border-brand-premium/30 text-text-main font-bold rounded-lg hover:bg-card hover:border-brand-premium hover:shadow-[0_0_20px_rgba(245,183,0,0.3)] hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-premium/10 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-700 ease-in-out" />
                <Star className="w-4 h-4 fill-brand-premium text-brand-premium transition-transform duration-300 group-hover:rotate-180" />
                <span>VER RESULTADOS REAIS</span>
              </a>
            </div>
            
            <div className="text-xs text-text-muted flex flex-wrap items-center justify-center gap-2 pb-6">
              <span>Atendimento rápido</span> <span className="hidden sm:inline">•</span> <span>Sem pressão</span> <span className="hidden sm:inline">•</span> <span>Conversa pelo WhatsApp</span>
            </div>

            {/* Mini Social Proof */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-border-premium/30 w-full max-w-3xl mt-2 mx-auto justify-center">
              <div className="flex flex-col items-center justify-center text-center">
                <div className="text-2xl md:text-3xl font-serif text-brand-premium mb-1 font-bold">+500</div>
                <div className="text-xs text-text-secondary uppercase tracking-wider">Mulheres<br/>acompanhadas</div>
              </div>
              <div className="flex flex-col items-center justify-center text-center">
                <div className="text-2xl md:text-3xl font-serif text-brand-premium mb-1 font-bold">8 Anos</div>
                <div className="text-xs text-text-secondary uppercase tracking-wider">De pura<br/>experiência</div>
              </div>
              <div className="flex flex-col items-center justify-center text-center">
                <div className="text-2xl md:text-3xl font-serif text-brand-premium mb-1 font-bold">98%</div>
                <div className="text-xs text-text-secondary uppercase tracking-wider">Taxa de<br/>satisfação</div>
              </div>
              <div className="flex flex-col items-center justify-center text-center">
                <div className="text-2xl md:text-3xl font-serif text-brand-premium mb-1 font-bold">30 Dias</div>
                <div className="text-xs text-text-secondary uppercase tracking-wider">Resultados<br/>percebidos*</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SEC 2: TRUST BAR */}
      <section className="py-8 bg-bg-sec border-y border-border-premium/10">
        <div className="container mx-auto px-6 overflow-hidden">
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-8 md:gap-4 opacity-80">
            <div className="flex items-center gap-2 text-sm text-text-secondary">
               <div className="flex">
                 {[...Array(5)].map((_,i) => <Star key={i} className="w-4 h-4 fill-brand-premium text-brand-premium" />)}
               </div>
               <span>4.9/5 avaliação</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <Sparkles className="w-4 h-4 text-brand-premium" />
              <span>+500 transformações</span>
            </div>
             <div className="flex items-center gap-2 text-sm text-text-secondary">
              <Target className="w-4 h-4 text-brand-premium" />
              <span>Método personalizado</span>
            </div>
             <div className="flex items-center gap-2 text-sm text-text-secondary">
              <MapPin className="w-4 h-4 text-brand-premium" />
              <span>Franca-SP, atendimento online e presencial</span>
            </div>
          </div>
        </div>
      </section>

      {/* SEC 3: BEFORE & AFTER (Results) */}
      <section id="resultados" className="py-24 relative">
        <div className="container mx-auto px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-serif mb-4">Resultados reais de mulheres reais</h2>
            <p className="text-text-secondary text-lg">Transformações conquistadas com acompanhamento, estratégia e constância.</p>
          </FadeIn>

            <div className="relative max-w-[1400px] mx-auto px-4 sm:px-12">
              {/* Arrows */}
              <button 
                onClick={() => scrollResults('left')}
                className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-brand-premium text-bg-main shadow-[0_0_20px_rgba(245,183,0,0.4)] hover:scale-110 active:scale-95 transition-all"
                aria-label="Anterior"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button 
                onClick={() => scrollResults('right')}
                className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-brand-premium text-bg-main shadow-[0_0_20px_rgba(245,183,0,0.4)] hover:scale-110 active:scale-95 transition-all"
                aria-label="Próximo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Carousel */}
              <div 
                ref={resultsRef}
                className="flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-10 pt-4 px-2"
              >
                {[
                  { img: "https://i.imgur.com/qQLRt9i.png", text: "Perdi 8kg e voltei a me sentir bonito.", label: "Robson T." },
                  { img: "https://i.imgur.com/fjVtwRZ.jpeg", text: "Hoje uso roupas que evitava.", label: "Fernanda T." },
                  { img: "https://i.imgur.com/gI5EMtj.jpeg", text: "Voltei a gostar do espelho.", label: "Juliana R." },
                  { img: "https://i.imgur.com/yD9Q6AF.jpeg", text: "Minha autoestima mudou completamente.", label: "Amanda S." },
                  { img: "https://i.imgur.com/DFpsZP2.jpeg", text: "Emagrecimento com liberdade.", label: "Bruna K." },
                  { img: "https://i.imgur.com/bxlVIt5.jpeg", text: "Resultados que sempre sonhei.", label: "Carla P." },
                  { img: "https://i.imgur.com/p3wgtxS.jpeg", text: "Treino que respeita minha rotina.", label: "Larissa F." },
                  { img: "https://i.imgur.com/s1zkCYP.jpeg", text: "Autoestima recuperada.", label: "Silvia M." }
                ].map((item, i) => (
                  <div key={i} className="snap-center shrink-0 w-[85vw] sm:w-[320px] lg:w-[380px]">
                    <div className="glass-card rounded-2xl overflow-hidden group transition-all duration-300 hover:border-brand-premium/50 h-full flex flex-col border border-border-premium/20">
                      <div 
                        className="aspect-square sm:aspect-[4/5] bg-bg-sec relative overflow-hidden group/img cursor-pointer"
                        onClick={() => setSelectedImage(item.img)}
                      >
                        <img 
                          src={item.img}
                          alt="Resultado de aluna"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm z-10">
                          <ZoomIn className="w-10 h-10 text-white" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-bg-main via-bg-main/20 to-transparent opacity-80 z-0 pointer-events-none" />
                      </div>
                      <div className="p-6 flex-1 bg-bg-main flex flex-col justify-between -mt-4 relative z-10 rounded-t-2xl">
                        <div>
                          <div className="flex mb-4">
                            {[...Array(5)].map((_,i) => <Star key={i} className="w-4 h-4 fill-brand-premium text-brand-premium" />)}
                          </div>
                          <p className="text-base font-medium italic text-text-main leading-relaxed mb-4">"{item.text}"</p>
                        </div>
                        <span className="text-sm text-brand-premium font-bold uppercase tracking-wide flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" />
                          {item.label}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          <FadeIn delay={0.4} className="mt-12 flex justify-center px-4">
            <div className="inline-flex items-start sm:items-center gap-3 px-6 py-4 rounded-xl bg-card border border-brand-premium/30 text-text-main text-sm text-left sm:text-center shadow-[0_4px_20px_rgba(245,183,0,0.15)] max-w-2xl">
              <Info className="w-5 h-5 text-brand-premium flex-shrink-0 mt-0.5 sm:mt-0" />
              <span className="leading-relaxed">
                <strong className="text-brand-premium">Importante:</strong> Resultados podem variar de acordo com a constância, adesão ao programa e o metabolismo individual.
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SEC 4: OFFER */}
      <section className="py-24 bg-bg-sec">
        <div className="container mx-auto px-6 lg:px-8">
           <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-serif mb-4">O Que Você Vai Receber ao Dar o Primeiro Passo</h2>
            <p className="text-brand-premium text-sm tracking-widest uppercase font-medium">Tudo pensado para sua rotina, corpo e objetivo.</p>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Activity, title: "Treino Personalizado", desc: "Planilhas de treino focadas no seu biotipo e objetivo, prescritas sob medida, mês a mês." },
              { icon: Target, title: "Avaliação Profunda", desc: "Uma análise detalhada da sua rotina, limitações e histórico antes mesmo de começar." },
              { icon: MessageCircle, title: "Suporte VIP", desc: "Sem demora. Tiramos suas dúvidas rápido pelo WhatsApp para você nunca perder o foco." },
              { icon: Shield, title: "Monitoramento de Perto", desc: "Acompanhamento real da sua evolução com ajustes de rota estratégicos se necessário." },
              { icon: Heart, title: "Plano 100% Adaptável", desc: "Treina em casa ou na academia? Seu plano se molda à sua realidade, e não o contrário." },
              { icon: CheckCircle2, title: "Apoio Contínuo", desc: "Você nunca estará sozinha. Estarei caminhando ao seu lado durante toda a jornada." }
            ].map((offer, i) => (
              <div key={i} className="group glass-card relative overflow-hidden p-8 rounded-xl h-full border border-border-premium/20 transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_15px_40px_-10px_rgba(245,183,0,0.3)] hover:border-brand-premium/50 cursor-default">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-premium/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-full bg-bg-sec/80 border border-border-premium/50 flex items-center justify-center mb-6 shadow-inner group-hover:bg-brand-premium/20 group-hover:border-brand-premium/40 transition-colors duration-500">
                    <offer.icon className="w-7 h-7 text-brand-premium transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-text-main group-hover:text-brand-premium transition-colors duration-300">{offer.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed transition-colors duration-300">{offer.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 5: DIFFERENTIALS */}
      <section className="py-24 relative">
         <div className="container mx-auto px-6 lg:px-8">
            <FadeIn className="max-w-2xl mb-16">
              <h2 className="text-3xl md:text-4xl font-serif leading-tight">O Segredo do Meu Método:<br/><span className="text-gradient">Por Que Sou a Escolha Certa?</span></h2>
            </FadeIn>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-12">
              {[
                "Sem dietas restritivas extremas",
                "Fim do terrorismo alimentar",
                "Método totalmente humanizado",
                "Suporte motivacional diário",
                "Resultados visíveis rápidos",
                "Definição corporal sustentável"
              ].map((diff, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-premium/10 flex items-center justify-center border border-border-premium shadow-[0_0_15px_rgba(245,183,0,0.1)]">
                    <Check className="w-5 h-5 text-brand-premium" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-text-main leading-tight mt-2">{diff}</h4>
                  </div>
                </div>
              ))}
            </div>
         </div>
      </section>

      {/* SEC 6: ABOUT */}
      <section className="py-24 bg-bg-sec overflow-hidden">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
               initial={{ opacity: 0, scale: 0.8, x: -50 }}
               whileInView={{ opacity: 1, scale: 1, x: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 1, ease: "easeOut" }}
               className="relative w-full max-w-md mx-auto lg:mx-0 group"
            >
               <div className="absolute inset-0 bg-brand-trust/10 rounded-2xl blur-2xl transform -rotate-6 transition-transform duration-700 group-hover:rotate-0" />
               <div className="relative rounded-2xl overflow-hidden glass-card aspect-[3/4] lg:aspect-[4/5] border border-border-premium/30">
                 <motion.img 
                   initial={{ scale: 1.2, filter: "blur(10px)" }}
                   whileInView={{ scale: 1, filter: "blur(0px)" }}
                   viewport={{ once: true, margin: "-100px" }}
                   transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                   src="https://i.imgur.com/oDwk3l1.jpeg" 
                   alt="Luciane Leonel" 
                   className="w-full h-full object-cover object-[center_top] grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                   loading="lazy"
                 />
               </div>
            </motion.div>

            <FadeIn delay={0.2}>
              <h2 className="text-3xl lg:text-5xl font-serif leading-tight mb-8">
                Mais do que transformar corpos. <span className="text-brand-premium italic">Transformar autoestima.</span>
              </h2>
              
              <div className="space-y-6 text-text-secondary text-lg leading-relaxed mb-10">
                <p>
                  Acredito que o processo de emagrecimento <strong className="text-brand-premium font-bold italic">não precisa ser sinônimo de sofrimento</strong>, restrições impossíveis ou horas infinitas na esteira. 
                </p>
                <p>
                  Ao longo de quase uma década, desenvolvi um método que <strong className="text-text-main font-semibold">respeita o corpo da mulher, as oscilações hormonais, a rotina corrida e a necessidade de se sentir bem consigo mesma</strong>. Minha missão é devolver a sua <strong className="text-brand-premium font-bold">confiança</strong>.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-6 rounded-2xl glass-card border border-brand-premium/20 bg-brand-premium/5 mb-8">
                 <div className="relative">
                    <strong className="block text-brand-premium font-serif text-4xl mb-2">8 Anos</strong>
                    <span className="text-sm text-text-secondary font-medium block pr-4">de experiência e estudos na área.</span>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-brand-premium/30 hidden sm:block"></div>
                 </div>
                 <div>
                    <strong className="block text-brand-premium font-serif text-4xl mb-2">+500</strong>
                    <span className="text-sm text-text-secondary font-medium block"><strong className="text-text-main">Mulheres</strong><br/>atendidas e transformadas.</span>
                 </div>
              </div>

              <div className="flex items-center gap-3 text-sm font-medium">
                <MapPin className="w-5 h-5 text-brand-premium" />
                <span>Atendimento Presencial em Franca-SP e Consultoria Online.</span>
              </div>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* SEC 7: HOW IT WORKS */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-premium/5" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-premium/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-premium/30 to-transparent" />
        
        <div className="container mx-auto px-6 lg:px-8 relative z-10">
           <FadeIn className="text-center mb-20">
             <h2 className="text-3xl md:text-5xl font-serif text-brand-premium mb-4">Como funciona</h2>
             <p className="text-text-secondary text-lg max-w-2xl mx-auto">Um processo simples e direto para começarmos a sua transformação.</p>
           </FadeIn>

           <div className="relative max-w-5xl mx-auto">
              <div className="absolute top-[2rem] left-0 right-0 h-px bg-gradient-to-r from-brand-premium/10 via-brand-premium/50 to-brand-premium/10 hidden md:block z-0" />
              
              <div className="grid md:grid-cols-3 gap-8 lg:gap-12 text-center relative z-10">
                {[
                  { step: "01", title: "Conversa inicial", desc: "Um bate-papo sem compromisso para eu entender seus objetivos e como posso te ajudar." },
                  { step: "02", title: "Avaliação", desc: "Análise detalhada do seu perfil, limitações corporais e mapeamento de rotina." },
                  { step: "03", title: "Seu Plano Ideal", desc: "Entrega do planejamento de treino e acompanhamento diário pelos próximos passos." }
                ].map((item, i) => (
                  <FadeIn key={i} delay={i * 0.2}>
                    <div className="relative group pt-8 md:pt-0">
                       <div className="glass-card bg-bg-sec/90 border border-brand-premium/30 rounded-2xl p-8 pt-12 relative transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(245,183,0,0.3)] hover:border-brand-premium flex flex-col h-full items-center">
                         
                         <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-bg-main border-2 border-brand-premium flex items-center justify-center text-xl font-bold font-serif text-brand-premium shadow-[0_0_20px_rgba(245,183,0,0.5)] group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 group-hover:bg-brand-premium group-hover:text-[#09090F]">
                           {item.step}
                         </div>
                         
                         <h3 className="text-xl font-bold mb-4 text-text-main group-hover:text-brand-premium transition-colors duration-300 mt-2">{item.title}</h3>
                         <p className="text-sm text-text-secondary leading-relaxed">{item.desc}</p>
                       </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
           </div>
        </div>
      </section>

      {/* SEC 8: TESTIMONIALS */}
      <section className="py-24 bg-bg-sec relative">
         <div className="container mx-auto px-6 lg:px-8">
            <FadeIn className="text-center mb-16">
               <h2 className="text-3xl md:text-5xl font-serif mb-6">O que elas dizem</h2>
               <div className="flex justify-center items-center gap-2 mb-4">
                 {[...Array(5)].map((_,i) => <Star key={i} className="w-6 h-6 fill-brand-premium text-brand-premium" />)}
               </div>
               <p className="text-sm text-brand-premium font-bold uppercase tracking-widest">98% de taxa de satisfação</p>
            </FadeIn>

            <div className="relative max-w-[1400px] mx-auto px-4 sm:px-12 mt-8">
              {/* Arrows */}
              <button 
                onClick={() => scrollTestimonials('left')}
                className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-brand-premium text-bg-main shadow-[0_0_20px_rgba(245,183,0,0.4)] hover:scale-110 active:scale-95 transition-all"
                aria-label="Anterior"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button 
                onClick={() => scrollTestimonials('right')}
                className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-brand-premium text-bg-main shadow-[0_0_20px_rgba(245,183,0,0.4)] hover:scale-110 active:scale-95 transition-all"
                aria-label="Próximo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <div 
                ref={testimonialsRef}
                className="flex gap-6 overflow-x-auto pb-10 pt-4 px-2 snap-x snap-mandatory hide-scrollbar relative"
              >
                {[
                  { txt: "A Luciane mudou minha relação com meu corpo. Eu odiava treinar, hoje sinto falta quando não vou. Indico de olhos fechados!", name: "Mariana Costa" },
                  { txt: "Emagreci sem sofrimento, comendo o que gosto, apenas organizando a rotina. A cobrança humanizada dela faz toda diferença.", name: "Beatriz Oliveira" },
                  { txt: "Hoje me sinto confiante. Consegui usar um biquíni sem canga depois de 5 anos escondendo meu corpo das outras pessoas.", name: "Patrícia Viana" },
                  { txt: "Foi a primeira vez que consegui manter o resultado. Não teve efeito sanfona com o acompanhamento da Lu. Estou amando!", name: "Renata Farias" },
                  { txt: "Meus exames melhoraram 100% e as dores nas costas sumiram. O treino é focado em saúde, e o corpo dos sonhos foi consequência.", name: "Camila Silva" },
                  { txt: "Treinava há anos e nunca saía do lugar. Com o método da Luciane, em 30 dias vi mais resultado que em 2 anos de academia.", name: "Juliana Mendes" },
                  { txt: "Atenção exclusiva e um plano que realmente cabe na minha vida corrida. Profissional excelente, não troco a Lu por nada!", name: "Fernanda Lima" },
                  { txt: "Cheguei achando que nunca ia conseguir emagrecer depois da gravidez. Hoje visto roupas que não entravam mais. Maravilhosa!", name: "Aline Souza" }
                ].map((test, i) => (
                   <div key={i} className="snap-center shrink-0 w-[85vw] md:w-[420px] glass-card p-8 rounded-2xl border border-border-premium/30 hover:border-brand-premium/50 transition-all duration-300 flex flex-col justify-between self-stretch">
                     <div>
                       <div className="flex mb-6 opacity-80">
                         {[...Array(5)].map((_,idx) => <Star key={idx} className="w-4 h-4 fill-brand-premium text-brand-premium" />)}
                       </div>
                       <p className="text-lg text-text-main italic mb-8 leading-relaxed font-medium">"{test.txt}"</p>
                     </div>
                     <div className="flex items-center gap-4 mt-auto">
                       <div className="w-12 h-12 rounded-full bg-brand-premium/20 flex items-center justify-center text-brand-premium font-bold text-lg border border-brand-premium/30 shadow-[0_0_10px_rgba(245,183,0,0.1)]">
                         {test.name.charAt(0)}
                       </div>
                       <span className="block text-sm font-bold text-text-secondary uppercase tracking-widest">{test.name}</span>
                     </div>
                   </div>
                ))}
              </div>
            </div>
         </div>
      </section>

      {/* SEC 9: FINAL CTA */}
      <section className="py-32 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-premium/10 via-bg-main to-bg-main" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[60vw] md:h-[60vw] bg-brand-premium/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif font-medium mb-6">Você não precisa mais tentar <span className="text-gradient italic font-bold">sozinha</span>.</h2>
            <p className="text-xl text-text-secondary mb-12 max-w-2xl mx-auto">A sua verdadeira transformação começa com uma conversa. Agende agora a sua avaliação gratuita e vamos traçar o plano definitivo para o seu corpo.</p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
               <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-transparent border-2 border-brand-action text-brand-action font-bold text-lg rounded-full overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(37,211,102,0.6)] w-full sm:w-auto"
                >
                  <span className="relative z-10 flex items-center gap-2 transition-colors duration-500 group-hover:text-[#09090F]">
                    <MessageCircle className="w-6 h-6" />
                    AGENDAR AVALIAÇÃO GRATUITA
                  </span>
                  <div className="absolute inset-0 bg-brand-action -translate-x-[101%] flex items-center justify-center group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                </a>

                <a 
                  href={INSTAGRAM_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative inline-flex items-center justify-center gap-2 px-8 py-5 bg-transparent border-2 border-[#E1306C] text-[#E1306C] font-semibold text-lg rounded-full overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(225,48,108,0.6)] w-full sm:w-auto"
                >
                  <span className="relative z-10 flex items-center gap-2 transition-colors duration-500 group-hover:text-white">
                    ACOMPANHAR NO INSTAGRAM
                    <ChevronRight className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCAF45] translate-x-[101%] flex items-center justify-center group-hover:translate-x-0 transition-transform duration-500 ease-out z-0" />
                </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-border-premium/10 text-center text-sm text-text-muted bg-bg-sec">
         <p>© {new Date().getFullYear()} Luciane Leonel Personal Coach. Todos os direitos reservados.</p>
      </footer>

      {/* STICKY BOTTOM BAR (Mobile Only) */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: showSticky ? 0 : 100 }}
        className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-md border-t border-border-premium/30 p-4 z-40 sm:hidden pb-safe"
      >
        <a 
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          className="group relative flex items-center justify-center gap-2 w-full py-3.5 bg-transparent border-2 border-brand-action text-brand-action font-bold rounded-full overflow-hidden transition-all duration-500 hover:shadow-[0_0_25px_rgba(37,211,102,0.5)]"
        >
          <span className="relative z-10 flex items-center gap-2 transition-colors duration-500 group-hover:text-[#09090F]">
            <MessageCircle className="w-5 h-5" />
            QUERO MINHA AVALIAÇÃO
          </span>
          <div className="absolute inset-0 bg-brand-action -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
        </a>
      </motion.div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-50 backdrop-blur-md"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X className="w-6 h-6" />
            </motion.button>
            <motion.img
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage}
              alt="Resultado Ampliado"
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl relative z-40"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Extra global CSS for scrollbar hiding in testimonials */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
}

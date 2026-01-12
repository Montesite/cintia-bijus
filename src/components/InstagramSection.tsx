import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Instagram, Heart, Camera } from "lucide-react";

const InstagramSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section id="instagram" className="section-padding bg-background relative overflow-hidden">
      {/* Decorative parallax elements */}
      <motion.div 
        className="absolute top-32 -right-24 w-56 h-56 rounded-full bg-primary/5 blur-3xl"
        style={{ y: y1 }}
      />
      <motion.div 
        className="absolute bottom-32 -left-24 w-44 h-44 rounded-full bg-secondary/40 blur-3xl"
        style={{ y: y2 }}
      />

      <div className="section-container relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mb-4">
            Siga-nos no Instagram
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-primary mx-auto rounded-full mb-4 sm:mb-6" />
          <p className="text-foreground/70 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Acompanhe as novidades, lançamentos e dicas de moda em nosso perfil. 
            Fique por dentro das últimas tendências!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-card rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 border border-border"
        >
          <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-12">
            {/* Left side - Icon and info */}
            <div className="flex-1 text-center lg:text-left">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-secondary flex items-center justify-center mx-auto lg:mx-0 mb-4 sm:mb-6">
                <Instagram className="w-8 h-8 sm:w-10 sm:h-10 text-secondary-foreground" />
              </div>
              
              <h3 className="font-display text-xl sm:text-2xl md:text-3xl text-card-foreground mb-3 sm:mb-4">
                @cinthiaalmeida2
              </h3>
              
              <p className="text-card-foreground/80 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                Conteúdo exclusivo, looks inspiradores e as melhores peças da nossa coleção. 
                Venha fazer parte da nossa comunidade de mulheres que amam moda!
              </p>

              <a
                href="https://www.instagram.com/cinthiaalmeida2?igsh=MWhubTE3amdpaWd4dA=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-medium 
                           rounded-full transition-all duration-300 ease-out
                           bg-secondary text-secondary-foreground
                           hover:shadow-lg hover:scale-105
                           focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Seguir no Instagram
              </a>
            </div>

            {/* Right side - Features */}
            <div className="flex-1 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="bg-secondary rounded-lg sm:rounded-xl p-4 sm:p-6 text-center">
                  <Camera className="w-6 h-6 sm:w-8 sm:h-8 text-secondary-foreground mx-auto mb-2 sm:mb-3" />
                  <h4 className="font-display text-base sm:text-lg text-secondary-foreground mb-1 sm:mb-2">
                    Novidades em primeira mão
                  </h4>
                  <p className="text-secondary-foreground/70 text-xs sm:text-sm">
                    Veja os lançamentos antes de todo mundo
                  </p>
                </div>
                
                <div className="bg-secondary rounded-lg sm:rounded-xl p-4 sm:p-6 text-center">
                  <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-secondary-foreground mx-auto mb-2 sm:mb-3" />
                  <h4 className="font-display text-base sm:text-lg text-secondary-foreground mb-1 sm:mb-2">
                    Inspirações de looks
                  </h4>
                  <p className="text-secondary-foreground/70 text-xs sm:text-sm">
                    Dicas de como montar produções incríveis
                  </p>
                </div>
                
                <div className="bg-secondary rounded-lg sm:rounded-xl p-4 sm:p-6 text-center sm:col-span-2">
                  <div className="flex items-center justify-center gap-2 mb-2 sm:mb-3">
                    <span className="text-xl sm:text-2xl">✨</span>
                  </div>
                  <h4 className="font-display text-base sm:text-lg text-secondary-foreground mb-1 sm:mb-2">
                    Promoções exclusivas
                  </h4>
                  <p className="text-secondary-foreground/70 text-xs sm:text-sm">
                    Ofertas especiais para quem nos acompanha nas redes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InstagramSection;

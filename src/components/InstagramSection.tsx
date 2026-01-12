import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Instagram, Heart, Camera } from "lucide-react";

const InstagramSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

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
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Siga-nos no Instagram
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            Acompanhe as novidades, lançamentos e dicas de moda em nosso perfil. 
            Fique por dentro das últimas tendências!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.95 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-card rounded-2xl p-8 md:p-12 border border-border"
        >
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            {/* Left side - Icon and info */}
            <motion.div 
              className="flex-1 text-center lg:text-left"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto lg:mx-0 mb-6">
                <Instagram className="w-10 h-10 text-secondary-foreground" />
              </div>
              
              <h3 className="font-display text-2xl md:text-3xl text-card-foreground mb-4">
                @cinthiaalmeida2
              </h3>
              
              <p className="text-card-foreground/80 mb-6 leading-relaxed">
                Conteúdo exclusivo, looks inspiradores e as melhores peças da nossa coleção. 
                Venha fazer parte da nossa comunidade de mulheres que amam moda!
              </p>

              <a
                href="https://www.instagram.com/cinthiaalmeida2?igsh=MWhubTE3amdpaWd4dA=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium 
                           rounded-full transition-all duration-300 ease-out
                           bg-secondary text-secondary-foreground
                           hover:shadow-lg hover:scale-105
                           focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
              >
                <Instagram className="w-5 h-5 mr-2" />
                Seguir no Instagram
              </a>
            </motion.div>

            {/* Right side - Features */}
            <motion.div 
              className="flex-1 w-full"
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <motion.div 
                  className="bg-secondary rounded-xl p-6 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                >
                  <Camera className="w-8 h-8 text-secondary-foreground mx-auto mb-3" />
                  <h4 className="font-display text-lg text-secondary-foreground mb-2">
                    Novidades em primeira mão
                  </h4>
                  <p className="text-secondary-foreground/70 text-sm">
                    Veja os lançamentos antes de todo mundo
                  </p>
                </motion.div>
                
                <motion.div 
                  className="bg-secondary rounded-xl p-6 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, delay: 0.6 }}
                >
                  <Heart className="w-8 h-8 text-secondary-foreground mx-auto mb-3" />
                  <h4 className="font-display text-lg text-secondary-foreground mb-2">
                    Inspirações de looks
                  </h4>
                  <p className="text-secondary-foreground/70 text-sm">
                    Dicas de como montar produções incríveis
                  </p>
                </motion.div>
                
                <motion.div 
                  className="bg-secondary rounded-xl p-6 text-center sm:col-span-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, delay: 0.7 }}
                >
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <span className="text-2xl">✨</span>
                  </div>
                  <h4 className="font-display text-lg text-secondary-foreground mb-2">
                    Promoções exclusivas
                  </h4>
                  <p className="text-secondary-foreground/70 text-sm">
                    Ofertas especiais para quem nos acompanha nas redes
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InstagramSection;

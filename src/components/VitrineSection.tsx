import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import vitrineImg from "@/assets/vitrine-display.jpg";

const VitrineSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section id="vitrine" className="section-padding bg-background relative overflow-hidden">
      {/* Decorative parallax elements */}
      <motion.div 
        className="absolute top-20 -left-20 w-52 h-52 rounded-full bg-primary/5 blur-3xl"
        style={{ y: y1 }}
      />
      <motion.div 
        className="absolute bottom-20 -right-20 w-40 h-40 rounded-full bg-secondary/40 blur-3xl"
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
            Nossa Vitrine
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-primary mx-auto rounded-full mb-4 sm:mb-6" />
          <p className="text-foreground/70 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Explore nossa coleção completa de roupas, bijuterias e acessórios. 
            Peças selecionadas com carinho para valorizar sua beleza única.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-card rounded-xl sm:rounded-2xl overflow-hidden border border-border"
        >
          <div className="grid lg:grid-cols-2">
            {/* Image */}
            <div className="h-48 sm:h-56 md:h-64 lg:h-auto">
              <img 
                src={vitrineImg} 
                alt="Vitrine da loja com manequins" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Content */}
            <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center">
              <h3 className="font-display text-xl sm:text-2xl md:text-3xl text-card-foreground mb-3 sm:mb-4">
                Confira nossas peças
              </h3>
              
              <p className="text-card-foreground/80 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
                Navegue por nossa vitrine virtual e descubra as últimas tendências em moda feminina. 
                Do tamanho 36 ao 52, temos opções para todas as mulheres que buscam estilo e conforto.
              </p>
              
              <Link
                to="/vitrine"
                className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-medium 
                           rounded-full transition-all duration-300 ease-out
                           bg-secondary text-secondary-foreground
                           hover:shadow-lg hover:scale-105
                           focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2
                           w-fit"
              >
                <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Acessar Vitrine
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VitrineSection;

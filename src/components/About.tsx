import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Eye, Award, Users, Star, Clock } from "lucide-react";
import aboutStoreImg from "@/assets/about-store.jpg";

const values = [
  { icon: Heart, label: "Respeito às pessoas" },
  { icon: Award, label: "Ética e transparência" },
  { icon: Star, label: "Qualidade com preço justo" },
  { icon: Users, label: "Paixão por servir" },
  { icon: Clock, label: "Compromisso com resultados" },
  { icon: Eye, label: "Atualização constante" },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="sobre" className="section-padding bg-background relative overflow-hidden">
      {/* Decorative parallax elements */}
      <motion.div 
        className="absolute top-20 -left-20 w-40 h-40 rounded-full bg-primary/5 blur-3xl"
        style={{ y: y1 }}
      />
      <motion.div 
        className="absolute bottom-20 -right-20 w-60 h-60 rounded-full bg-secondary/30 blur-3xl"
        style={{ y: y2 }}
      />
      
      <div className="section-container relative z-10" ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mb-4">
            Nossa história
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* History with Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-6xl mx-auto mb-12 sm:mb-16 md:mb-20"
        >
          <div className="grid lg:grid-cols-2 gap-6 md:gap-8 items-center">
            {/* Image */}
            <div className="rounded-2xl overflow-hidden shadow-card order-2 lg:order-1">
              <img 
                src={aboutStoreImg} 
                alt="Interior da loja Cinthia Almeida" 
                className="w-full h-48 sm:h-56 md:h-64 lg:h-80 object-cover"
              />
            </div>
            
            {/* Text */}
            <div className="bg-secondary rounded-2xl p-6 sm:p-8 shadow-card order-1 lg:order-2">
              <p className="text-secondary-foreground text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
                A <strong className="text-primary">Cinthia Almeida</strong> nasceu em 2007, na cidade de 
                Lagoa Santa – MG, movida por um sonho simples, mas poderoso: vestir mulheres com qualidade, 
                bom gosto e elegância, valorizando a beleza única de cada uma.
              </p>
              <p className="text-secondary-foreground text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
                Desde o início, a loja foi pensada para ser mais do que um ponto de vendas. Nosso propósito 
                sempre foi criar um espaço acolhedor, onde cada cliente se sentisse especial e bem atendida.
              </p>
              <p className="text-secondary-foreground text-base sm:text-lg leading-relaxed">
                Hoje, a <strong className="text-primary">Cinthia Almeida</strong> é reconhecida em Lagoa Santa 
                como sinônimo de estilo, cuidado e credibilidade.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Mission, Vision, Values Grid - COM BORDA = #4b4135 (card/primary) */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card rounded-2xl p-6 sm:p-8 shadow-card card-hover border border-border"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-secondary flex items-center justify-center mb-4 sm:mb-6">
              <Heart className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
            </div>
            <h3 className="font-display text-xl sm:text-2xl text-card-foreground mb-3 sm:mb-4">Nossa missão</h3>
            <p className="text-card-foreground/80 leading-relaxed text-sm sm:text-base">
              Oferecer moda acessível, atual e de alta qualidade, valorizando a beleza, a autoestima 
              e a identidade de cada cliente, com atendimento humanizado, transparência e o compromisso 
              de proporcionar uma experiência de compra encantadora.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-card rounded-2xl p-6 sm:p-8 shadow-card card-hover border border-border"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-secondary flex items-center justify-center mb-4 sm:mb-6">
              <Eye className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
            </div>
            <h3 className="font-display text-xl sm:text-2xl text-card-foreground mb-3 sm:mb-4">Nossa visão</h3>
            <p className="text-card-foreground/80 leading-relaxed text-sm sm:text-base">
              Ser referência regional em moda feminina, reconhecida pela excelência no atendimento, 
              qualidade dos produtos e por transformar a forma como nossas clientes se veem e se sentem, 
              fortalecendo autoestima e confiança em cada detalhe.
            </p>
          </motion.div>
        </div>

        {/* Values - SEM BORDA = #cfb798 (secondary) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <h3 className="font-display text-xl sm:text-2xl text-foreground mb-6 sm:mb-8">Nossos valores</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {values.map((value, index) => (
              <motion.div
                key={value.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
                className="bg-secondary rounded-xl p-3 sm:p-4 text-center hover:bg-primary hover:text-primary-foreground transition-colors group"
              >
                <value.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary mx-auto mb-2 group-hover:text-primary-foreground transition-colors" />
                <p className="text-xs sm:text-sm text-secondary-foreground font-medium group-hover:text-primary-foreground transition-colors">{value.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-8 sm:mt-12 font-display text-lg sm:text-xl md:text-2xl text-primary italic px-4"
        >
          "Cinthia Almeida — Vista-se de você."
        </motion.p>
      </div>
    </section>
  );
};

export default About;

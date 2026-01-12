import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Eye, Award, Users, Star, Clock } from "lucide-react";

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
  const isInView = useInView(ref, { once: false, margin: "-100px" });
  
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
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Nossa história
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* History - SEM BORDA = #cfb798 (secondary/muted) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl mx-auto mb-20"
        >
          <div className="bg-secondary rounded-2xl p-8 md:p-12 shadow-card">
            <p className="text-secondary-foreground text-lg leading-relaxed mb-6">
              A <strong className="text-primary">Cinthia Almeida</strong> nasceu em 2007, na cidade de 
              Lagoa Santa – MG, movida por um sonho simples, mas poderoso: vestir mulheres com qualidade, 
              bom gosto e elegância, valorizando a beleza única de cada uma.
            </p>
            <p className="text-secondary-foreground text-lg leading-relaxed mb-6">
              Desde o início, a loja foi pensada para ser mais do que um ponto de vendas. Nosso propósito 
              sempre foi criar um espaço acolhedor, onde cada cliente se sentisse especial, confiante e 
              bem atendida. Ao longo dos anos, acompanhamos as transformações da moda e o crescimento da 
              cidade, sem jamais abrir mão daquilo que nos trouxe até aqui: respeito, dedicação e paixão 
              por servir.
            </p>
            <p className="text-secondary-foreground text-lg leading-relaxed">
              Hoje, a <strong className="text-primary">Cinthia Almeida</strong> é reconhecida em Lagoa Santa 
              como sinônimo de estilo, cuidado e credibilidade. Seguimos todos os dias com o mesmo desejo 
              de 2007: ajudar cada mulher a se vestir de si mesma, com elegância e personalidade.
            </p>
          </div>
        </motion.div>

        {/* Mission, Vision, Values Grid - COM BORDA = #4b4135 (card/primary) */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card rounded-2xl p-8 shadow-card card-hover border border-border"
          >
            <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-6">
              <Heart className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display text-2xl text-card-foreground mb-4">Nossa missão</h3>
            <p className="text-card-foreground/80 leading-relaxed">
              Oferecer moda acessível, atual e de alta qualidade, valorizando a beleza, a autoestima 
              e a identidade de cada cliente, com atendimento humanizado, transparência e o compromisso 
              de proporcionar uma experiência de compra encantadora.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-card rounded-2xl p-8 shadow-card card-hover border border-border"
          >
            <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-6">
              <Eye className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display text-2xl text-card-foreground mb-4">Nossa visão</h3>
            <p className="text-card-foreground/80 leading-relaxed">
              Ser referência regional em moda feminina, reconhecida pela excelência no atendimento, 
              qualidade dos produtos e por transformar a forma como nossas clientes se veem e se sentem, 
              fortalecendo autoestima e confiança em cada detalhe.
            </p>
          </motion.div>
        </div>

        {/* Values - SEM BORDA = #cfb798 (secondary) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <h3 className="font-display text-2xl text-foreground mb-8">Nossos valores</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {values.map((value, index) => (
              <motion.div
                key={value.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
                className="bg-secondary rounded-xl p-4 text-center hover:bg-primary hover:text-primary-foreground transition-colors group"
              >
                <value.icon className="w-8 h-8 text-primary mx-auto mb-2 group-hover:text-primary-foreground transition-colors" />
                <p className="text-sm text-secondary-foreground font-medium group-hover:text-primary-foreground transition-colors">{value.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12 font-display text-xl md:text-2xl text-primary italic"
        >
          "Cinthia Almeida — Vista-se de você."
        </motion.p>
      </div>
    </section>
  );
};

export default About;

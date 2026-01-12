import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Gem, ShoppingBag, Watch, Sparkles } from "lucide-react";
import jewelryImg from "@/assets/jewelry-collection.jpg";
import bagsImg from "@/assets/accessories-bags.jpg";

const products = [
  {
    icon: ShoppingBag,
    title: "Roupas femininas",
    description:
      "Peças selecionadas com alto padrão de qualidade, do tamanho 36 ao 52. Moda para todas as mulheres.",
  },
  {
    icon: Gem,
    title: "Bijuterias",
    description:
      "Brincos, colares e pulseiras que completam seu look com elegância e sofisticação.",
  },
  {
    icon: Watch,
    title: "Acessórios",
    description:
      "Bolsas, carteiras e acessórios variados para compor produções únicas e versáteis.",
  },
  {
    icon: Sparkles,
    title: "Novidades",
    description:
      "Coleções atualizadas frequentemente, sempre acompanhando as tendências da moda.",
  },
];

const Products = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <section id="produtos" className="section-padding bg-background relative overflow-hidden">
      {/* Decorative parallax elements */}
      <motion.div 
        className="absolute top-40 -right-32 w-64 h-64 rounded-full bg-primary/5 blur-3xl"
        style={{ y: y1 }}
      />
      <motion.div 
        className="absolute bottom-40 -left-32 w-48 h-48 rounded-full bg-secondary/40 blur-3xl"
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
            Nossos produtos
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-primary mx-auto rounded-full mb-4 sm:mb-6" />
          <p className="text-foreground/70 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Trabalhamos com uma linha completa de roupas e acessórios de moda, voltada 
            principalmente ao público feminino, unindo sofisticação, conforto e tendências atuais.
          </p>
        </motion.div>

        {/* Products Grid - COM BORDA = #4b4135 (card/primary) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className="bg-card rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 text-center shadow-card card-hover border border-border group"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-3 sm:mb-4 md:mb-6">
                <product.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-secondary-foreground" />
              </div>
              <h3 className="font-display text-base sm:text-lg md:text-xl text-card-foreground mb-2 sm:mb-3">
                {product.title}
              </h3>
              <p className="text-card-foreground/70 text-xs sm:text-sm leading-relaxed hidden sm:block">
                {product.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Product Images Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 sm:mt-12 md:mt-16 grid sm:grid-cols-2 gap-4 sm:gap-6"
        >
          <div className="rounded-xl sm:rounded-2xl overflow-hidden shadow-card">
            <img 
              src={jewelryImg} 
              alt="Coleção de bijuterias e joias" 
              className="w-full h-48 sm:h-56 md:h-64 object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="rounded-xl sm:rounded-2xl overflow-hidden shadow-card">
            <img 
              src={bagsImg} 
              alt="Coleção de bolsas e acessórios" 
              className="w-full h-48 sm:h-56 md:h-64 object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </motion.div>

        {/* Market Info - SEM BORDA = #cfb798 (secondary) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 sm:mt-10 md:mt-12 bg-secondary rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 text-center"
        >
          <h3 className="font-display text-xl sm:text-2xl md:text-3xl text-secondary-foreground mb-3 sm:mb-4">
            Grade completa do 36 ao 52
          </h3>
          <p className="text-secondary-foreground/80 max-w-3xl mx-auto leading-relaxed text-sm sm:text-base">
            Nosso compromisso é com a inclusão, diversidade e valorização de todos os corpos. 
            Atendemos Lagoa Santa – MG e região, oferecendo peças versáteis para diversas 
            ocasiões e uma experiência de compra moderna, acolhedora e personalizada.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;

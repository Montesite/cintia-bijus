import { motion, useScroll, useTransform } from "framer-motion";
import { Instagram, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";
import logoHero from "@/assets/logo-hero.png";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const handleContactClick = () => {
    const contactSection = document.querySelector("#contato");
    if (contactSection) {
      const headerHeight = 80;
      const elementPosition = contactSection.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - headerHeight,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      ref={ref}
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
        style={{ 
          backgroundImage: `url(${heroBg})`,
          y: backgroundY
        }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-primary/75" />

      <motion.div 
        className="section-container relative z-10 text-center"
        style={{ y: textY, opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          {/* Slogan superior */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-primary-foreground/80 text-base sm:text-lg md:text-xl mb-4 sm:mb-6 font-light tracking-wide px-4"
          >
            Moda feminina em Lagoa Santa - MG
          </motion.p>

          {/* H1 - Nome da empresa (oculto visualmente para SEO) */}
          <h1 className="sr-only">Cinthia Almeida - Moda Feminina</h1>
          
          {/* Logo visual no lugar do H1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mb-6"
          >
            <img
              src={logoHero}
              alt=""
              aria-hidden="true"
              className="h-28 sm:h-36 md:h-48 lg:h-56 xl:h-64 w-auto mx-auto brightness-0 invert drop-shadow-lg"
            />
          </motion.div>

          {/* H2 - Descrição */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-primary-foreground/90 mb-3 sm:mb-4 font-display italic px-4"
          >
            Seu melhor look, todos os dias
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-primary-foreground/70 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto px-4"
          >
            Elegância, qualidade e estilo para mulheres que valorizam sua beleza única. 
            Roupas, bijuterias e acessórios do tamanho 36 ao 52.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4"
          >
            <Link to="/vitrine" className="hero-button">
              <ShoppingBag className="w-5 h-5 mr-2" />
              Ver Vitrine
            </Link>
            <button onClick={handleContactClick} className="hero-button-outline">
              Fale conosco
            </button>
            <a
              href="https://www.instagram.com/cinthiaalmeida2?igsh=MWhubTE3amdpaWd4dA=="
              target="_blank"
              rel="noopener noreferrer"
              className="hero-button-outline"
            >
              <Instagram className="w-5 h-5 mr-2" />
              Siga no Instagram
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Decorative bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;

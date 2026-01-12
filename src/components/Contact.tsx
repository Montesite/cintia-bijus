import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Mail, Clock, Instagram } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Endereço",
    value: "Praça Marechal Floriano Peixoto nº 97, Loja 12",
    subvalue: "Lagoa Santa - MG",
  },
  {
    icon: Phone,
    label: "Telefone / WhatsApp",
    value: "(31) 98608-9951",
    href: "https://wa.me/5531986089951",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "lojacinthia@gmail.com",
    href: "mailto:lojacinthia@gmail.com",
  },
  {
    icon: Clock,
    label: "Horário de funcionamento",
    value: "Segunda a Sexta: 9h às 18h30",
    subvalue: "Sábado: 9h às 14h",
  },
];

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section id="contato" className="section-padding bg-background relative overflow-hidden">
      {/* Decorative parallax elements */}
      <motion.div 
        className="absolute top-20 -right-20 w-48 h-48 rounded-full bg-primary/5 blur-3xl"
        style={{ y: y1 }}
      />
      <motion.div 
        className="absolute bottom-20 -left-20 w-56 h-56 rounded-full bg-secondary/30 blur-3xl"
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
            Entre em contato
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-primary mx-auto rounded-full mb-4 sm:mb-6" />
          <p className="text-foreground/70 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Venha nos visitar ou entre em contato. Será um prazer atender você!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {/* Contact Info - SEM BORDA = #cfb798 (secondary) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-secondary rounded-xl sm:rounded-2xl p-4 sm:p-6"
          >
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg sm:rounded-xl hover:bg-primary/10 transition-colors"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-secondary-foreground/70 mb-1">{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-secondary-foreground font-medium hover:text-primary transition-colors text-sm sm:text-base"
                        target={info.href.startsWith("http") ? "_blank" : undefined}
                        rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-secondary-foreground font-medium text-sm sm:text-base">{info.value}</p>
                    )}
                    {info.subvalue && (
                      <p className="text-secondary-foreground/80 text-xs sm:text-sm mt-1">{info.subvalue}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links - COM BORDA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="mt-6 p-6 bg-card rounded-xl border border-border"
            >
              <p className="text-card-foreground font-medium mb-4">Siga-nos nas redes sociais</p>
              <a
                href="https://www.instagram.com/cinthiaalmeida2?igsh=MWhubTE3amdpaWd4dA=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-card-foreground/80 hover:text-card-foreground transition-colors"
              >
                <Instagram className="w-5 h-5" />
                <span>@cinthiaalmeida2</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Map - COM BORDA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="h-[300px] sm:h-[350px] lg:h-full min-h-[300px] lg:min-h-[400px] rounded-xl sm:rounded-2xl overflow-hidden shadow-card border-2 border-primary"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d468.5947694073445!2d-43.89496465!3d-19.62808065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa67d5f4d10716b%3A0xdc261d00180ace9a!2sLoja%20Cinthia%20Almeida!5e0!3m2!1spt-BR!2sbr!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização da Loja Cinthia Almeida"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

import { Instagram, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo-header.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {/* Logo & About */}
          <div className="sm:col-span-2 lg:col-span-1">
            <img
              src={logo}
              alt="Cinthia Almeida - Moda Feminina"
              className="h-16 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Desde 2007 vestindo mulheres com qualidade, bom gosto e elegância em Lagoa Santa - MG.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg mb-4">Links rápidos</h3>
            <ul className="space-y-2">
              {[
                { label: "Início", href: "#inicio" },
                { label: "Sobre nós", href: "#sobre" },
                { label: "Produtos", href: "#produtos" },
                { label: "Contato", href: "#contato" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-primary-foreground/70">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Praça Marechal Floriano Peixoto nº 97, Loja 12 - Lagoa Santa, MG</span>
              </li>
              <li>
                <a
                  href="https://wa.me/5531986089951"
                  className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  (31) 98608-9951
                </a>
              </li>
              <li>
                <a
                  href="mailto:lojacinthia@gmail.com"
                  className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  lojacinthia@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/cinthiaalmeida2?igsh=MWhubTE3amdpaWd4dA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  @cinthiaalmeida2
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
            <p>
              © {currentYear} Cinthia Almeida - Moda Feminina. Todos os direitos reservados.
            </p>
            <p>CNPJ: 07.707.282/0001-00</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

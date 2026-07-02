import { SocialIcon } from "react-social-icons";

const socialLinks = [
  {
    icon: <SocialIcon network="github" url="https://github.com/LoneWolf-js" />,
  },
  {
    icon: (
      <SocialIcon
        network="instagram"
        url="https://www.instagram.com/sweatydev13?igsh=OXVxbW1uMXJwMHp3"
      />
    ),
  },
  { icon: <SocialIcon network="x" url="https://x.com/gegeagtami44383" /> },
  {
    icon: (
      <SocialIcon
        network="linkedin"
        url="https://www.linkedin.com/in/akash-c-513846397?utm_source=share_via&utm_content=profile&utm_medium=member_android"
      />
    ),
  },
];

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <a href="#" className="text-xl font-bold tracking-tight"></a>
            <p className="text-sm text-muted-foreground mt-2"> {currentYear}</p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social, i) => (
              <span key={i}>{social.icon}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

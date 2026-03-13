import { Shield, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border bg-card">
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          <span className="font-display text-lg font-semibold text-foreground">NyayaSakhi</span>
        </div>
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          Made with <Heart className="h-3.5 w-3.5 text-primary" /> for women's empowerment
        </p>
        <div className="flex gap-4 text-sm text-muted-foreground">
          <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
          <Link to="/privacy" className="hover:text-foreground transition-colors">Disclaimer</Link>
        </div>
      </div>
      <p className="mt-6 text-center text-xs text-muted-foreground">
        ⚠️ This is a legal awareness tool, not a legal advisory service. Always consult a qualified lawyer for legal advice.
      </p>
    </div>
  </footer>
);

export default Footer;

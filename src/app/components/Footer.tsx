import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-medium mb-4">Safe Horizons</h3>
            <p className="text-sm text-muted-foreground">
              A safe, supportive space for teens to explore mental health resources,
              connect with others, and prioritize self-care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-medium mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Crisis Resources
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Safety Guidelines
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Emergency */}
          <div>
            <h3 className="font-medium mb-4">Need Help Now?</h3>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">National Suicide Prevention Lifeline</p>
              <p className="text-2xl font-bold text-primary">988</p>
              <p className="text-muted-foreground">Crisis Text Line</p>
              <p className="font-medium">Text HOME to 741741</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4 text-primary fill-primary" /> by Saron and her team for teen mental wellness
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            © 2026 Safe Horizons. Not a substitute for professional mental health care.
          </p>
        </div>
      </div>
    </footer>
  );
}

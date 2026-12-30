// third-party
import Link from 'next/link';

export function FooterSection() {
  return (
    <footer className="py-8 bg-card border-t border-border text-muted-foreground text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="font-heading font-extrabold text-base gradient-brand mr-2">MyApp</span>
          <span>© {new Date().getFullYear()} MyApp Inc. All rights reserved.</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="hover:text-foreground transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-foreground transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default FooterSection;

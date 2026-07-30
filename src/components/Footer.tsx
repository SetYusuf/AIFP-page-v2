import { motion } from 'framer-motion';
import { Eye, Globe, Mail, Share2 } from 'lucide-react';

const footerLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Get Early Access', href: '#cta' },
];

const socialLinks = [
  { icon: Globe, href: '#', label: 'Website' },
  { icon: Mail, href: '#', label: 'Email' },
  { icon: Share2, href: '#', label: 'Social' },
];

export default function Footer() {
  return (
    <footer className="bg-milk border-t border-husk">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <a href="#hero" className="flex items-center gap-2 mb-4">
              <Eye className="w-5 h-5 text-sprout-bright" />
              <span className="font-display font-800 text-base tracking-tight text-sprout">
                AI Vision Assistant
              </span>
            </a>
            <p className="text-sprout-deep text-sm font-body leading-relaxed max-w-xs">
              Expert-level AI vision and language assistance for farmers and remote communities. No internet required.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-800 text-sm tracking-tight text-sprout mb-4">
              Navigation
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-sprout-deep hover:text-sprout transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display font-800 text-sm tracking-tight text-sprout mb-4">
              Connect
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-lg border border-husk flex items-center justify-center text-sprout hover:bg-husk/40"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-husk flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] text-sprout-deep/60 tracking-wider">
            © {new Date().getFullYear()} AI Vision Assistant. All rights reserved.
          </p>
          <p className="font-mono text-[10px] text-sprout-deep/60 tracking-wider">
            [ MADE WITH PURPOSE ]
          </p>
        </div>
      </div>
    </footer>
  );
}

import * as React from "react";
import Link from "next/link";
import { Camera, MessageCircle, Users } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-white pt-16 pb-8 border-t-[8px] border-brand-primary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <img 
                src={siteConfig.logo.src} 
                alt={siteConfig.logo.alt} 
                width={siteConfig.logo.width} 
                height={siteConfig.logo.height} 
                className="h-10 w-auto object-contain rounded-sm"
              />
            </Link>
            <p className="text-sm text-brand-gray-400 max-w-xs font-medium">
              {siteConfig.description}
            </p>
            <div className="flex gap-4 mt-2">
              {siteConfig.social.instagram && (
                <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" className="text-brand-gray-400">
                  <Camera className="h-5 w-5" />
                  <span className="sr-only">Instagram</span>
                </a>
              )}
              {siteConfig.social.twitter && (
                <a href={siteConfig.social.twitter} target="_blank" rel="noreferrer" className="text-brand-gray-400">
                  <MessageCircle className="h-5 w-5" />
                  <span className="sr-only">Twitter</span>
                </a>
              )}
              {siteConfig.social.facebook && (
                <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer" className="text-brand-gray-400">
                  <Users className="h-5 w-5" />
                  <span className="sr-only">Facebook</span>
                </a>
              )}
            </div>
          </div>

          {/* Links Sections */}
          {siteConfig.footer.sections.map((section) => (
            <div key={section.title} className="flex flex-col gap-4">
              <h3 className="text-sm font-heading font-bold text-white tracking-widest uppercase">
                {section.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-brand-gray-400">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-brand-gray-800 pt-8 sm:flex-row">
          <p className="text-xs text-brand-gray-500">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <span className="text-xs font-medium text-brand-gray-400 bg-brand-gray-900 px-2 py-1 rounded">
              Secure Payments
            </span>
            <span className="text-xs font-medium text-brand-gray-400 bg-brand-gray-900 px-2 py-1 rounded">
              Free COD Available
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

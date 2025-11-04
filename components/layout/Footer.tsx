import { useTranslations } from 'next-intl';
import Link from "next/link";
import {
  SOCIAL_LINKS,
} from "@/constants";

export default function Footer() {
  const tShop = useTranslations('navigation.footer.shop');
  const tInfo = useTranslations('navigation.footer.info');
  const tHelp = useTranslations('navigation.footer.help');
  const tFooter = useTranslations('footer'); // ← ADD THIS
  const tSocial = useTranslations('footer.social'); // ← ADD THIS
  const tNewsletter = useTranslations('footer.newsletter'); // ← ADD THIS

   // Create links from translations
  const shopLinks = [
    { label: tShop('livingRoom'), href: '/en/shop/living-room' },
    { label: tShop('bedroom'), href: '/en/shop/bedroom' },
    { label: tShop('dining'), href: '/en/shop/dining' },
  ];

  const infoLinks = [
    { label: tInfo('aboutUs'), href: '/en/about' },
    { label: tInfo('faqs'), href: '/en/faqs' },
    { label: tInfo('shipping'), href: '/en/shipping' },
  ];

  const helpLinks = [
    { label: tHelp('contact'), href: '/en/contact' },
    { label: tHelp('trackOrder'), href: '/en/track-order' },
    { label: tHelp('warranty'), href: '/en/warranty' },
  ];

  return (
    <footer className="bg-primary text-secondary pt-12 pb-8">
      <div className="container mx-auto">
        {/* ====== Logo at Top (visible only on mobile, left-aligned) ====== */}
        <div className="flex items-center gap-2 mb-8 md:hidden">
          <div className="w-6 h-6 bg-secondary flex items-center justify-center">
            <div className="w-4 h-3 flex flex-col justify-between">
              <div className="w-full h-0.5 bg-primary"></div>
              <div className="w-full h-0.5 bg-primary"></div>
              <div className="w-full h-0.5 bg-primary"></div>
            </div>
          </div>
          <span className="text-secondary font-semibold text-base">{tFooter('logoName')}</span>
        </div>

        {/* ====== Top Section: Links + Newsletter ====== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* --- Shop --- */}
          <div>
            <h3 className="text-secondary-light font-semibold text-base mb-4">{tShop('title')}</h3>
            <ul className="flex flex-nowrap gap-x-6 gap-y-2 sm:flex-col sm:space-y-3">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-primary-light text-secondary-dark text-sm transition-colors block truncate"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* --- Info --- */}
          <div>
            <h3 className="text-secondary-light font-semibold text-base mb-4">{tInfo('title')}</h3>
            <ul className="flex flex-nowrap gap-x-6 gap-y-2 sm:flex-col sm:space-y-3">
              {infoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-primary-light text-secondary-dark text-sm transition-colors block truncate"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* --- Help --- */}
          <div>
            <h3 className="text-secondary-light font-semibold text-base mb-4">{tHelp('title')}</h3>
            <ul className="flex flex-nowrap gap-x-6 gap-y-2 sm:flex-col sm:space-y-3">
              {helpLinks.map((link) => (

                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-primary-light text-secondary-dark text-sm transition-colors block truncate"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* --- Follow Us --- */}
          <div>
            <h3 className="text-secondary-light font-semibold text-base mb-4">
              Follow Us
            </h3>
            <ul className="flex flex-nowrap gap-x-6 gap-y-2 sm:flex-col sm:space-y-3">
              <li>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-light text-secondary-dark text-sm transition-colors block"
                >
                  {tSocial('instagram')}
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.pinterest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-light text-secondary-dark text-sm transition-colors block"
                >
                  {tSocial('pinterest')}
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-light text-secondary-dark text-sm transition-colors block"
                >
                  {tSocial('facebook')}
                </a>
              </li>
            </ul>
          </div>

          {/* --- Newsletter --- */}
          <div>
            <h3 className="text-secondary-light font-semibold text-base mb-4">
  {tNewsletter('title')}
</h3>
            <p className="text-secondary-dark text-sm mb-4 leading-relaxed">
  {tNewsletter('description')}
</p>
            

            <form className="relative w-full max-w-md">
  <div
    className="
      flex flex-wrap items-center gap-3 w-full
    "
  >
    <input
      type="email"
      placeholder={tNewsletter('emailPlaceholder')}
      className="
        flex-1 min-w-0
        bg-transparent border-b border-secondary-dark
        text-secondary placeholder-secondary-dark
        text-sm py-2
        focus:outline-none focus:border-secondary
        transition-colors
      "
    />
    <button
      type="submit"
      className="
        flex-none
        px-3 py-2 text-sm font-medium
        bg-secondary text-primary hover:bg-secondary-dark
        transition-colors rounded-sm
        max-w-26 sm:max-w-26
        w-full xs:w-auto
        lg:absolute lg:right-0 lg:translate-x-6
      "
    >
      {tNewsletter('subscribe')}
    </button>
  </div>
</form>

          </div>
        </div>

        {/* ===== Divider ===== */}
        <div className="border-t border-secondary-dark my-8"></div>

        {/* ===== Bottom Section ===== */}
{/* ===== Bottom Section ===== */}
<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-left">
  {/* Logo at bottom (visible only on desktop) */}
  <div className="hidden md:flex items-center gap-2">
    <div className="w-6 h-6 bg-secondary flex items-center justify-center">
      <div className="w-4 h-3 flex flex-col justify-between">
        <div className="w-full h-0.5 bg-primary"></div>
        <div className="w-full h-0.5 bg-primary"></div>
        <div className="w-full h-0.5 bg-primary"></div>
      </div>
    </div>
    <span className="text-secondary font-semibold text-base">{tFooter('logoName')}</span>
  </div>

  {/* Centered copyright */}
  <p className="text-secondary-light text-sm order-2 md:order-none text-left md:text-right flex-1">
    {tFooter('copyright')}
  </p>

  {/* Legal Links on right */}
  <div className="flex gap-6 justify-start md:justify-end order-3 md:order-none">
    <Link
      href="/privacy-policy"
      className="text-secondary-dark hover:text-secondary-dark transition-colors text-sm"
    >
    {tFooter('privacyPolicy')}
    </Link>
    <Link
      href="/terms"
      className="text-secondary-dark hover:text-secondary transition-colors text-sm"
    >
      {tFooter('termsConditions')}
    </Link>
  </div>
</div>

      </div>
    </footer>
  );
}

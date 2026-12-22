import "./globals.css";
import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { site } from "../data/site";
import { Call } from "../components/ui";
import { MobileMenu } from "../components/tools";
import Script from "next/script";
const navigation = [
  ["haridwar", "The journey"],
  ["senior-citizen-char-dham", "Senior Yatra"],
  ["vehicles-fares", "Taxi fares"],
  ["family-updates", "For families"],
  ["before-you-go", "Before you go"],
];
const footer = [
  ["plan", "Get fare"],
  ["pickup", "Pickup"],
  ["drivers-safety", "Driver checks"],
  ["about", "About"],
  ["contact", "Contact"],
  ["reviews", "Reviews"],
  ["faq", "FAQ"],
  ["yatra-registration-help", "Registration"],
  ["privacy-policy", "Privacy"],
  ["terms-cancellation-refund", "Terms & refunds"],
  ["sources", "Photo credits"],
];
export default function Layout({ children }: { children: React.ReactNode }) {
  const links = navigation.map(([s, n]) => (
    <Link key={s} className="link" href={"/" + s + "/"}>
      {n}
    </Link>
  ));
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <header className="bar shell">
          <Link href="/" className="brand">
            <img alt="" src={site.basePath + "/assets/logo.svg"} width="46" height="44" />
            <span className="name">{site.name}</span>
          </Link>
          <nav>{links}</nav>
          <div className="row">
            <Call />
            <MobileMenu>
              {links}
              <Link href="/plan/">Request a fare</Link>
              <Link href="/contact/">Contact</Link>
            </MobileMenu>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer>
          <div className="shell">
            <div className="footlinks">
              {footer.map(([s, n]) => (
                <Link key={s} href={"/" + s + "/"}>
                  {n}
                </Link>
              ))}
            </div>
            <p>
              {site.name} · Uttarakhand {site.address} {site.email}{" "}
              {site.phone && "+" + site.phone}
            </p>
            <small>
              Illustrative fares. Confirm availability, taxes and terms before
              paying. Golu is an illustrated guide.
            </small>
          </div>
        </footer>
        <div className="dock">
          <Link href={site.phone ? "tel:+" + site.phone : "/contact/"}>
            <Phone />
            Call
          </Link>
          <Link className="wa" href="/plan/">
            <MessageCircle />
            WhatsApp
          </Link>
          <Link className="border" href="/vehicles-fares/">
            Get fare
          </Link>
        </div>
        {site.analytics && /^G-[A-Z0-9]+$/.test(site.analytics) && (
          <>
            <Script
              src={
                "https://www.googletagmanager.com/gtag/js?id=" + site.analytics
              }
            />
            <Script id="tracking">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${site.analytics}",{send_page_view:false});document.addEventListener("click",e=>{let a=e.target.closest("a");if(a&&a.matches('.wa,[href^="tel:"]'))gtag('event',a.protocol==='tel:'?'call_click':a.host==='wa.me'?'whatsapp_open':'quote_start')})`}</Script>
          </>
        )}
      </body>
    </html>
  );
}

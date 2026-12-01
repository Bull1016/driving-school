import { useTranslations } from "next-intl";
import { site } from "@/content/site";
import { Link } from "@/i18n/navigation";
import { OpeningHours } from "@/components/ui/OpeningHours";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { ThemeImage } from "@/components/ui/ThemeImage";

// Ported from partials/header.php. Sticky header and mobile menu behaviour
// arrive in Phase 4; their markup is already here, hidden by the theme CSS.

function Logo({ priority = false }: { priority?: boolean }) {
  return (
    <Link href="/">
      <ThemeImage src={site.logo} alt={site.name} priority={priority} />
    </Link>
  );
}

function MobileNavToggler() {
  return (
    <div className="mobile-nav-toggler">
      <ThemeImage src="/images/icons/icon-bar.png" alt={site.name} />
    </div>
  );
}

function CallUs() {
  const t = useTranslations();
  return (
    <div className="navbar-right">
      <div className="contact-info">
        <div className="icon">
          <span className="fas fa-phone-volume"></span>
        </div>
        <div className="content">
          <h5>{t("learn_to_drive_call_us")}</h5>
          <h4>
            <a href={`tel:${site.phone}`}>{site.phone}</a>
          </h4>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  return (
    <header className="main-header header-style-one">
      {/* Header Top */}
      <div className="header-top">
        <div className="auto-container">
          <div className="inner-container">
            <div className="left-column">
              <ul className="contact-info">
                <li>
                  <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
                    <i className="pe-7s-paper-plane"></i>
                    {site.address}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`}>
                    <i className="pe-7s-mail-open"></i>
                    {site.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${site.phone}`}>
                    <i className="pe-7s-call"></i>
                    {site.phone}
                  </a>
                </li>
                <li>
                  <i className="pe-7s-clock"></i>
                  <OpeningHours />
                </li>
              </ul>
            </div>
            <div className="right-column">
              <ul className="social-icon">
                <SocialLinks />
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Header Upper */}
      <div className="header-upper">
        <div className="auto-container">
          <div className="inner-container">
            <div className="logo-box">
              <div className="logo">
                <Logo priority />
              </div>
            </div>
            <div className="right-column">
              <div className="nav-outer">
                <MobileNavToggler />
              </div>
              <CallUs />
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Header */}
      <div className="sticky-header">
        <div className="header-upper">
          <div className="auto-container">
            <div className="inner-container">
              <div className="logo-box">
                <div className="logo">
                  <Logo />
                </div>
              </div>
              <div className="right-column">
                <div className="nav-outer">
                  <MobileNavToggler />
                  <nav className="main-menu navbar-expand-md navbar-light"></nav>
                </div>
                <CallUs />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className="mobile-menu">
        <div className="menu-backdrop"></div>
        <div className="close-btn">
          <span className="icon flaticon-remove"></span>
        </div>
        <nav className="menu-box">
          <div className="nav-logo">
            <Logo />
          </div>
          <div className="menu-outer"></div>
          <div className="social-links">
            <ul className="clearfix">
              <SocialLinks />
            </ul>
          </div>
        </nav>
      </div>

      <div className="nav-overlay">
        <div className="cursor"></div>
        <div className="cursor-follower"></div>
      </div>
    </header>
  );
}

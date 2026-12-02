import { useTranslations } from "next-intl";
import { site } from "@/content/site";
import { Link } from "@/i18n/navigation";
import { HeaderShell } from "@/components/client/HeaderShell";
import { MobileMenuButton } from "@/components/client/MobileMenuButton";
import { OpeningHours } from "@/components/ui/OpeningHours";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { ThemeImage } from "@/components/ui/ThemeImage";

// Ported from partials/header.php. The scroll and menu behaviour lives in the
// small client components HeaderShell and MobileMenuButton. The custom cursor
// (.nav-overlay) is not ported: it only served a hidden sidebar this page lacks.

function Logo({ priority = false }: { priority?: boolean }) {
  return (
    <Link href="/">
      <ThemeImage src={site.logo} alt={site.name} priority={priority} />
    </Link>
  );
}

function MobileNavToggler() {
  const t = useTranslations();
  return (
    <MobileMenuButton action="open" className="mobile-nav-toggler" label={t("open_menu")}>
      <ThemeImage src="/images/icons/icon-bar.png" alt="" />
    </MobileMenuButton>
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
  const t = useTranslations();
  return (
    <HeaderShell
      sticky={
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
      }
      after={
        <div className="mobile-menu">
          <MobileMenuButton action="close" className="menu-backdrop" />
          <MobileMenuButton action="close" className="close-btn" label={t("close_menu")}>
            <span className="icon flaticon-remove"></span>
          </MobileMenuButton>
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
      }
    >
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
    </HeaderShell>
  );
}

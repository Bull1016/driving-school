import { site, type SocialNetwork } from "@/content/site";

const networks: { network: SocialNetwork; icon: string }[] = [
  { network: "facebook", icon: "fab fa-facebook-f" },
  { network: "twitter", icon: "fab fa-twitter" },
  { network: "instagram", icon: "fab fa-instagram" },
  { network: "linkedin", icon: "fab fa-linkedin-in" },
];

/** The <li> items of partials/social.php; the parent provides the <ul>. */
export function SocialLinks() {
  return networks.map(({ network, icon }) => (
    <li key={network}>
      <a href={site.socialLinks[network]} aria-label={network}>
        <i className={icon}></i>
      </a>
    </li>
  ));
}

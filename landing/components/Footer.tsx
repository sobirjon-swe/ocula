import { Icon } from "./Icon";
import Link from "next/link";
import { getCopy, type Locale } from "@/lib/i18n";
import { getEditorialCopy } from "@/lib/editorial";
import { site } from "@/lib/site";
export function Footer({locale}:{locale:Locale}) {
  const t=getCopy(locale); const c=getEditorialCopy(locale);
  return <footer className="editorial-footer"><div className="public-shell">
    <div className="footer-top"><div className="footer-statement"><Icon name="glasses"/><p>{t.tagline}</p></div><nav aria-label={c.navigation}><h2>{c.navigation}</h2><Link href={`/${locale}/branches`}>{t.branches}<Icon name="external"/></Link><Link href={`/${locale}/prices`}>{t.prices}<Icon name="external"/></Link></nav><div className="footer-booking"><h2>{c.visit}</h2><Link className="ui-secondary" href={`/${locale}/booking`}>{t.book}<Icon name="arrow"/></Link></div></div>
    <Link className="footer-display" href={`/${locale}`} aria-label={site.name}>{site.name}<span>.</span></Link>
    <div className="footer-bottom"><p>&copy; {new Date().getFullYear()} {site.name}. {t.rights}</p><span>{c.intro}</span></div>
  </div></footer>;
}

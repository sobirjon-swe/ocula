import { Icon } from "./Icon";
import Link from "next/link";
import { getCopy, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
export function Footer({locale}:{locale:Locale}) { const t=getCopy(locale);return <footer className="site-footer public-shell"><div><Link className="footer-brand" href={`/${locale}`}><Icon name="glasses"/>{site.name}<span>.</span></Link><p>{t.tagline}</p></div><nav><Link href={`/${locale}/branches`}>{t.branches}</Link><Link href={`/${locale}/prices`}>{t.prices}</Link><Link href={`/${locale}/booking`}>{t.booking}</Link></nav><p className="copyright">&copy; {new Date().getFullYear()} {site.name}. {t.rights}</p></footer>; }

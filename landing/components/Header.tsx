import { Icon } from "./Icon";
import Link from "next/link";
import { getCopy, locales, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
export function Header({locale}: {locale:Locale}) {
  const t=getCopy(locale); const nav=[{href:"/branches",label:t.branches},{href:"/prices",label:t.prices},{href:"/booking",label:t.booking}];
  return <header className="site-header ui-glass-dark"><Link href={`/${locale}`} className="brand"><Icon className="brand-mark" name="glasses"/>{site.name}<span className="brand-period">.</span></Link><nav className="main-nav">{nav.map(item=><Link key={item.href} href={`/${locale}${item.href}`}>{item.label}</Link>)}</nav><nav aria-label={t.language} className="locale-nav">{locales.map(l=><Link key={l} href={`/${l}`} hrefLang={l} lang={l} aria-label={({"uz-latn":"O‘zbekcha","uz-cyrl":"Ўзбекча",ru:"Русский",en:"English"})[l]} aria-current={l===locale?"true":undefined}>{({"uz-latn":"UZ","uz-cyrl":"ЎЗ",ru:"RU",en:"EN"})[l]}</Link>)}</nav></header>;
}

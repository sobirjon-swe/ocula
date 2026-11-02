import { Icon } from "@/components/Icon";
import Link from "next/link";
import { pageLocale, pageMetadata } from "@/lib/locale";
import type { LocaleProps } from "@/lib/i18n";
export const generateMetadata=(props:LocaleProps)=>pageMetadata(props,"","tagline","description");

export default async function Home(props:LocaleProps) {
  const {locale,t}=await pageLocale(props);
  return <div className="public-shell home-shell">
    <section className="vision-hero">
      <div className="hero-copy">
        <h1>{t.tagline}</h1>
        <p className="hero-description">{t.description}</p>
        <div className="hero-actions"><Link href={`/${locale}/booking`} className="ui-primary">{t.book}<Icon name="external"/></Link><Link href={`/${locale}/branches`} className="hero-link">{t.viewBranches}<Icon name="arrow"/></Link></div>
      </div>
      <div className="optical-art" aria-hidden="true"><div className="optic optic-back"/><div className="optic optic-front"><div className="optic-core"/></div><div className="optic-spark"/><div className="optic-label">OPTIKA<Icon name="glasses"/></div></div>
      <div className="hero-caption"><span className="caption-dot"/>{t.rangeDescription}</div>
    </section>
    <section className="services-editorial" aria-label={t.priceTitle}>
      <Link href={`/${locale}/prices`} className="service-feature ui-glass"><span className="service-symbol" aria-hidden="true"><Icon name="eye"/></span><div><h2>{t.exam}</h2><p>{t.examDescription}</p></div><span className="service-arrow" aria-hidden="true"><Icon name="external"/></span></Link>
      <Link href={`/${locale}/branches`} className="service-feature ui-glass"><span className="service-symbol peach" aria-hidden="true"><Icon name="glasses"/></span><div><h2>{t.range}</h2><p>{t.rangeDescription}</p></div><span className="service-arrow" aria-hidden="true"><Icon name="external"/></span></Link>
      <Link href={`/${locale}/booking`} className="service-feature ui-glass"><span className="service-symbol cyan" aria-hidden="true"><Icon name="calendar"/></span><div><h2>{t.booking}</h2><p>{t.bookingDescription}</p></div><span className="service-arrow" aria-hidden="true"><Icon name="external"/></span></Link>
    </section>
    <section className="visit-banner ui-glass-dark"><div><h2>{t.viewBranches}</h2><p>{t.branchDescription}</p></div><Link className="ui-secondary" href={`/${locale}/branches`}>{t.branches}<Icon name="arrow"/></Link></section>
  </div>;
}

import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { pageLocale, pageMetadata } from "@/lib/locale";
import { getEditorialCopy } from "@/lib/editorial";
import type { LocaleProps } from "@/lib/i18n";
export const generateMetadata=(props:LocaleProps)=>pageMetadata(props,"","tagline","description");

export default async function Home(props:LocaleProps) {
  const {locale,t}=await pageLocale(props);
  const c=getEditorialCopy(locale);
  const services=[{title:t.exam,text:t.examDescription,href:'prices',icon:'eye' as const},{title:t.range,text:t.rangeDescription,href:'branches',icon:'glasses' as const},{title:t.booking,text:t.bookingDescription,href:'booking',icon:'calendar' as const}];
  return <div className="editorial-home">
    <section className="editorial-hero public-shell">
      <div className="editorial-copy">
        <h1>{c.hero}</h1>
        <p className="editorial-description">{t.description}</p>
        <div className="editorial-actions"><Link href={`/${locale}/booking`} className="ui-primary">{t.book}<Icon name="external"/></Link><Link href={`/${locale}/branches`} className="text-action">{t.branches}<Icon name="arrow"/></Link></div>
        <a href="#services" className="discover-link">{c.explore}<Icon name="arrow"/></a>
      </div>
      <figure className="eyewear-stage">
        <div className="eyewear-image"><Image src="/images/optical-editorial.png" alt="" fill preload sizes="(max-width: 760px) 100vw, 56vw"/></div>
        <div className="stage-caption"><Icon name="glasses"/><span>{c.intro}</span></div>
        <figcaption>{c.concept}</figcaption>
      </figure>
    </section>
    <section id="services" className="service-spread public-shell">
      <div className="spread-intro"><h2>{c.services}</h2><p>{c.servicesIntro}</p></div>
      <div className="service-index">{services.map(service=><Link className="service-row" href={`/${locale}/${service.href}`} key={service.href}><span className="index-icon"><Icon name={service.icon}/></span><div><h3>{service.title}</h3><p>{service.text}</p></div><Icon name="external"/></Link>)}</div>
    </section>
    <section className="care-spread public-shell">
      <div className="care-copy"><Icon name="calendar"/><h2>{c.care}</h2><p>{c.careText}</p><Link href={`/${locale}/booking`} className="ui-secondary">{t.book}<Icon name="external"/></Link></div>
      <div className="branch-invitation"><h2>{t.viewBranches}</h2><p>{t.branchDescription}</p><Link href={`/${locale}/branches`} className="text-action">{t.branches}<Icon name="arrow"/></Link><div className="branch-wordmark" aria-hidden="true"><Icon name="glasses"/>OPTIKA</div></div>
    </section>
  </div>;
}

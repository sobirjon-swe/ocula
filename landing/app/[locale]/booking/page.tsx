import { pageLocale, pageMetadata } from "@/lib/locale";
import type { LocaleProps } from "@/lib/i18n";
import { BookingForm } from "@/components/BookingForm";
import { getBranches } from "@/lib/api";

export const generateMetadata=(props:LocaleProps)=>pageMetadata(props,"/booking","booking","bookingDescription");

export default async function BookingPage(props:LocaleProps) {
  const {locale,t}=await pageLocale(props);
  const branches = await getBranches();

  return <div className="public-shell inner-page booking-layout"><div className="booking-context"><div className="page-intro"><h1>{t.booking}</h1><p>{t.bookingIntro}</p></div><div className="booking-context-art" aria-hidden="true"/></div><div className="booking-panel ui-glass"><BookingForm branches={branches} locale={locale}/></div></div>;
}

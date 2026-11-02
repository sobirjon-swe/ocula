import type { SVGProps } from "react";
type IconName = "glasses" | "arrow" | "external" | "eye" | "calendar";
export function Icon({name,...props}:{name:IconName}&SVGProps<SVGSVGElement>) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{name==="glasses"?<><circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M10 15h4M2 15l1.5-8A2 2 0 0 1 5.5 5H7m15 10-1.5-8a2 2 0 0 0-2-2H17"/></>:name==="arrow"?<path d="M5 12h14m-6-6 6 6-6 6"/>:name==="external"?<path d="M6 18 18 6M6 6h12v12"/>:name==="eye"?<><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>:<><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 11h18m-13 5h3"/></>}</svg>;
}

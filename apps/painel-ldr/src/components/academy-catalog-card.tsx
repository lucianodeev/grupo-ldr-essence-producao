type Props={subscription?:boolean;catalogKey:string;title:string;description:string;detail:string;editorial?:string|undefined;href:string;icon:string;accent:string;accessLabel:string;cta:string;badge?:string|undefined;progress?:number|undefined};
/** Shared card presentation for the public showcase and the private library. */
export function AcademyCatalogCard({subscription=true,catalogKey,title,description,detail,editorial,href,icon,accent,accessLabel,cta,badge,progress}:Props){
 return <a data-academy-key={catalogKey} data-academy-subscription={subscription} href={href} className="group flex min-h-[300px] min-w-0 flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:border-primary/60 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2">
  <div className="h-2" style={{background:accent}}/>
  <div className="flex flex-1 flex-col p-5">
   {badge&&<span className="mb-3 w-fit rounded-full bg-primary px-2.5 py-1 text-[9px] font-black uppercase tracking-[.08em] text-primary-foreground">{badge}</span>}
   <div className="flex items-start justify-between gap-3"><span aria-hidden="true" className="text-3xl">{icon}</span><span className="min-w-0 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold text-accent-foreground">{detail}</span></div>
   <h3 className="mt-4 text-lg font-extrabold leading-snug tracking-tight text-foreground">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
   {editorial&&<p className="mt-3 text-xs leading-5 text-muted-foreground">{editorial}</p>}
   {progress!==undefined&&<p className="mt-3 text-sm text-muted-foreground">{progress}%</p>}
   <div className="mt-auto pt-5"><p className="text-sm font-black text-foreground">{accessLabel}</p><span className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-primary px-4 py-3 text-xs font-black text-primary-foreground">{cta} →</span></div>
  </div>
 </a>;
}

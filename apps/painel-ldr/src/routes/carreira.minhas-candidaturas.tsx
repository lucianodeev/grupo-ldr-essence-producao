import { useEffect,useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BriefcaseBusiness,Clock3 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { academicLoginHref } from "@/lib/academic-login-return";
import { LanguageSelect,useI18n } from "@/lib/i18n";
export const Route=createFileRoute("/carreira/minhas-candidaturas")({component:Mine});
const C={pt:{title:"Minhas candidaturas",empty:"Você ainda não possui candidaturas.",applied:"Candidatura enviada",updated:"Última atualização",new:"Recebida",review:"Em análise",interview:"Entrevista",final:"Etapa final",selected:"Selecionado",not_selected:"Não selecionado",withdrawn:"Desistência registrada",withdraw:"Retirar candidatura",withdrawing:"Processando...",withdrawError:"Não foi possível retirar a candidatura."},en:{title:"My applications",empty:"You have no applications yet.",applied:"Application submitted",updated:"Last update",new:"Received",review:"Under review",interview:"Interview",final:"Final stage",selected:"Selected",not_selected:"Not selected",withdrawn:"Withdrawn",withdraw:"Withdraw application",withdrawing:"Processing...",withdrawError:"Unable to withdraw application."},fr:{title:"Mes candidatures",empty:"Vous n’avez pas encore de candidature.",applied:"Candidature envoyée",updated:"Dernière mise à jour",new:"Reçue",review:"En analyse",interview:"Entretien",final:"Étape finale",selected:"Sélectionné",not_selected:"Non sélectionné",withdrawn:"Retrait enregistré",withdraw:"Retirer ma candidature",withdrawing:"Traitement...",withdrawError:"Impossible de retirer la candidature."},es:{title:"Mis candidaturas",empty:"Aún no tienes candidaturas.",applied:"Candidatura enviada",updated:"Última actualización",new:"Recibida",review:"En revisión",interview:"Entrevista",final:"Etapa final",selected:"Seleccionado",not_selected:"No seleccionado",withdrawn:"Retirada registrada",withdraw:"Retirar candidatura",withdrawing:"Procesando...",withdrawError:"No fue posible retirar la candidatura."}} as const;
const ACCESS_COPY = {
  pt: { signIn: "Entrar para ver minhas candidaturas", loadError: "Não foi possível carregar as candidaturas.", loading: "Carregando candidaturas…" },
  en: { signIn: "Sign in to view my applications", loadError: "Your applications couldn’t load.", loading: "Loading applications…" },
  fr: { signIn: "Se connecter pour voir mes candidatures", loadError: "Impossible de charger les candidatures.", loading: "Chargement des candidatures…" },
  es: { signIn: "Inicia sesión para ver tus candidaturas", loadError: "No se pudieron cargar las candidaturas.", loading: "Cargando candidaturas…" },
} as const;

function Mine(){const{locale}=useI18n();const t=C[locale];const accessCopy = ACCESS_COPY[locale];
const [rows, setRows] = useState<any[]>([]);
const [busy, setBusy] = useState<string>();
const [error, setError] = useState(false);
const [access, setAccess] = useState<"loading" | "guest" | "ready" | "failed">("loading");

async function load() {
  try {
    const { data: auth } = await supabase.auth.getSession();
    if (!auth.session) { setAccess("guest"); return; }
    const { data, error: loadError } = await supabase.rpc("career_my_applications" as never) as any;
    if (loadError) throw loadError;
    setRows([...(data ?? [])].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));
    setAccess("ready");
  } catch {
    setAccess("failed");
  }
}

useEffect(() => { void load(); }, []);

async function withdraw(id: string) {
  setBusy(id);
  setError(false);
  try {
    const { error: withdrawError } = await supabase.rpc("career_withdraw_application" as never, { p_application_id: id } as never) as any;
    if (withdrawError) throw withdrawError;
    await load();
  } catch {
    setError(true);
  } finally {
    setBusy(undefined);
  }
}
return <main className="min-h-screen bg-slate-50"><div className="mx-auto max-w-4xl px-5 py-10"><div className="flex items-start justify-between"><h1 className="flex gap-3 text-3xl font-bold text-[#07345b]"><BriefcaseBusiness/>{t.title}</h1><LanguageSelect/></div>{error&&<p role="alert" className="mt-4 rounded-xl bg-white p-3 text-sm">{t.withdrawError}</p>}<div className="mt-8 grid gap-4">{access==="loading"&&<p role="status">{accessCopy.loading}</p>}{access==="guest"&&<a href={academicLoginHref("/carreira/minhas-candidaturas")} className="ldr-home-button ldr-home-button-primary justify-self-start">{accessCopy.signIn}</a>}{access==="failed"&&<p role="alert">{accessCopy.loadError}</p>}{access==="ready"&&rows.length===0&&<p className="rounded-2xl bg-white p-6">{t.empty}</p>}{access==="ready"&&rows.map(r=><article key={r.id} className="rounded-2xl bg-white p-6 shadow-sm"><div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start"><div><h2 className="text-xl font-bold text-[#07345b]">{r.title}</h2><p className="mt-1 text-slate-600">{r.company_name}</p></div><span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold">{(t as any)[r.application_stage]??r.application_stage}</span></div><div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-500"><span>{t.applied}: {new Date(r.created_at).toLocaleDateString()}</span>{r.updated_at&&<span className="flex items-center gap-1"><Clock3 size={15}/>{t.updated}: {new Date(r.updated_at).toLocaleDateString()}</span>}</div>{r.application_stage!=="withdrawn"&&r.application_stage!=="selected"&&r.application_stage!=="not_selected"&&<button disabled={busy===r.id} onClick={()=>void withdraw(r.id)} className="mt-4 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50">{busy===r.id?t.withdrawing:t.withdraw}</button>}</article>)}</div></div></main>}

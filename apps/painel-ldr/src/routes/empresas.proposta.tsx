import { Link, createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { EnterprisePage } from "@/components/enterprise-page";
import { submitEcosystemSupport } from "@/lib/ecosystem-support.functions";
import { COMMERCIAL_INTERESTS, COMMERCIAL_SOLUTIONS, commercialProtocol, commercialSupportPayload } from "@/lib/commercial-request";
import { useI18n } from "@/lib/i18n";

const proposalCopy = {
  pt: {
    title: "Solicitar proposta empresarial", intro: "Conte-nos o que a sua organização precisa.",
    organization: "Organização", name: "Nome de contacto", email: "E-mail profissional",
    interest: "Tipo de pedido", solution: "Solução de interesse", message: "Como podemos ajudar?",
    help: "Inclua objetivos, dimensão da equipa e prazo desejado. Evite incluir dados sensíveis.",
    consent: "Autorizo o uso destes dados para analisar e responder a este pedido.",
    submit: "Enviar pedido", sending: "A enviar…", success: "Pedido recebido",
    error: "Não foi possível confirmar o pedido. Verifique os campos e tente novamente.",
    next: "O próximo passo", follow: "Acompanhar minhas propostas",
    terms: "O pedido é gratuito. Se houver proposta, você poderá consultar o preço e as condições antes de qualquer pagamento.",
  },
  en: {
    title: "Request a business proposal", intro: "Tell us what your organization needs.",
    organization: "Organization", name: "Contact name", email: "Work email",
    interest: "Request type", solution: "Service of interest", message: "How can we help?",
    help: "Include your goals, team size and preferred timeline. Avoid including sensitive information.",
    consent: "I consent to my data being used to review and respond to this request.",
    submit: "Send request", sending: "Sending…", success: "Request received",
    error: "We could not confirm your request. Check the fields and try again.",
    next: "What happens next", follow: "Track my proposals",
    terms: "Submitting a request is free. If you receive a proposal, you can review its price and terms before paying.",
  },
  fr: {
    title: "Demander une proposition commerciale", intro: "Décrivez les besoins de votre organisation.",
    organization: "Organisation", name: "Nom du contact", email: "E-mail professionnel",
    interest: "Type de demande", solution: "Service souhaité", message: "Comment pouvons-nous vous aider ?",
    help: "Précisez vos objectifs, la taille de votre équipe et le délai souhaité. Évitez les données sensibles.",
    consent: "J’autorise l’utilisation de ces données pour examiner ma demande et y répondre.",
    submit: "Envoyer la demande", sending: "Envoi en cours…", success: "Demande reçue",
    error: "Votre demande n’a pas pu être confirmée. Vérifiez les champs et réessayez.",
    next: "La prochaine étape", follow: "Suivre mes propositions",
    terms: "La demande est gratuite. Si vous recevez une proposition, vous pourrez consulter le prix et les conditions avant tout paiement.",
  },
  es: {
    title: "Solicitar una propuesta empresarial", intro: "Cuéntanos qué necesita tu organización.",
    organization: "Organización", name: "Nombre de contacto", email: "Correo profesional",
    interest: "Tipo de solicitud", solution: "Servicio de interés", message: "¿Cómo podemos ayudarte?",
    help: "Incluye tus objetivos, el tamaño del equipo y el plazo deseado. Evita incluir datos sensibles.",
    consent: "Autorizo el uso de estos datos para evaluar y responder a esta solicitud.",
    submit: "Enviar solicitud", sending: "Enviando…", success: "Solicitud recibida",
    error: "No se pudo confirmar la solicitud. Revisa los campos y vuelve a intentarlo.",
    next: "El siguiente paso", follow: "Consultar mis propuestas",
    terms: "La solicitud es gratuita. Si recibes una propuesta, podrás revisar el precio y las condiciones antes de pagar.",
  },
} as const;

const optionLabels = {
  en: {
    interests: ["Hire services", "Request a demo", "Institutional partnership", "Module licensing", "Asset acquisition"],
    solutions: ["Strategic consulting", "Technology, AI and automation", "Professional mentoring", "Recruitment and selection", "Employee onboarding", "HR consulting", "Talent development", "People management", "Corporate training", "Employability and career", "Workplace well-being", "Academic Network", "LDR ONE", "Tailored solutions"],
  },
  fr: {
    interests: ["Commander un service", "Demander une démonstration", "Partenariat institutionnel", "Licence de modules", "Acquisition d’actifs"],
    solutions: ["Conseil stratégique", "Technologie, IA et automatisation", "Mentorat professionnel", "Recrutement et sélection", "Intégration des collaborateurs", "Conseil RH", "Développement des talents", "Gestion des équipes", "Formation en entreprise", "Employabilité et carrière", "Bien-être au travail", "Réseau académique", "LDR ONE", "Solutions sur mesure"],
  },
  es: {
    interests: ["Contratar servicios", "Solicitar una demostración", "Alianza institucional", "Licencias de módulos", "Adquisición de activos"],
    solutions: ["Consultoría estratégica", "Tecnología, IA y automatización", "Mentoría profesional", "Reclutamiento y selección", "Integración de nuevos empleados", "Consultoría de recursos humanos", "Desarrollo del talento", "Gestión de personas", "Formación empresarial", "Empleabilidad y carrera", "Bienestar laboral", "Red Académica", "LDR ONE", "Soluciones personalizadas"],
  },
} as const;

type ProposalSearch = { solution?: (typeof COMMERCIAL_SOLUTIONS)[number]; source?: "integracao-colaboradores" };
export const Route = createFileRoute("/empresas/proposta")({validateSearch:(search:Record<string,unknown>):ProposalSearch=>{const solution=COMMERCIAL_SOLUTIONS.find(value=>value===search["solution"]);return {...(solution?{solution}:{}),...(search["source"]==="integracao-colaboradores"?{source:"integracao-colaboradores" as const}:{})}},head:()=>({meta:[{title:"Proposta empresarial | Ecossistema LDR"}],links:[{rel:"canonical",href:"https://ldrecossistema.online/empresas/proposta"}]}),component:Proposal});
function Proposal(){
  const search=Route.useSearch();
  const { locale } = useI18n();
  const copy = proposalCopy[locale];
  const labels = locale === "pt" ? undefined : optionLabels[locale];
  const send=useServerFn(submitEcosystemSupport);
  const [sending,setSending]=useState(false),[protocol,setProtocol]=useState(""),[error,setError]=useState("");
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();if(sending||protocol)return;
    const form=new FormData(event.currentTarget);setSending(true);setError("");
    try{const payload=commercialSupportPayload({source:form.get("solution")==="Integração de novos colaboradores"?search.source:undefined,organization:form.get("organization"),name:form.get("name"),email:form.get("email"),interest:form.get("interest"),solution:form.get("solution"),message:form.get("message"),consent:form.get("consent")==="on",language:locale,website:form.get("website")||""});setProtocol(commercialProtocol(await send({data:payload})));}
    catch{setError(copy.error);}finally{setSending(false);}
  }
  const field="mt-2 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#866a3c]";
  return <EnterprisePage title={copy.title} intro={copy.intro}>
    <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"><section aria-label={copy.title} className="rounded-3xl border border-[#d8c9a9] bg-white p-5 sm:p-8">
      {protocol?<div role="status"><h2 className="font-serif text-3xl">{copy.success}</h2><p className="mt-4"><strong className="break-all">{protocol}</strong></p><p className="mt-3">{copy.terms}</p><Link to="/cliente/propostas" className="mt-6 inline-block font-bold underline">{copy.follow}</Link></div>:<form onSubmit={submit} className="grid gap-5" aria-busy={sending}>
        <div className="grid gap-5 sm:grid-cols-2"><label>{copy.organization}<input name="organization" required minLength={2} maxLength={160} autoComplete="organization" className={field}/></label><label>{copy.name}<input name="name" required minLength={2} maxLength={120} autoComplete="name" className={field}/></label></div>
        <label>{copy.email}<input name="email" type="email" required maxLength={254} autoComplete="email" className={field}/></label>
        <label>{copy.interest}<select name="interest" className={field}>{COMMERCIAL_INTERESTS.map((value, index)=><option key={value} value={value}>{labels?.interests[index] ?? value}</option>)}</select></label>
        <label>{copy.solution}<select name="solution" defaultValue={search.solution ?? "Soluções personalizadas"} className={field}>{COMMERCIAL_SOLUTIONS.map((value, index)=><option key={value} value={value}>{labels?.solutions[index] ?? value}</option>)}</select></label>
        <label>{copy.message}<textarea name="message" required minLength={5} maxLength={3000} rows={6} className={field} aria-describedby="commercial-data-help"/></label>
        <p id="commercial-data-help" className="text-sm leading-6 text-slate-600">{copy.help}</p>
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true"/>
        <label className="flex items-start gap-3 text-sm leading-6"><input name="consent" type="checkbox" required className="mt-1 h-5 w-5 shrink-0"/>{copy.consent}</label>
        {error&&<p role="alert" className="text-sm font-semibold text-red-800">{error}</p>}
        <button disabled={sending} className="min-h-12 rounded-xl bg-[#12233a] px-6 py-3 font-bold text-white disabled:opacity-60">{sending ? copy.sending : copy.submit}</button>
      </form>}
    </section><aside className="space-y-5 text-sm leading-7 text-slate-600"><h2 className="font-serif text-2xl font-bold text-[#12233a]">{copy.next}</h2><p>{copy.terms}</p></aside></div>
  </EnterprisePage>;
}

import { Link, createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { listMyQuotes, acceptMyQuote } from "@/lib/enterprise-quotes.functions";
import { formatMoney, orderStatusLabel } from "@/lib/central";

import { useI18n } from "@/lib/i18n";

const COPY = {
  "pt": {
    "title": "Minhas propostas",
    "intro": "Propostas aprovadas para o mesmo e-mail da sua conta. Confira o âmbito, valor, moeda e validade. Solicitar um orçamento é gratuito.",
    "loading": "Carregando…",
    "loadError": "Não foi possível carregar as propostas.",
    "retry": "Tentar novamente",
    "expiry": "Validade",
    "payment": "Pagamento",
    "order": "Pedido",
    "sessions": "Sessões: {count}. Após a confirmação do pagamento, solicite um horário na sua agenda.",
    "delivery": "Após a confirmação do pagamento, acompanhe a execução e os materiais em Meus pedidos.",
    "terms": "Li e aceito o âmbito, o valor total, a moeda e as condições desta proposta.",
    "pay": "Aceitar e continuar para pagamento",
    "expired": "Proposta expirada. Solicite uma atualização à equipe pelo suporte.",
    "track": "Acompanhar pedido",
    "empty": "Ainda não há propostas aprovadas para este e-mail.",
    "payError": "Pagamento indisponível ou validade encerrada. Atualize a página e tente novamente na mesma proposta, ou fale com a equipe.",
    "support": "Falar com a equipe"
  },
  "en": {
    "title": "My proposals",
    "intro": "Review approved proposals for your account email. Check the scope, amount, currency and expiry date. Requesting a quote is free.",
    "loading": "Loading…",
    "loadError": "We could not load your proposals.",
    "retry": "Try again",
    "expiry": "Valid until",
    "payment": "Payment",
    "order": "Order",
    "sessions": "Sessions: {count}. Once payment is confirmed, request a time in your schedule.",
    "delivery": "Once payment is confirmed, track the work and materials in My orders.",
    "terms": "I have read and accept the scope, total amount, currency and terms of this proposal.",
    "pay": "Accept and continue to payment",
    "expired": "This proposal has expired. Contact support for an updated proposal.",
    "track": "Track order",
    "empty": "There are no approved proposals for this email yet.",
    "payError": "Payment is unavailable or the proposal has expired. Refresh and retry the same proposal, or contact support.",
    "support": "Contact support"
  },
  "fr": {
    "title": "Mes propositions",
    "intro": "Consultez les propositions approuvées pour votre adresse e-mail. Vérifiez le périmètre, le montant, la devise et la date de validité. La demande est gratuite.",
    "loading": "Chargement…",
    "loadError": "Impossible de charger vos propositions.",
    "retry": "Réessayer",
    "expiry": "Valable jusqu’au",
    "payment": "Paiement",
    "order": "Commande",
    "sessions": "Séances : {count}. Après confirmation du paiement, demandez un créneau dans votre agenda.",
    "delivery": "Après confirmation du paiement, suivez le travail et les documents dans Mes commandes.",
    "terms": "J’ai lu et j’accepte le périmètre, le montant total, la devise et les conditions de cette proposition.",
    "pay": "Accepter et passer au paiement",
    "expired": "Cette proposition a expiré. Contactez l’assistance pour demander une mise à jour.",
    "track": "Suivre la commande",
    "empty": "Aucune proposition approuvée pour cette adresse e-mail.",
    "payError": "Le paiement est indisponible ou la proposition a expiré. Actualisez la page et réessayez, ou contactez l’assistance.",
    "support": "Contacter l’équipe"
  },
  "es": {
    "title": "Mis propuestas",
    "intro": "Consulta las propuestas aprobadas para el correo de tu cuenta. Revisa el alcance, el importe, la moneda y la fecha de validez. Solicitar un presupuesto es gratis.",
    "loading": "Cargando…",
    "loadError": "No se pudieron cargar tus propuestas.",
    "retry": "Volver a intentar",
    "expiry": "Válida hasta",
    "payment": "Pago",
    "order": "Pedido",
    "sessions": "Sesiones: {count}. Tras confirmarse el pago, solicita un horario en tu agenda.",
    "delivery": "Tras confirmarse el pago, sigue el trabajo y los materiales en Mis pedidos.",
    "terms": "He leído y acepto el alcance, el importe total, la moneda y las condiciones de esta propuesta.",
    "pay": "Aceptar y continuar al pago",
    "expired": "La propuesta ha caducado. Contacta con el equipo para solicitar una actualización.",
    "track": "Seguir el pedido",
    "empty": "Todavía no hay propuestas aprobadas para este correo.",
    "payError": "El pago no está disponible o la propuesta ha caducado. Actualiza la página e inténtalo de nuevo, o contacta con el equipo.",
    "support": "Contactar con el equipo"
  }
} as const;

export const Route = createFileRoute("/_clientarea/cliente/propostas")({
  head: () => ({ meta: [{ title: "Minhas propostas — Ecossistema LDR" }, { name: "robots", content: "noindex,nofollow" }] }),
  component: Proposals,
});
function Proposals() {
  const { locale } = useI18n();
  const t = COPY[locale];
  const list = useServerFn(listMyQuotes), accept = useServerFn(acceptMyQuote);
  const [accepted, setAccepted] = useState<Record<string, boolean>>({});
  const query = useQuery({ queryKey: ["my-enterprise-quotes"], queryFn: () => list(), refetchInterval: 15000 });
  const payment = useMutation({ mutationFn: accept, onSuccess: result => { window.location.assign(result.url); } });
  return <div className="mx-auto max-w-4xl">
    <h1 className="font-serif text-3xl">{t.title}</h1>
    <p className="mt-3 text-sm leading-6 text-muted-foreground">{t.intro}</p>
    {query.isLoading ? <p role="status" className="mt-6">{t.loading}</p> : query.isError ? <p role="alert" className="mt-6">{t.loadError} <button className="underline" onClick={() => void query.refetch()}>{t.retry}</button></p> : <ul className="mt-6 space-y-5">{query.data?.map((quote: any) => {
      const expired = quote.expiresAt * 1000 <= Date.now();
      const payable = !expired && quote.status !== "cancelado" && quote.paymentStatus === "pendente";
      return <li key={quote.id} id={`proposta-${quote.id}`} className="s8-card min-w-0 scroll-mt-24 space-y-4">
        <div><p className="text-xs font-bold text-muted-foreground">{quote.number}</p><h2 className="mt-2 font-serif text-2xl">{quote.title}</h2></div>
        <p className="text-xl font-bold">{formatMoney(quote.amountCents, quote.currency, locale)}</p>
        <p className="whitespace-pre-wrap text-sm leading-7">{quote.scope}</p>
        <p className="text-sm">{t.expiry}: {new Date(quote.expiresAt * 1000).toLocaleString(locale)} · {t.payment}: {orderStatusLabel(quote.paymentStatus, locale)} · {t.order}: {orderStatusLabel(quote.status, locale)}</p>
        <p className="text-sm">{quote.sessions > 0 ? t.sessions.replace("{count}", String(quote.sessions)) : t.delivery}</p>
        {payable && <><label className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0" checked={accepted[quote.id] ?? false} onChange={event => setAccepted({ ...accepted, [quote.id]: event.target.checked })} />{t.terms}</label>
          <button disabled={!accepted[quote.id] || payment.isPending} onClick={() => payment.mutate({ data: { id: quote.id, accepted: true } })} className="min-h-12 w-full rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground disabled:opacity-50">{t.pay}</button></>}
        {expired && quote.paymentStatus === "pendente" && <p className="text-sm">{t.expired}</p>}
        {quote.state === "accepted" && <Link to="/cliente/pedido/$orderId" params={{ orderId: quote.id }} className="inline-flex min-h-11 items-center font-bold underline">{t.track}</Link>}
      </li>;
    })}</ul>}
    {query.data?.length === 0 && <p className="mt-6">{t.empty}</p>}
    {payment.isError && <p role="alert" className="mt-4 text-red-800">{t.payError}</p>}
    <Link to="/falar-com-ecossistema" className="mt-6 inline-flex min-h-11 items-center font-bold underline">{t.support}</Link>
  </div>;
}

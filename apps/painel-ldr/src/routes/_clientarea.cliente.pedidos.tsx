import { Link, createFileRoute } from "@tanstack/react-router";

import { EmptyState, PageHeader, StatusBadge } from "@/components/central/ui";
import {
  ORDER_STATUSES,
  PAYMENT_STATUSES,
  SERVICE_TYPES,
  formatDate,
  formatMoney,
  labelOf,
  toneOf,
  orderStatusLabel,
} from "@/lib/central";
import { ClientBriefs } from "@/features/feira360/journeys";
import { useI18n } from "@/lib/i18n";
import { useClientOverview } from "@/lib/client-portal-data";

const COPY = {
  "pt": {
    "title": "Meus pedidos",
    "intro": "Todos os serviços contratados com a LDR.",
    "loading": "Carregando…",
    "due": "Prazo",
    "amount": "Valor",
    "empty": "Nenhum pedido",
    "emptyText": "Assim que um pedido for registrado pela nossa equipe, ele aparecerá aqui."
  },
  "en": {
    "title": "My orders",
    "intro": "All services booked with LDR.",
    "loading": "Loading…",
    "due": "Due date",
    "amount": "Amount",
    "empty": "No orders",
    "emptyText": "Once our team registers an order, it will appear here."
  },
  "fr": {
    "title": "Mes commandes",
    "intro": "Tous les services commandés auprès de LDR.",
    "loading": "Chargement…",
    "due": "Échéance",
    "amount": "Montant",
    "empty": "Aucune commande",
    "emptyText": "Votre commande apparaîtra ici dès son enregistrement par notre équipe."
  },
  "es": {
    "title": "Mis pedidos",
    "intro": "Todos los servicios contratados con LDR.",
    "loading": "Cargando…",
    "due": "Fecha límite",
    "amount": "Importe",
    "empty": "No hay pedidos",
    "emptyText": "Tu pedido aparecerá aquí cuando nuestro equipo lo registre."
  }
} as const;

export const Route = createFileRoute("/_clientarea/cliente/pedidos")({
  head: () => ({
    meta: [
      { title: "Meus pedidos — Grupo LDR Essence" },
      { name: "description", content: "Acompanhe o andamento de todos os seus pedidos." },
      { property: "og:title", content: "Meus pedidos — Grupo LDR Essence" },
      { property: "og:description", content: "Status, prazos e entregas dos seus pedidos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ClientOrders,
});

function ClientOrders() {
  const { locale } = useI18n();
  const t = COPY[locale];
  const { data, isLoading } = useClientOverview();
  if (isLoading) return <p className="text-sm text-muted-foreground">{t.loading}</p>;

  const orders = data?.orders ?? [];

  return (
    <div>
      <PageHeader title={t.title} subtitle={t.intro} />
      <ClientBriefs />
      {orders.length ? (
        <ul className="grid gap-3">
          {orders.map((o) => (
            <li key={o.id}>
              <Link
                to="/cliente/pedido/$orderId"
                params={{ orderId: o.id }}
                className="s8-card block hover:bg-accent"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-lg">{o.title}</h2>
                    <p className="text-xs text-muted-foreground">
                      {o.order_number} · {labelOf(SERVICE_TYPES, o.service_type)} ·{" "}
                      {formatDate(o.created_at)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <StatusBadge tone={toneOf(ORDER_STATUSES, o.status)}>
                      {orderStatusLabel(o.status, locale)}
                    </StatusBadge>
                    <StatusBadge tone={toneOf(PAYMENT_STATUSES, o.payment_status)}>
                      {orderStatusLabel(o.payment_status, locale)}
                    </StatusBadge>
                  </div>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {t.due}: {formatDate(o.due_date)} · {t.amount}:{" "}
                  {formatMoney(o.amount_cents, o.currency, locale)}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title={t.empty}
          description={t.emptyText}
        />
      )}
    </div>
  );
}

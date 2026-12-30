export const ACADEMIC_RETURN_COOKIE = "ldr_academic_return_to";
export const ACADEMY_ORIGIN = "https://ldr-ecossistema-validacao.onrender.com";

// The return target is navigation state only. It never grants access.
export function academicReturnPath(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 2048 || !value.startsWith("/") || /[\\\r\n]/.test(value)) return null;
  try {
    const url = new URL(value, ACADEMY_ORIGIN);
    if (url.origin !== ACADEMY_ORIGIN) return null;
    const libraryReturn = url.pathname === "/cliente/biblioteca" || /^\/cliente\/(?:ebooks|biblioteca)\/ebook_(?:falar_com_quem_feriu|da_pobreza_ao_primeiro_contrato)$/.test(url.pathname);
    const trainingReturn =
      /^\/cliente\/cursos\/(?:assinatura\/[a-z0-9-]{1,100}|frances-negocios-a1|organizar-carreira|primeiros-socorros)$/.test(url.pathname) ||
      /^\/cliente\/treinamentos\/(?:formacao-profissional\/[a-z0-9-]{1,100}|psicanalise(?:-internacional)?|do-mamao-ao-negocio|ia-negocios-carreira|lideranca-gestao(?:-pessoas)?|massoterapia|mentoria-carreira|negocio-24-horas|terapia-breve-psicanalitica|tricologia-terapia-capilar)$/.test(url.pathname) ||
      url.pathname === "/cliente/formacoes/gestao-pessoas-rh" ||
      url.pathname === "/cliente/psicanalista-alta-performance";
    const careerReturn = url.pathname === "/carreira/minhas-candidaturas" || url.pathname === "/carreira/profissional" || url.pathname === "/carreira/minha-jornada" || url.pathname === "/carreira/meu-desenvolvimento" || url.pathname === "/carreira/meu-futuro" || url.pathname === "/carreira/passaporte" || url.pathname === "/carreira/oportunidades-para-mim";
    const serviceReturn = ["/cliente/contratar", "/cliente/propostas"].includes(url.pathname);
    const feiraReturn = url.pathname === "/feira360" || /^\/feira360\/(?:parceiro|p\/[a-z0-9-]{1,64}\/s\/[a-z0-9-]{1,64})$/.test(url.pathname);
    if (!feiraReturn && !libraryReturn && !trainingReturn && !careerReturn && !serviceReturn && url.pathname !== "/ldr-pass" && url.pathname !== "/cliente/rede-academica" && !url.pathname.startsWith("/cliente/rede-academica/")) return null;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return null;
  }
}

export function academicLoginHref(value: unknown): string {
  const next = academicReturnPath(value);
  return next ? `/cliente/login?next=${encodeURIComponent(next)}` : "/cliente/login";
}

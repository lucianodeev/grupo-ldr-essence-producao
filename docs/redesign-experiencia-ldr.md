# Redesign da experiência LDR

## Cobertura da revisão

| Área | Alteração nesta revisão | Validação |
|---|---|---|
| Página inicial | Navegação por objetivo, novo destaque visual e acesso direto ao catálogo, à carreira e às empresas | Percurso público nas quatro línguas e em 390 e 1280 px |
| Academy e biblioteca | Identidade compartilhada dos cartões, pesquisa identificada, filtros com estado acessível e mensagem de busca vazia | Catálogo público e testes de regressão da biblioteca |
| Psicanálise | Ação direta de matrícula gratuita com preço opcional do certificado separado | Página pública e retorno ao login no ambiente de teste |
| Central Empresas | Início, serviços, Academy empresarial, LDR ONE e integração de colaboradores nos quatro idiomas, incluindo o checklist editável | Navegação até a proposta com seleção do serviço e verificação em 390 e 1280 px |
| Carreira, Feira 360 e mapa | Base visual alinhada e caminhos existentes preservados | Carregamento e adaptação ao celular e ao desktop |
| Minha Área | Estilos compartilhados, menu acessível e continuidade de estudo em destaque | Login preserva a página de cursos, formações e perfil profissional |
| Rede de Profissionais | Mensagem localizada quando o diretório está indisponível | A página permanece acessível mesmo sem conexão aos dados |
| Human Room | Entrada com navegação nos quatro idiomas, link de perfil e estado de indisponibilidade das salas | Verificação da página de entrada no celular e no desktop |
| Demais cursos, módulos e painéis | Recebem os estilos semânticos compartilhados onde já usam os tokens do tema | A revisão individual e as traduções restantes seguem pendentes |

Os valores, regras de elegibilidade, checkouts, dados e rotas existentes são preservados. Os testes usam dados sintéticos e o ambiente de teste. A integração em produção depende da aprovação do PR.

## Verificação

Execute da raiz do repositório, após instalar as dependências.

```sh
npm --prefix apps/painel-ldr run typecheck
npm --prefix apps/painel-ldr run test:regressions
npm --prefix apps/painel-ldr run build:render
npm --prefix apps/painel-ldr run test:enterprise-http
```

O workflow Enterprise commercial safe checks cobre as verificações de navegador, formulário empresarial e sessão com Supabase isolado. O workflow Academy reading browser checks cobre a leitura e o progresso.

O [teste de certificado no Stripe](https://github.com/lucianodeev/grupo-ldr-essence-producao/actions/runs/52378642185) recupera um pagamento concluído no ambiente de teste e valida o evento pelo webhook da aplicação.

## Revisão de rotas internas

A varredura no Chromium abriu 281 endereços em 390 e 1280 px, incluindo exemplos de rotas dinâmicas. A repetição após as correções registrou zero respostas 5xx, exceções JavaScript não tratadas e transbordamentos horizontais nas duas larguras. A sessão de visitante verificou a navegação pública, redirecionamentos para login e estados indisponíveis. O teste direcionado cobriu o cadastro profissional, candidaturas, o perfil indisponível, a prévia editorial, a segurança do Human Room, a navegação da Imprensa e a tela de endereço inexistente.

A cobertura de visitante não valida as operações de todos os perfis autenticados. A tradução integral dos textos editoriais e dos conteúdos das aulas continua pendente.

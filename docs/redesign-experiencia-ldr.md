# Redesign da experiência LDR

## Cobertura da revisão

| Área | Alteração nesta revisão | Validação |
|---|---|---|
| Página inicial | Navegação por objetivo, novo destaque visual e acesso direto ao catálogo, à carreira e às empresas | Percurso público nas quatro línguas e em 390 e 1280 px |
| Academy e biblioteca | Identidade compartilhada dos cartões, pesquisa identificada, filtros com estado acessível e mensagem de busca vazia | Catálogo público e testes de regressão da biblioteca |
| Psicanálise | Ação direta de matrícula gratuita com preço opcional do certificado separado | Página pública e retorno ao login no ambiente de teste |
| Central Empresas | Cabeçalho, destaque, cartões de oferta e página inicial nos quatro idiomas | Navegação até a proposta e preservação do serviço escolhido |
| Carreira, Feira 360 e mapa | Base visual alinhada e caminhos existentes preservados | Carregamento e adaptação ao celular e ao desktop |
| Minha Área | Estilos compartilhados, menu acessível e continuidade de estudo em destaque | Testes de login, titularidade e progresso existentes |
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

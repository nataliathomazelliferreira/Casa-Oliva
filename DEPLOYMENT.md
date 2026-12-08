# Publicação da Casa Oliva

A Etapa 10.1 prepara um Worker estático para a Casa Oliva. A conexão do GitHub e a primeira publicação aguardam autorização.

## Arquitetura

O Vite gera `dist/` com a base padrão `/`. O Worker `casa-oliva` serve o diretório na raiz do subdomínio `workers.dev`, com data de compatibilidade `2026-12-08`. O `wrangler.jsonc` define a configuração de Static Assets. Todo o comportamento da página é executado no navegador. As seções usam fragmentos como `#cardapio` e `#reservas`. Caminhos inexistentes recebem 404, pois a navegação dispensa fallback SPA. [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)

A preparação local usa Node.js **26.13.1**, npm **11.20.0** e Wrangler **4.171.1**. O Wrangler é uma dependência de desenvolvimento fixada no lockfile.

## Verificação local

```sh
npm ci
npm run build
npm run lint
npm audit
npm run preview
```

Para validar a configuração Wrangler localmente depois do build, execute `npx --no-install wrangler deploy --dry-run`. O comando manual de publicação, reservado para depois da autorização, é `npm run deploy`, que recompila `dist/` e invoca Wrangler.

## Configuração no Cloudflare Workers Builds

Após a autorização e com a configuração desta etapa presente no GitHub, abra **Workers & Pages → Create application → GitHub**, autorize o acesso ao repositório selecionado e importe **nataliathomazelliferreira/Casa-Oliva**. Preencha os valores abaixo e revise antes de selecionar **Save and Deploy**, pois essa ação inicia a primeira publicação. Em um Worker já existente com o mesmo nome, use **Settings → Builds → Connect**. [Integração Git do Cloudflare](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/)

| Campo | Valor |
| --- | --- |
| Worker name | `casa-oliva` |
| Git repository | `nataliathomazelliferreira/Casa-Oliva` |
| Production branch | `main` |
| Root directory | Raiz do repositório (`/` no painel) |
| Build command | `npm ci && npm run build` |
| Deploy command | `npx --no-install wrangler deploy` |
| Static assets | `./dist`, definido em `wrangler.jsonc` |
| Build variable | `NODE_VERSION=26.13.1` |
| Build variable | `SKIP_DEPENDENCY_INSTALL=true` |
| Preview builds de outras branches | Desativados na configuração inicial |
| Domínio | Subdomínio `workers.dev` da conta |

A instalação explícita usa o lockfile uma vez no comando de build. A etapa de deploy consome os arquivos já gerados. A aplicação dispensa segredos próprios. A integração utiliza as permissões concedidas no painel. [Configuração do Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) · [Imagem de build](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/)

## Atualizações e rollback

Quando a integração estiver ativa, envios autorizados a `main` disparam build e deploy. Confira o histórico em **Deployments**. Em caso de regressão após uma atualização, escolha uma versão estável em **Deployments → menu da versão → Rollback**. A operação restaura a versão no Cloudflare e não altera o Git. Corrija a origem antes de enviar a próxima atualização, para que o build automático não republique a regressão. Confirme a página e os recursos após a propagação. O primeiro deploy ainda não terá uma versão anterior para restaurar. [Rollback no Cloudflare](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)

## URL pública, compartilhamento e verificações

A página usa `noindex` por apresentar um restaurante fictício. O `robots.txt` permite que buscadores leiam essa diretiva. A página permanecerá acessível por link após a publicação. [Diretiva noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

Para a imagem de compartilhamento, a referência escolhida é `public/images/cinematic/04-prato-final.webp` (1672 × 941). Com a URL HTTPS confirmada, publique `og:url` e `og:image` absolutos, este último apontando para `/images/cinematic/04-prato-final.webp` na origem pública. Revise o cartão de compartilhamento e a necessidade de canonical quando a URL estiver definida.

Após a publicação autorizada, confira HTTPS, página inicial, favicon, fontes, fotografias, 404, âncoras e o fluxo demonstrativo do cardápio e das reservas. Revise cache e cabeçalhos no endereço público e repita a medição móvel. O [relatório de QA](QA_REPORT.md) registra a performance móvel em 87 e o LCP de 3,41 s em laboratório, além da cobertura pendente em dispositivos físicos e outros navegadores. A URL pública, o comportamento do painel e as verificações na infraestrutura publicada permanecem pendentes.

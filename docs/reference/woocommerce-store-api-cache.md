# Fábrica de Sites — Cache persistente de catálogo WooCommerce Store API

**Módulo opcional · referência validada: Pratika Amollar · 29/10/2026**

## Quando usar

Projetos com frontend desacoplado (React/TypeScript) consumindo produtos públicos do WooCommerce Store API (`/wp-json/wc/store/v1/products` e `/products/categories`), especialmente catálogos pequenos ou médios, nos quais a origem WordPress é o principal gargalo. **Não aplicar automaticamente a sites institucionais ou lojas com preços/moedas personalizados por visitante.**

## Arquitetura recomendada

1. React solicita um catálogo consolidado ao backend/proxy, evitando consultar produtos novamente por categoria. Categorias, pesquisa e ordenação são resolvidas localmente quando possível.
2. O proxy preserva separação entre catálogo público e endpoints privados; não cria cache próprio com TTL, cron, KV ou webhook apenas para esta finalidade.
3. WordPress armazena as respostas JSON públicas usando **WP REST Cache gratuito**, versão **2026.4.1** validada no projeto de referência, mais um pequeno **MU-plugin** que registra os dois endpoints e invalida suas entradas nos hooks nativos do WooCommerce.
4. Entradas são persistentes sem expiração por tempo (`timeout=0` para os dois endpoints); alterações de produto, variação, categoria, preço e estoque devem invalidar todas as variantes de URL. O WordPress pode perder transients por manutenção, limpeza ou evicção; uma nova consulta reconstrói a entrada.
5. Carrinho, autenticação, checkout, sessões, respostas com cookies/tokens e conteúdo personalizado **nunca** entram no cache compartilhado. Preço e estoque são revalidados nas operações comerciais.

## Artefato de referência

O arquivo `000-pratika-store-api-cache-reference.php`, nesta mesma pasta, é o **código PHP efetivamente testado** para a Pratika Amollar. É uma referência técnica, **não um plugin universal para instalar sem auditoria**. Contém nome, decisões, allowlist e pressupostos específicos; em novas lojas, adaptar nomes, rotas, regras comerciais e testar a versão atual do WP REST Cache.

A implementação de referência usa:

- `wp_rest_cache/allowed_endpoints` para as duas coleções públicas;
- filtros de segurança para negar cache em requisições autenticadas, com cookies, nonce, Cart-Token e métodos diferentes de GET;
- `wp_rest_cache/timeout` com zero para as duas coleções;
- `Caching::delete_cache_by_endpoint()` com `FLUSH_STRICT` **e** `FLUSH_PARAMS` para cobrir URL sem query e todas as variantes parametrizadas;
- hooks WooCommerce/WordPress para marcar catálogo alterado e limpeza no `shutdown`, evitando invalidação precoce;
- `Cache-Control: no-store` no transporte, **sem impedir o cache interno do WordPress**.

A ordem de carregamento é crítica: o arquivo de integração deve ser instalado em `wp-content/mu-plugins/` **antes** de `wp-rest-cache.php`, pois o loader oficial pode servir um HIT antes dos plugins comuns serem carregados.

## Configuração do plugin

1. Confirmar versões PHP/WordPress/WooCommerce e compatibilidade com plugins de preços, estoque, impostos e moeda.
2. Fazer backup e preferir homologação. Desativar temporariamente WP REST Cache durante a instalação do MU-plugin.
3. Instalar o MU-plugin adaptado em `wp-content/mu-plugins/000-...php`; confirmar presença e ordem de `wp-rest-cache.php`.
4. Ativar WP REST Cache. Em **Configurações → WP REST Cache**: manter **Global cacheable request headers** vazio, **Enable cache regeneration** desmarcado. O `Cache timeout` global pode permanecer no padrão, pois o filtro PHP define o comportamento dos dois endpoints.
5. Confirmar em **Plugins → Obrigatórios / Must-Use** os dois arquivos. Verificar a aba **Endpoint API Caches** após requisições anônimas.
6. Não habilitar o cache de backend nativo do WooCommerce apenas por esta integração; ele é uma funcionalidade distinta e pode exigir cache de objetos externo.

## Critérios obrigatórios de aceite em cada loja

- Primeira consulta anônima MISS; segunda HIT, com entrada ativa e aumento do contador em **Endpoint API Caches**. Verificar `X-WP-Cached-Call: served-cache` diretamente no WordPress (o proxy pode não repassar esse cabeçalho).
- Confirmar separadamente produtos e categorias, incluindo `page`, `per_page`, filtros e URLs sem query.
- Alterar preço e estoque de produto de teste; cada alteração deve invalidar todas as variantes relevantes, produzir resposta atualizada e novo HIT na repetição.
- Testar criação, publicação, exclusão, mudança de categoria e variação, conforme o catálogo da loja. Testar baixa de estoque por pedido em ambiente seguro, sem cobrança real.
- Validar que login, cookie de sessão, Cart-Token, nonce, carrinho, checkout e respostas personalizadas não geram HIT público.
- Medir antes/depois no ambiente real; não extrapolar tempos de laboratório para produção.
- Testar concorrência e extensões que alteram preço/tributação por usuário, localização ou moeda. Em caso de personalização anônima não compreendida, **desabilitar o cache compartilhado** até homologação.
- Preservar procedimento de rollback: desativar WP REST Cache, retirar o loader oficial quando aplicável, remover MU-plugin e verificar respostas sem cache. Nunca apagar tabelas WooCommerce manualmente.

## Limites e manutenção

A referência foi validada com WP REST Cache **2026.4.1** em laboratório WordPress/WooCommerce e posteriormente observada em produção na Pratika Amollar: entradas de produtos e categorias ativas, expiração `Unlimited`, contadores de HIT crescentes e atualização de preço relatada pelo operador. Isso **não** garante compatibilidade futura de versões, outros temas/plugins ou invalidação de todos os fluxos comerciais de uma nova loja.

Em cada atualização do WP REST Cache, reauditar os filtros e a assinatura de exclusão. Consultas SQL diretas que ignoram hooks podem não invalidar. Uma aba React já aberta pode manter dados em memória até recarga; o carrinho deve sempre consultar o WooCommerce.

## Aplicação na Fábrica

Na etapa de arquitetura de e-commerce, verificar se o frontend usa a Store API e se há necessidade de cache persistente na origem. Se aplicável, incorporar no `docs/project.md`: endpoints, estratégia, plugin e versão, MU-plugin, regras de invalidação, bypass de sessão, passos de instalação, riscos e critérios de aceite. **Não exigir Redis, KV, cron, webhooks nem cache distribuído por padrão.** Não declarar pronto antes dos testes reais. Codex prepara código e testes; instalação remota somente mediante autorização.

# LS Collection

Loja de moda feminina da LS Collection by Luciene Souza. A V1 inclui catálogo, busca, filtros, variações, favoritos, sacola e estimativa de entrega para o catálogo de apresentação.

## Visualização local

Requer Node.js 22.12 ou superior e pnpm.

```powershell
pnpm install --frozen-lockfile
pnpm build
pnpm preview
```

Abra http://localhost:4173. Para desenvolvimento com recarga automática, use `pnpm dev`. O servidor de prévia permite conferir o HTML estático, os redirecionamentos e a resposta 404.

## Pacote de apresentação para HostGator

Use a raiz de um domínio ou subdomínio dedicado à apresentação. Defina `SITE_URL` antes de empacotar para gerar URLs canônicas e imagens de compartilhamento com o endereço correto.

```powershell
$env:SITE_URL = 'https://preview.seu-dominio.com.br'
Remove-Item Env:SITE_INDEXABLE -ErrorAction SilentlyContinue
pnpm package:preview
```

O ZIP e o manifesto com SHA-256 ficam em `artifacts/apresentacao/`. O pacote gerado sem `SITE_URL` usa `http://localhost:4173` nos metadados. Por padrão, a apresentação usa `noindex,follow`.

1. Confirme no painel o document root dedicado e faça backup do conteúdo e do `.htaccess` existentes.
2. Extraia o conteúdo do ZIP na raiz escolhida, incluindo o arquivo oculto `.htaccess`. O Apache serve HTML, CSS e JavaScript estáticos. Nenhum processo Node precisa rodar no host.
3. Valide em HTTPS a Home, o acesso direto a um produto, uma URL inexistente com HTTP 404, o cabeçalho `X-Robots-Tag` na busca e os links de atendimento. Consulte o painel da hospedagem se o Apache rejeitar alguma diretiva do `.htaccess`.
4. Para reverter, restaure o backup do document root e do `.htaccess`.

Os caminhos do build são absolutos em relação à origem. Em hospedagem compartilhada, aponte um subdomínio para a pasta desejada para mantê-la isolada de uma eventual instalação WordPress.

## Verificações

```powershell
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm --dir D:/_dev-projects/fabrica-qa qa audit --project D:/_dev-projects/lscollection --url http://localhost:4173 --profile completo --config D:/_dev-projects/lscollection/qa.config.json --channel chrome
node scripts/browser-qa.cjs D:/_dev-projects/fabrica-qa/node_modules/playwright
```

A fotografia editorial e as vistas do catálogo foram geradas individualmente com ImageGen. O logo e o favicon partem dos arquivos da marca fornecidos no repositório. As referências visuais em `docs/visual/` são usadas na comparação de layout e ficam fora da distribuição.

O comando `pnpm release` exige `main` limpa e igual à remota, `LS_APPROVED_SHA` com o commit aprovado, `SITE_URL` definitivo, `SITE_INDEXABLE=true` e `LS_QA_DIR` apontando para a Fábrica QA. Ele executa os checks antes de gerar os arquivos de distribuição. A configuração de indexação comercial depende do domínio e do catálogo definitivos.

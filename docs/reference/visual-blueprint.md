# Visual Blueprint — procedimento operacional experimental

## 1. Ativação

Obrigatório em novos sites e redesigns relevantes. Em manutenção pontual, preservar a direção existente; aplicar somente ao trecho cujo design será substancialmente alterado. Não criar nova etapa de aprovação. O usuário avalia a V1 como de costume. Este procedimento não altera autorizações de Git ou publicação.

## 2. Escolha do nível

- Essencial: uma composição visual concreta do Hero/primeira dobra, referências específicas para as demais seções e comportamento mobile e motion descritos no project.md.
- Completo: composição desktop das principais seções, referência visual mobile para áreas críticas, assets finais e coreografia de movimento.
- Avançado: nível completo mais storyboard, demo ou protótipo das interações especiais quando necessário para reduzir ambiguidade.

Escolher pela exigência estética e risco de interpretação, não pela quantidade de páginas. Não produzir variantes ou mockups redundantes.

## 3. Produção antes do código

ChatGPT consolida objetivo, público, marca, copy e referências; escolhe a linguagem visual e materializa a composição com os recursos disponíveis. Pesquisar externamente quando útil, consultar Fábrica UI seletivamente e permitir criação autoral. Produzir uma referência visual efetivamente inspecionável: mockup, composição gráfica, captura anotada ou referência existente acompanhada de indicação precisa do que adaptar. Uma lista de URLs ou uma descrição de estilo isolada não basta. Não copiar integralmente identidade de terceiros.

Definir hierarquia, grid, proporções, alinhamento, tipografia, cores, espaço negativo, relação texto/imagem, CTAs e continuidade entre seções. Indicar como a composição muda no mobile. Para movimentos principais, especificar elemento, gatilho, estado inicial/final, sequência, duração aproximada quando relevante e alternativa reduced motion. Não impor efeitos sem propósito.

Preparar assets finais separadamente, com dimensões e enquadramento apropriados. Mockups são referências de design, nunca imagens achatadas para substituir a interface HTML. Textos, logos e fatos do cliente prevalecem sobre arte conceitual.

## 4. Handoff

Entregar junto ao pacote normal do projeto:

- `docs/project.md`: seção Visual Blueprint com nível, intenção, caminhos relativos das referências, elementos a preservar, liberdade de adaptação, comportamento mobile e critérios de comparação; referenciar as seções existentes de motion e assets sem duplicá-las.
- `docs/visual/`: arquivos de referência visual, nomeados por seção e viewport quando aplicável. Não colocar mockups no diretório público de produção.
- Assets de produção nos diretórios definidos pelo projeto.
- `AGENTS.md`: exigir leitura do project.md e inspeção das referências antes da implementação; exigir comparação do render antes da entrega.

ChatGPT fornece os arquivos e instruções no handoff normal, sem exigir que o usuário transporte contexto adicional ou aprove cada imagem. Codex confirma que os arquivos estão acessíveis e que consegue inspecioná-los. Se necessário, complementa o Blueprint antes de programar a interface, sem interromper para aprovações não bloqueantes.

## 5. Implementação

Codex utiliza as skills pertinentes e escolhe livremente Fábrica UI, recursos externos licenciados ou código autoral. Preservar intenção visual, hierarquia, identidade, composição e movimento; adaptar tecnicamente para responsividade, acessibilidade, performance e manutenção. Não reproduzir pixels cegamente. Registrar desvios relevantes e sua justificativa no relatório final. Não substituir assets reais por elementos inventados.

## 6. Validação antes da V1

Executar o site e capturar as áreas relevantes em desktop e mobile, incluindo tablet conforme metodologia. Comparar lado a lado com as referências: hierarquia, proporções, enquadramento, tipografia, espaçamento, ritmo, CTAs e identidade. Inspecionar interações e movimento em execução, usando navegador e Playwright quando disponíveis; verificar reduced motion. Corrigir divergências relevantes antes de apresentar a V1. Separar resultado visual, funcional e técnico; build aprovado não comprova qualidade estética. Entregar evidências acessíveis e resumo conciso das divergências e limitações. Não usar limiar de diferença de pixels como critério estético universal.

## 7. Contingência e limites

Se a geração de imagens estiver indisponível, usar referências existentes inspecionáveis ou composição gráfica por outro recurso disponível. Se nenhuma referência visual puder ser materializada ou inspecionada, declarar a limitação no handoff e não afirmar que o Blueprint foi cumprido; solicitar somente a intervenção indispensável ou autorização para prosseguir sem ele. Se não houver navegador ou inspeção de movimento, registrar o QA correspondente como pendente. Não inventar capturas, resultados ou acesso a ferramentas. Não exigir novas dependências de produção para documentar o Blueprint.

## 8. Avaliação do experimento

Nos próximos projetos, registrar de forma concisa se a V1 ficou mais próxima da intenção, quantas rodadas de refinamento foram necessárias, tempo e consumo de tokens quando mensuráveis, e intervenções do usuário. Comparar com projetos semelhantes sem atribuir causalidade automática. Manter, simplificar ou remover o procedimento conforme resultados. Não ampliar a biblioteca ou criar novas skills apenas para cumprir este processo.

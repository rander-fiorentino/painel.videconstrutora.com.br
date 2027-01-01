# Painel de Licitações e Contratos — VIDE Construtora

Endereço oficial: https://painel.videconstrutora.com.br/

## Arquitetura visual

- **Visão geral**: carteira comercial, resultados documentados, instrumentos em formalização, contadores, contratos que exigem acompanhamento e próximas sessões.
- **Contratos**: cartões com município, objeto, edital, lance e situação documental, com busca e filtro.
- **Licitações**: tabela completa com busca, filtro de etapa, ordenação e painel de detalhes.
- **Modo apresentação (TV) contínuo**: resumo financeiro, TODAS as páginas de contratos (4 por tela), TODAS as próximas sessões (5 por tela) e TODOS os processos ativos (5 por tela). O número de telas é dinâmico: a apresentação avança automaticamente a cada 12 segundos e reinicia o ciclo ao terminar. Nunca limitar às cinco primeiras ocorrências nem retornar ao design de apenas três telas estáticas. Controles: anterior, próxima, pausar, continuar e sair; tela cheia quando suportado. Cada 2 minutos consulta `dados.json` sem cache e atualiza telas e indicadores caso o conteúdo mude, mantendo a posição equivalente, sem interromper o ciclo. Em caso de falha temporária, exibe a última versão com aviso de falta de conexão.
- **Responsividade**: desktop, tablet, dispositivos móveis e painéis de TV.

## Arquivos oficiais

- `dados.json` — única fonte de verdade dos processos; o site carrega diretamente esse arquivo a cada 2 minutos, sem cache.
- `src/index.html` — HTML/CSS/JavaScript de referência do novo painel.
- `index.html` — arquivo publicado pelo GitHub Pages; deve ter o mesmo conteúdo funcional de `src/index.html`. No modelo 2027, ambos são **HTML autônomos**, sem etapa de compilação necessária.
- `logo.png`, `favicon.png`, `apple-touch-icon.png` — identidade visual da VIDE.
- `CNAME` — domínio personalizado.

O script `build-tv.js` pertence ao modelo anterior. **Não execute a rotina antiga de build automaticamente sobre a nova interface** sem validá-la, para não reintroduzir quadros e indicadores desatualizados.

## Integridade e contabilidade

O painel exclui de todas as visões ativas os registros com `excluido_painel === true`, mantendo-os apenas no histórico do `dados.json`. Essa regra inclui os processos de Taciba arquivados por decisão da VIDE.

A carteira comercial usa dois grupos disjuntos:
1. `etapa === "Vencida"` — resultados e contratações documentados.
2. `carteira_formalizacao === true && etapa !== "Vencida"` — instrumentos em formalização.

Os valores são lances da VIDE registrados no banco, sem dupla contagem. A carteira comercial **não equivale automaticamente a valores adjudicados, homologados, empenhados ou recebidos**. A classificação depende de provas específicas por processo. Atas de Registro de Preços não representam faturamento garantido.

## Atualizações seguras

1. Leia `dados.json` e o SHA atual do repositório `main`.
2. Verifique documentos e atos oficiais, preservando o histórico e evitando duplicações.
3. Altere somente campos com comprovação; preserve `excluido_painel` e `carteira_formalizacao` conforme as regras.
4. Grave utilizando o SHA vigente e confira o commit.
5. Releia o arquivo integralmente, confira quantidade, unicidade, valores e integridade do JSON.
6. Se alterar o layout, atualize **ambos** `src/index.html` e `index.html`, validando JavaScript, IDs e compatibilidade das três visões e da TV.
7. Teste o domínio público e `/dados.json` separadamente. Commit GitHub não é prova automática de deploy.
8. Não publique dados pessoais ou documentos privados no repositório público.

O monitoramento do painel foi programado para 05h e 17h (America/Sao_Paulo). O RADAR VIDE roda separadamente às 03h e 15h. Os resultados do RADAR não devem ser considerados gravados sem conferência e commit.

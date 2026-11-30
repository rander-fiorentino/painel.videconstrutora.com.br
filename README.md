# Painel de Licitações — VIDE Construtora

Site estático (HTML + dados.json), pronto para o GitHub Pages.

- `index.html` — o painel
- `dados.json` — a carteira de licitações (é o único arquivo que muda nas atualizações)
- `logo.png` — logotipo oficial

## Publicar no GitHub Pages
1. Crie um repositório chamado `painel.videconstrutora.com.br` no GitHub e envie estes arquivos.
2. Settings → Pages → Source: "Deploy from a branch", branch `main`, pasta `/ (root)`.
3. Em Settings → Pages → Custom domain, digite `painel.videconstrutora.com.br` e marque "Enforce HTTPS".

## Ligar o domínio (no Registro.br ou onde o domínio estiver)
Crie um registro DNS:
- Tipo: CNAME
- Nome: painel
- Valor: rander-fiorentino.github.io

Em até algumas horas, `painel.videconstrutora.com.br` abre o painel.

## Atualizar
Troque o `dados.json` no repositório. A TV com o painel aberto confere a cada 3 minutos e recarrega sozinha.

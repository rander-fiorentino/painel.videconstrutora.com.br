# Painel de Licitações — VIDE Construtora

Endereço: **https://painel.videconstrutora.com.br**

Site estático no GitHub Pages. Abre em qualquer navegador ou TV, sem login.

## Arquivos
- `index.html` — o painel
- `dados.json` — a carteira de licitações (único arquivo que muda nas atualizações)
- `logo.png`, `favicon.png`, `apple-touch-icon.png` — identidade VIDE
- `atualizar_dados.py` — gera `dados.json` a partir de uma planilha CSV
- `CNAME` — domínio personalizado

## Como atualizar
Troque o `dados.json` (pelo Claude, ou rodando `python3 atualizar_dados.py carteira.csv` e enviando o arquivo).
O site muda em 1–2 minutos. A TV com o painel aberto confere a cada 3 minutos e recarrega sozinha.

## Na TV
Abra o endereço, toque em **Tela cheia** e em **Rolagem automática**. A rolagem continua ligada depois de recarregar.

## DNS (Registro.br)
`CNAME painel → rander-fiorentino.github.io`

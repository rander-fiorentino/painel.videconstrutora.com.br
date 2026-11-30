"""Gera dados.json a partir de uma planilha CSV da carteira de licitações da VIDE.

Uso: python3 atualizar_dados.py carteira.csv
Colunas esperadas (cabeçalho): n, data (AAAA-MM-DD), hora, cidade, uf, edital, plataforma,
garantia, modalidade, objeto, valor_estimado, desconto_pct, lance, situacao, obs
A coluna "etapa" é calculada a partir de "situacao".
"""
import csv, json, sys
from datetime import datetime, timezone, timedelta


def etapa(s):
    s = (s or "").strip().lower()
    if not s:
        return "A disputar"
    if s.startswith("homolog"):
        return "Vencida"
    if s in ("habilitação", "habilitacao", "em adjudicação", "em adjudicacao", "interposição de recursos", "interposicao de recursos"):
        return "Em andamento"
    if s.startswith("suspen"):
        return "Suspensa"
    return "Não vencida"


def num(v):
    v = (v or "").strip().replace("R$", "").replace("%", "").strip()
    if not v:
        return None
    if "," in v:
        v = v.replace(".", "").replace(",", ".")
    return float(v)


rows = []
with open(sys.argv[1], encoding="utf-8-sig") as f:
    for r in csv.DictReader(f):
        for k in ("valor_estimado", "desconto_pct", "lance"):
            r[k] = num(r.get(k))
        r["etapa"] = etapa(r.get("situacao"))
        rows.append(r)

agora = datetime.now(timezone(timedelta(hours=-3))).isoformat(timespec="seconds")
json.dump({"atualizado_em": agora, "fonte": sys.argv[1], "licitacoes": rows},
          open("dados.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"dados.json gerado com {len(rows)} licitações em {agora}")

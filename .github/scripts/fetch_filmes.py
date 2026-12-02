#!/usr/bin/env python3
"""
Script de atualização automática dos Filmes em Votação (Cine Pipoca COBEL - P53).
1. Lê a URL do Google Forms configurada em config.json (CONFIG_GLOBAL.votacao.urlInteracaoForm).
2. Extrai automaticamente todas as opções de filmes da pergunta de votação.
3. Busca a capa oficial (pôster de cinema) de cada filme via IMDb Suggestion API.
4. Salva o resultado em filmes_votacao.json.
"""

import json
import os
import re
import urllib.parse
import urllib.request
from datetime import datetime, timezone, timedelta

CAMINHO_CONFIG = "config.json"
CAMINHO_SAIDA = "filmes_votacao.json"
URL_FORM_PADRAO = "https://docs.google.com/forms/d/e/1FAIpQLScHi3wYt85jdh1P2hJXNlt2h2hB6KRbWYrl1PLE49xektVPpA/viewform"
FUSO_BRT = timezone(timedelta(hours=-3))

TERMOS_IGNORAR = (
    "escolher outro",
    "outro na hora",
    "nenhum",
    "não vou",
    "nao vou",
)


def carregar_url_form():
    if os.path.exists(CAMINHO_CONFIG):
        try:
            with open(CAMINHO_CONFIG, "r", encoding="utf-8") as f:
                cfg = json.load(f)
            u = cfg.get("CONFIG_GLOBAL", {}).get("votacao", {}).get("urlInteracaoForm", "").strip()
            if u:
                return u
        except Exception as e:
            print(f"Aviso ao ler config.json: {e}")
    return URL_FORM_PADRAO


def extrair_opcoes_google_forms(url_form):
    req = urllib.request.Request(
        url_form,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/122.0.0.0 Safari/537.36",
            "Accept-Language": "pt-BR,pt;q=0.9",
        },
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        html = resp.read().decode("utf-8", errors="ignore")

    m = re.search(r"FB_PUBLIC_LOAD_DATA_\s*=\s*(\[.*?\]);", html, re.DOTALL)
    if not m:
        return []

    data = json.loads(m.group(1))
    perguntas = data[1][1] if len(data) > 1 and len(data[1]) > 1 else []
    opcoes_encontradas = []

    for p in perguntas:
        if not isinstance(p, list) or len(p) <= 4:
            continue
        titulo_p = str(p[1] or "").lower()
        bloco_opcoes = p[4]
        if bloco_opcoes and isinstance(bloco_opcoes, list) and bloco_opcoes[0] and len(bloco_opcoes[0]) > 1:
            lista_raw = bloco_opcoes[0][1]
            if isinstance(lista_raw, list):
                candidatos = [str(o[0]).strip() for o in lista_raw if o and o[0]]
                if candidatos:
                    if "filme" in titulo_p or "cinema" in titulo_p or not opcoes_encontradas:
                        opcoes_encontradas = candidatos
                        if "filme" in titulo_p or "cinema" in titulo_p:
                            break

    filtradas = []
    for nome in opcoes_encontradas:
        low = nome.lower()
        if any(ign in low for ign in TERMOS_IGNORAR):
            continue
        if nome not in filtradas:
            filtradas.append(nome)
    return filtradas


def gerar_consultas_filme(nome):
    """Gera variações limpas do título para aumentar a precisão na busca de pôster."""
    n = nome.strip()
    n = re.sub(r"\bMazze\b", "Maze", n, flags=re.I)
    consultas = []

    # Caso especial: "Dia D - 2026 - Spielberg" -> busca também pelo título oficial "Disclosure Day" / "Spielberg 2026"
    if "dia d" in n.lower() and "spielberg" in n.lower():
        consultas.append("Disclosure Day 2026")
        consultas.append("Dia D Spielberg")

    # Remove padrão " - 2026 - Diretor"
    limpo = re.sub(r"\s*-\s*\d{4}\s*-\s*.*$", "", n).strip()
    limpo_sem_hifen = re.sub(r"\s*-\s*", " ", n).strip()
    limpo_sem_i = re.sub(r"\s+I$", "", limpo).strip()

    for c in [limpo_sem_i, limpo, limpo_sem_hifen, n]:
        if c and c not in consultas:
            consultas.append(c)
    return consultas


def redimensionar_poster_amazon(url):
    if not url:
        return ""
    # Reduz imagem gigante de 3000px para ~420px de largura (carregamento instantâneo e nítido)
    return re.sub(r"\._V1_.*\.jpg$", "._V1_UX420_.jpg", url)


def buscar_poster_imdb(nome_filme):
    for consulta in gerar_consultas_filme(nome_filme):
        q = urllib.parse.quote(consulta)
        url = f"https://v3.sg.media-imdb.com/suggestion/x/{q}.json?includeVideos=0"
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=10) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            itens = data.get("d", [])
            # Prioriza filmes (qid == movie/tvMovie/feature) com imagem
            filmes_validos = [
                x for x in itens
                if x.get("i", {}).get("imageUrl")
                and x.get("qid") in ("movie", "tvMovie", "feature", "short", "video")
            ]
            if not filmes_validos:
                # Fallback: qualquer item com título/ano (evitando pessoas que não têm campo 'y')
                filmes_validos = [
                    x for x in itens
                    if x.get("i", {}).get("imageUrl") and x.get("y")
                ]
            if filmes_validos:
                top = filmes_validos[0]
                return {
                    "titulo_original": top.get("l", ""),
                    "ano": top.get("y"),
                    "poster": redimensionar_poster_amazon(top["i"]["imageUrl"]),
                }
        except Exception as e:
            print(f"Aviso IMDb para '{consulta}': {e}")
    return {"titulo_original": "", "ano": None, "poster": ""}


def atualizar():
    url_form = carregar_url_form()
    agora_str = datetime.now(FUSO_BRT).strftime("%d/%m/%Y %H:%M")

    nomes = []
    try:
        nomes = extrair_opcoes_google_forms(url_form)
        print(f"Opções extraídas do Google Forms: {len(nomes)} filme(s).")
    except Exception as e:
        print(f"Erro ao ler Google Forms: {e}")

    filmes = []
    for idx, nome in enumerate(nomes, start=1):
        info = buscar_poster_imdb(nome)
        filmes.append(
            {
                "id": idx,
                "nome": nome,
                "titulo_original": info["titulo_original"],
                "ano": info["ano"],
                "poster": info["poster"],
            }
        )
        print(f"  [{idx}] {nome} -> {info['titulo_original']} ({info['ano']}) | poster={'OK' if info['poster'] else 'VAZIO'}")

    if not filmes and os.path.exists(CAMINHO_SAIDA):
        try:
            with open(CAMINHO_SAIDA, "r", encoding="utf-8") as f:
                antigo = json.load(f)
            if antigo and antigo.get("filmes"):
                filmes = antigo["filmes"]
        except Exception:
            pass

    resultado = {
        "ultima_atualizacao": agora_str,
        "url_form": url_form,
        "total": len(filmes),
        "filmes": filmes,
    }

    with open(CAMINHO_SAIDA, "w", encoding="utf-8") as f:
        json.dump(resultado, f, ensure_ascii=False, indent=2)
    print(f"{CAMINHO_SAIDA} salvo com {len(filmes)} filme(s) ({agora_str}).")


if __name__ == "__main__":
    atualizar()

#!/usr/bin/env python3
"""
Script de atualização da Galeria de Fotos Passando (COBEL - P53).
Extrai automaticamente as fotos de um álbum público do Google Fotos (configurado em config.json)
e/ou de uma pasta local do repositório (ex: imagens/galeria), salvando a lista em fotos_galeria.json.
"""

import json
import os
import re
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone, timedelta

CAMINHO_CONFIG = "config.json"
CAMINHO_SAIDA = "fotos_galeria.json"
ALBUM_PADRAO = "https://photos.app.goo.gl/qCg7F1HDynM1cPFw6"
PASTA_PADRAO = "imagens/galeria"
EXTENSOES_IMAGEM = (".jpg", ".jpeg", ".png", ".webp", ".gif")
FUSO_BRT = timezone(timedelta(hours=-3))


def carregar_config_galeria():
    album_url = ALBUM_PADRAO
    pasta_local = PASTA_PADRAO
    if os.path.exists(CAMINHO_CONFIG):
        try:
            with open(CAMINHO_CONFIG, "r", encoding="utf-8") as f:
                cfg = json.load(f)
            gal = cfg.get("CONFIG_GLOBAL", {}).get("galeria", {})
            if gal.get("albumGoogleFotos"):
                album_url = gal["albumGoogleFotos"].strip()
            if gal.get("pastaLocal"):
                pasta_local = gal["pastaLocal"].strip()
        except Exception as e:
            print(f"Aviso ao ler config.json: {e}")
    return album_url, pasta_local


def buscar_fotos_google(album_url):
    if not album_url:
        return []
    try:
        req = urllib.request.Request(
            album_url,
            headers={
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
                "Accept-Language": "pt-BR,pt;q=0.9,en-US;q=0.8",
            },
        )
        with urllib.request.urlopen(req, timeout=20) as resp:
            html = resp.read().decode("utf-8", errors="ignore")

        matches = re.findall(r"https://lh3\.googleusercontent\.com/pw/[A-Za-z0-9_\-]+", html)
        unicas = list(dict.fromkeys(matches))
        # Adiciona parâmetro =w900 para carregamento rápido e nítido na faixa da TV
        return [f"{u}=w900" for u in unicas]
    except Exception as e:
        print(f"Aviso ao extrair fotos do álbum Google Fotos: {e}")
        return []


def listar_fotos_pasta(pasta_local):
    if not pasta_local or not os.path.isdir(pasta_local):
        return []
    fotos = []
    for nome in sorted(os.listdir(pasta_local)):
        if nome.startswith("."):
            continue
        if nome.lower().endswith(EXTENSOES_IMAGEM):
            fotos.append(f"{pasta_local.rstrip('/')}/{nome}")
    return fotos


def detectar_videos_google(urls_w900):
    """Verifica via HEAD quais URLs do Google Fotos possuem stream de vídeo (=dv)."""
    videos = []

    def checar(url):
        base = url.split("=")[0]
        if not base.startswith("https://lh3.googleusercontent.com/pw/"):
            return None
        try:
            req = urllib.request.Request(
                f"{base}=dv",
                method="HEAD",
                headers={"User-Agent": "Mozilla/5.0"},
            )
            with urllib.request.urlopen(req, timeout=8) as resp:
                ct = (resp.headers.get("Content-Type") or "").lower()
                if "video/" in ct:
                    return base
        except Exception:
            return None
        return None

    with ThreadPoolExecutor(max_workers=8) as pool:
        for res in pool.map(checar, urls_w900):
            if res:
                videos.append(res)
    return list(dict.fromkeys(videos))


def atualizar():
    album_url, pasta_local = carregar_config_galeria()
    agora_str = datetime.now(FUSO_BRT).strftime("%d/%m/%Y %H:%M")

    fotos_pasta = listar_fotos_pasta(pasta_local)
    fotos_google = buscar_fotos_google(album_url)
    videos_google = detectar_videos_google(fotos_google) if fotos_google else []

    # Combina fotos da pasta local (se houver) + fotos do álbum Google Fotos
    todas = list(dict.fromkeys(fotos_pasta + fotos_google))

    # Se não encontrou nada por algum erro de rede, preserva lista anterior
    if not todas and os.path.exists(CAMINHO_SAIDA):
        try:
            with open(CAMINHO_SAIDA, "r", encoding="utf-8") as f:
                antigo = json.load(f)
            if antigo and antigo.get("fotos"):
                todas = antigo["fotos"]
                if not videos_google and antigo.get("videos"):
                    videos_google = antigo["videos"]
        except Exception:
            pass

    resultado = {
        "ultima_atualizacao": agora_str,
        "album_url": album_url,
        "pasta_local": pasta_local,
        "total": len(todas),
        "fotos": todas,
        "videos": videos_google,
    }

    with open(CAMINHO_SAIDA, "w", encoding="utf-8") as f:
        json.dump(resultado, f, ensure_ascii=False, indent=2)
    print(f"{CAMINHO_SAIDA} salvo com {len(todas)} item(ns) ({len(videos_google)} vídeo(s)) ({agora_str}).")


if __name__ == "__main__":
    atualizar()

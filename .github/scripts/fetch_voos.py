#!/usr/bin/env python3
"""
Script de atualização automática do Informativo de Voos da P-53 via novo SITAP Petrobras.
Site oficial: https://sitap.petrobras.com.br/S10797_SITAP_INFORMATIVOVOO/
Consulta a API OutSystems do SITAP filtrando pela Unidade Marítima P-53 (Id 85)
e salva o resultado estruturado em voos_data.json.
"""

import json
import os
import ssl
import urllib.request
from datetime import datetime, timezone, timedelta

CAMINHO_JSON = "voos_data.json"
NOME_PLATAFORMA = "P-53"
ID_P53_PADRAO = 85

SITAP_BASE = "https://sitap.petrobras.com.br/S10797_SITAP_INFORMATIVOVOO/"
API_VER_FILTRO_UM = "Cj4xoOQxuP80O7rGgfPXVw"
API_VER_LISTA_VOOS = "7YgHCgvggG5InaR4laF8Xg"
FUSO_BRT = timezone(timedelta(hours=-3))


def criar_contexto_ssl():
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    return ctx


def get_json(url):
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/122.0.0.0 Safari/537.36",
            "Accept": "application/json",
        },
    )
    with urllib.request.urlopen(req, context=criar_contexto_ssl(), timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def post_json(url, payload):
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=data,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/122.0.0.0 Safari/537.36",
            "Content-Type": "application/json; charset=UTF-8",
            "Accept": "application/json",
            "X-CSRFToken": "T6C+9iB49tG4/5h8",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, context=criar_contexto_ssl(), timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def formatar_horario_sitap(iso_str, converter_utc_para_brt=False):
    if not iso_str or iso_str.startswith("1900-01-01"):
        return "--:--"
    try:
        dt = datetime.fromisoformat(iso_str.replace("Z", "+00:00"))
        if converter_utc_para_brt:
            dt = dt.astimezone(FUSO_BRT)
        return dt.strftime("%H:%M")
    except Exception:
        return "--:--"


def formatar_data_sitap(iso_str):
    if not iso_str or iso_str.startswith("1900-01-01"):
        return ""
    try:
        dt = datetime.fromisoformat(iso_str.replace("Z", "+00:00"))
        return dt.strftime("%d/%m")
    except Exception:
        return ""


def buscar_id_p53(module_version):
    try:
        res = post_json(
            SITAP_BASE + "screenservices/S10797_SITAP_INFORMATIVOVOO/MainFlow/InformativoDeVoo/ScreenDataSetGetFiltroUnidadeMaritima",
            {
                "versionInfo": {"moduleVersion": module_version, "apiVersion": API_VER_FILTRO_UM},
                "viewName": "MainFlow.InformativoDeVoo",
                "screenData": {"variables": {}},
                "inputParameters": {"MaxRecords": 500, "StartIndex": 0},
            },
        )
        lista = res.get("data", {}).get("List", {}).get("List", [])
        for item in lista:
            pg = item.get("PontoGeografico", {})
            sigla = (pg.get("Sigla") or "").strip().upper()
            if sigla == "P-53" or sigla == "P53":
                return int(pg.get("Id", ID_P53_PADRAO))
    except Exception as e:
        print(f"Aviso ao consultar ID da P-53 no SITAP (usando padrão {ID_P53_PADRAO}): {e}")
    return ID_P53_PADRAO


def buscar_voos_sitap():
    # 1. Obtém moduleVersion atual do SITAP
    info = get_json(SITAP_BASE + "moduleservices/moduleinfo")
    module_version = info.get("manifest", {}).get("versionToken", "")
    if not module_version:
        raise RuntimeError("Não foi possível obter moduleVersion do SITAP.")

    # 2. Confirma ID da P-53
    id_p53 = buscar_id_p53(module_version)

    # 3. Consulta lista de voos filtrada para a P-53
    payload = {
        "versionInfo": {"moduleVersion": module_version, "apiVersion": API_VER_LISTA_VOOS},
        "viewName": "MainFlow.InformativoDeVoo",
        "screenData": {
            "variables": {
                "StartIndex": 0,
                "MaxRecords": 30,
                "MaxRecordsPagintion": 30,
                "Filtros": {"Pesquisa": "", "CodigoVoo": ""},
                "InValueListEmpresa": {"List": []},
                "InValueListStatus": {"List": []},
                "InValueListAeroportos": {"List": []},
                "InValueListPoolSubPool": {"List": []},
                "InValueListUnidadeMaritima": {"List": [{"IntegerLiteral": {"Value": id_p53}}]},
            }
        },
    }

    res = post_json(
        SITAP_BASE + "screenservices/S10797_SITAP_INFORMATIVOVOO/MainFlow/InformativoDeVoo/DataActiondaLIstaInformativoVoo",
        payload,
    )

    lista_raw = (
        res.get("data", {})
        .get("ListaInformativoVoo", {})
        .get("StrInformativoDeVooList", {})
        .get("List", [])
    )

    voos = []
    for idx, item in enumerate(lista_raw, start=1):
        rota_raw = (item.get("Rota") or "").strip()
        rota_fmt = " → ".join([p.strip() for p in rota_raw.split("#") if p.strip()]) if rota_raw else NOME_PLATAFORMA

        logo_b64 = (item.get("LogotipoEmpresa") or "").strip()
        logo_uri = f"data:image/png;base64,{logo_b64}" if logo_b64 else ""

        # No SITAP OutSystems: Horario já vem no relógio de Brasília (frontend soma +3h ao UTC),
        # enquanto Retorno vem em UTC real (frontend converte para BRT -3h).
        hora_decolagem = formatar_horario_sitap(item.get("Horario", ""), converter_utc_para_brt=False)
        data_voo = formatar_data_sitap(item.get("Horario", ""))
        hora_retorno = formatar_horario_sitap(item.get("Retorno", ""), converter_utc_para_brt=True)

        voos.append(
            {
                "id": idx,
                "numero_voo": (item.get("NumeroVoo") or "").strip(),
                "prefixo": (item.get("Prefixo") or "").strip(),
                "modelo": (item.get("ModeloAeronave") or "").strip(),
                "aeroporto": (item.get("NomeAeroporto") or "").strip(),
                "rota": rota_fmt,
                "status": (item.get("Status") or "Previsto").strip(),
                "data_voo": data_voo,
                "previsao_decolagem": hora_decolagem,
                "horario_real": "--:--",
                "previsao_retorno": hora_retorno,
                "observacao": (item.get("Observacoes") or "").strip(),
                "logo_empresa": logo_uri,
            }
        )

    return voos, id_p53


def atualizar():
    agora_str = datetime.now(FUSO_BRT).strftime("%d/%m/%Y %H:%M")
    resultado = {
        "fonte": "SITAP",
        "url_oficial": SITAP_BASE,
        "plataforma": NOME_PLATAFORMA,
        "codigo_plataforma": str(ID_P53_PADRAO),
        "ultima_atualizacao": agora_str,
        "voos": [],
    }

    try:
        voos, id_p53 = buscar_voos_sitap()
        resultado["codigo_plataforma"] = str(id_p53)
        resultado["voos"] = voos
        print(f"Consulta SITAP P-53 (Id {id_p53}) concluída ({agora_str}): {len(voos)} voo(s) encontrado(s).")
    except Exception as e:
        print(f"Erro ao consultar SITAP P-53: {e}. Mantendo lista anterior se disponível.")
        if os.path.exists(CAMINHO_JSON):
            try:
                with open(CAMINHO_JSON, "r", encoding="utf-8") as f:
                    existente = json.load(f)
                    if existente and "voos" in existente:
                        resultado["voos"] = existente["voos"]
            except Exception:
                pass

    with open(CAMINHO_JSON, "w", encoding="utf-8") as f:
        json.dump(resultado, f, ensure_ascii=False, indent=2)
    print(f"{CAMINHO_JSON} salvo com sucesso ({agora_str}).")


if __name__ == "__main__":
    atualizar()

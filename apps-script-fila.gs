/**
 * Google Apps Script — Fila do Refeitório COBEL P-53
 * 100% via requisições GET (compatível com restrição DLP corporativa).
 * Suporta limite máximo dinâmico (&max=15, padrão 10) e contagem inicial (offset).
 *
 * Como atualizar sem mudar a URL:
 * 1. Abra seu projeto em https://script.google.com e substitua Code.gs por este código.
 * 2. Salve e clique em "Implantar" -> "Gerenciar implantações".
 * 3. Clique no lápis (Editar) -> Versão: "Nova versão" -> "Implantar".
 *    (A URL /exec permanece exatamente a mesma!)
 */

const LIMITE_MAX_PADRAO = 10;
const PROP_KEY = 'FILA_REFEITORIO_P53_ESTADO';

function doGet(e) {
  const params = (e && e.parameter) ? e.parameter : {};
  const action = (params.action || 'get').toLowerCase();
  const props = PropertiesService.getScriptProperties();

  if (action === 'set') {
    const maxParam = parseInt(params.max, 10);
    const maxLimite = isNaN(maxParam) ? LIMITE_MAX_PADRAO : Math.max(5, Math.min(50, maxParam));
    const countNum = Math.max(0, Math.min(99, parseInt(params.count, 10) || 0));
    const acimaDoLimite = countNum > maxLimite;
    const estado = {
      count: acimaDoLimite ? (maxLimite + 1) : countNum,
      maxLimite: maxLimite,
      acimaDoLimite: acimaDoLimite,
      acimaDe10: acimaDoLimite,
      updatedAt: Date.now()
    };
    props.setProperty(PROP_KEY, JSON.stringify(estado));
    return responderJson({ ok: true, saved: true, ...formatarResposta(estado) });
  }

  const salvo = props.getProperty(PROP_KEY);
  if (!salvo) {
    return responderJson({ ok: true, online: false, count: null, maxLimite: LIMITE_MAX_PADRAO, updatedAt: null });
  }

  try {
    const estado = JSON.parse(salvo);
    return responderJson({ ok: true, online: true, ...formatarResposta(estado) });
  } catch (err) {
    return responderJson({ ok: false, error: 'Estado inválido' });
  }
}

function formatarResposta(estado) {
  const maxLimite = Math.max(5, Number(estado.maxLimite) || LIMITE_MAX_PADRAO);
  const count = Number(estado.count) || 0;
  const acimaDoLimite = Boolean(estado.acimaDoLimite || estado.acimaDe10) || count > maxLimite;
  const idadeSegundos = Math.max(0, Math.floor((Date.now() - (estado.updatedAt || 0)) / 1000));

  let texto = 'Sem fila no momento';
  let nivel = 'livre';

  if (acimaDoLimite) {
    texto = 'Acima de ' + maxLimite + ' pessoas na fila';
    nivel = 'lotada';
  } else if (count === 1) {
    texto = '1 pessoa na fila';
    nivel = 'livre';
  } else if (count > 1) {
    texto = count + ' pessoas na fila';
    const proporcao = count / maxLimite;
    if (proporcao <= 0.35) {
      nivel = 'livre';
    } else if (proporcao <= 0.70) {
      nivel = 'moderada';
    } else {
      nivel = 'alta';
    }
  }

  return {
    count: count,
    maxLimite: maxLimite,
    acimaDoLimite: acimaDoLimite,
    acimaDe10: acimaDoLimite,
    texto: texto,
    nivel: nivel,
    updatedAt: estado.updatedAt,
    idadeSegundos: idadeSegundos
  };
}

function responderJson(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

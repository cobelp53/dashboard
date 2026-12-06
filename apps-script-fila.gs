/**
 * Google Apps Script — Fila do Refeitório COBEL P-53
 * 100% via requisições GET (compatível com restrição DLP corporativa).
 *
 * Como publicar:
 * 1. Acesse https://script.google.com e crie um novo projeto.
 * 2. Cole este código em Code.gs e salve.
 * 3. Clique em "Implantar" -> "Nova implantação" -> tipo "App da Web".
 * 4. Executar como: "Eu" | Quem pode acessar: "Qualquer pessoa".
 * 5. Copie a URL /exec gerada e cole em:
 *    - sensor-fila.html (campo "URL do Google Apps Script (Fila)")
 *    - script.js (CONFIG_GLOBAL.fila.urlAppsScriptFila)
 */

const LIMITE_MAX_CONTAGEM = 10;
const PROP_KEY = 'FILA_REFEITORIO_P53_ESTADO';

function doGet(e) {
  const params = (e && e.parameter) ? e.parameter : {};
  const action = (params.action || 'get').toLowerCase();
  const props = PropertiesService.getScriptProperties();

  if (action === 'set') {
    const countNum = Math.max(0, Math.min(99, parseInt(params.count, 10) || 0));
    const acimaDe10 = countNum > LIMITE_MAX_CONTAGEM;
    const estado = {
      count: acimaDe10 ? (LIMITE_MAX_CONTAGEM + 1) : countNum,
      acimaDe10: acimaDe10,
      updatedAt: Date.now()
    };
    props.setProperty(PROP_KEY, JSON.stringify(estado));
    return responderJson({ ok: true, saved: true, ...formatarResposta(estado) });
  }

  const salvo = props.getProperty(PROP_KEY);
  if (!salvo) {
    return responderJson({ ok: true, online: false, count: null, updatedAt: null });
  }

  try {
    const estado = JSON.parse(salvo);
    return responderJson({ ok: true, online: true, ...formatarResposta(estado) });
  } catch (err) {
    return responderJson({ ok: false, error: 'Estado inválido' });
  }
}

function formatarResposta(estado) {
  const count = Number(estado.count) || 0;
  const acimaDe10 = Boolean(estado.acimaDe10) || count > LIMITE_MAX_CONTAGEM;
  const idadeSegundos = Math.max(0, Math.floor((Date.now() - (estado.updatedAt || 0)) / 1000));

  let texto = 'Sem fila no momento';
  let nivel = 'livre';

  if (acimaDe10) {
    texto = 'Acima de 10 pessoas na fila';
    nivel = 'lotada';
  } else if (count === 1) {
    texto = '~1 pessoa na fila';
    nivel = 'livre';
  } else if (count >= 2 && count <= 3) {
    texto = '~' + count + ' pessoas na fila';
    nivel = 'livre';
  } else if (count >= 4 && count <= 7) {
    texto = '~' + count + ' pessoas na fila';
    nivel = 'moderada';
  } else if (count >= 8) {
    texto = '~' + count + ' pessoas na fila';
    nivel = 'alta';
  }

  return {
    count: count,
    acimaDe10: acimaDe10,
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

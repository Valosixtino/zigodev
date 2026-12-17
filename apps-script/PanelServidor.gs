
// ═══════════════════════════════════════════════════════════════════════════
// PANEL DE LEADS (17/12/2026)
// Se abre con el mismo link /exec de la web app. La clave va en Propiedades del
// script, con el nombre PANEL_CLAVE. Los datos de campañas y del píxel se leen de
// Meta con META_ADS_TOKEN (permiso ads_read); si no está, prueba con CAPI_TOKEN.
// El panel nunca pide ni muestra presupuesto, gasto ni costos.
// ═══════════════════════════════════════════════════════════════════════════
const AD_ACCOUNT_ID = '1270548818331111';
const TZ_PANEL = 'America/Argentina/Buenos_Aires';
const DIAS_PANEL = [7, 14, 30, 90];

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Panel')
    .setTitle('ZigoDev · Panel de leads')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function panelDatos(clave, dias) {
  const props = PropertiesService.getScriptProperties();
  const buena = props.getProperty('PANEL_CLAVE');
  if (!buena) return { error: 'sin_configurar' };
  if (String(clave || '') !== buena) { Utilities.sleep(1200); return { error: 'clave' }; }
  dias = DIAS_PANEL.indexOf(Number(dias)) > -1 ? Number(dias) : 30;
  const meta = panelMeta_(dias, props);
  const landing = panelLanding_(dias, meta.nombres || {});
  delete meta.nombres;
  return { ok: true, dias: dias, actualizado: Utilities.formatDate(new Date(), TZ_PANEL, 'dd/MM HH:mm'), landing: landing, meta: meta };
}

// ── Landing: todo sale de la pestaña LEADS ──
function panelLanding_(dias, nombres) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const last = sheet ? sheet.getLastRow() : 0;
  const filas = last > 1 ? sheet.getRange(2, 1, last - 1, COLS).getValues() : [];
  const ahora = Date.now();
  const diaDe = d => Utilities.formatDate(d, TZ_PANEL, 'yyyy-MM-dd');
  const porDia = {};
  const orden = [];
  for (let i = dias - 1; i >= 0; i--) {
    const k = diaDe(new Date(ahora - i * 86400000));
    porDia[k] = { dia: k, inicios: 0, verde: 0, amarillo: 0, rojo: 0, sin: 0 };
    orden.push(k);
  }
  const cuenta = () => ({ inicios: 0, leads: 0, verde: 0, amarillo: 0, rojo: 0, sin: 0 });
  const total = cuenta();
  const embudo = [0, 0, 0, 0, 0];
  const rubros = {}, anuncios = {}, fuentes = {};
  const leads = [];
  let sinDatos = 0;

  filas.forEach(f => {
    const fecha = fechaPanel_(f[1]);
    if (!fecha) return;
    const k = diaDe(fecha);
    if (!porDia[k]) return;
    if (/^TEST/i.test(String(f[20])) || /^TEST/i.test(String(f[5]))) return;
    const respuestas = f.slice(9, 15).map(String);
    const pasos = Math.max(Number(f[4]) || 0, respuestas.filter(Boolean).length);
    const esLead = !!String(f[7]).trim();
    const sem = semaforoPanel_(String(f[COL_SEMAFORO] || ''), String(f[17]), respuestas);
    const color = sem.color || 'sin';

    total.inicios++; porDia[k].inicios++;
    embudo[0]++;
    if (pasos >= 3) embudo[1]++;
    if (pasos >= 6) embudo[2]++;
    if (esLead) embudo[3]++;
    if (esLead && f[15] === 'Sí') embudo[4]++;
    if (pasos >= 6 && !esLead) sinDatos++;

    const rubro = String(f[17] || 'Sin rubro');
    const ad = String(f[22] || '');
    const fuente = String(f[20] || 'directo');
    const r = rubros[rubro] = rubros[rubro] || cuenta();
    const a = anuncios[ad || '-'] = anuncios[ad || '-'] || cuenta();
    r.inicios++; a.inicios++;
    fuentes[fuente] = (fuentes[fuente] || 0) + 1;
    if (!esLead) return;

    total.leads++; total[color]++; porDia[k][color]++;
    r.leads++; r[color]++; a.leads++; a[color]++;
    leads.push({
      t: fecha.getTime(),
      fecha: Utilities.formatDate(fecha, TZ_PANEL, 'dd/MM'),
      nombre: String(f[5]), negocio: String(f[6]), ciudad: String(f[18]), rubro: rubro,
      color: color, puntos: sem.puntos, estimado: sem.estimado,
      abrio: f[15] === 'Sí', wa: telefonoMeta_(f[7]),
      respuestas: respuestas.filter(x => x && !esInversion_(x)),
      anuncio: nombres[ad] || ''
    });
  });

  leads.sort((x, y) => y.t - x.t);
  const lista = o => Object.keys(o).map(k => Object.assign({ nombre: k }, o[k])).sort((x, y) => y.inicios - x.inicios);
  return {
    total: total, sinDatos: sinDatos,
    embudo: ['Empezaron el formulario', 'Llegaron a la mitad', 'Respondieron todo', 'Dejaron sus datos', 'Abrieron WhatsApp']
      .map((n, i) => ({ nombre: n, n: embudo[i] })),
    dias: orden.map(k => porDia[k]),
    rubros: lista(rubros),
    anuncios: lista(anuncios).map(a => { a.nombre = a.nombre === '-' ? 'Sin anuncio (entró directo)' : (nombres[a.nombre] || 'Anuncio …' + a.nombre.slice(-5)); return a; }),
    fuentes: Object.keys(fuentes).map(k => ({ nombre: k, n: fuentes[k] })).sort((x, y) => y.n - x.n),
    leads: leads.slice(0, 80).map(l => { delete l.t; return l; })
  };
}

function fechaPanel_(v) {
  if (v instanceof Date && !isNaN(v)) return v;
  const m = String(v || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  return m ? new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), 12) : null;
}

function esInversion_(texto) {
  return /USD|^Prefiero que Nico/i.test(String(texto));
}

// Color del lead: el que guardó la landing. Para los leads anteriores al 17/12 se calcula
// con las mismas reglas de la landing, solo si están las cuatro respuestas que puntúan.
const PUNTOS_RUBRO_PANEL = {
  'Sistemas para pymes': { '1 a 3': 8, '4 a 10': 15, '11 a 30': 20, 'Más de 30': 20 },
  'Inmobiliarias': { 'Portales inmobiliarios': 20, 'Redes y WhatsApp': 15, 'Mi web': 15, 'Referidos': 12, 'Me llegan pocas': 8 },
  'Webs para empresas': { 'Sí, está todo listo': 20, 'Tengo una parte': 15, 'Necesito ayuda con eso': 10 },
  'E-commerce': { 'Local físico': 18, 'Instagram o WhatsApp': 15, 'Marketplace': 15, 'Ya tengo una tienda online': 20, 'Estoy por empezar': 5 },
  'Mercado Libre': { 'Hasta 20': 8, 'Entre 21 y 100': 15, 'Más de 100': 20 },
  'Otro': { 'Solo yo': 8, 'De 2 a 10': 15, 'Más de 10': 20 }
};
function semaforoPanel_(guardado, rubro, respuestas) {
  const m = guardado.match(/^(VERDE|AMARILLO|ROJO)(?:\s+(\d+))?/);
  if (m) return { color: m[1].toLowerCase(), puntos: m[2] ? Number(m[2]) : null, estimado: false };
  const busca = reglas => { for (const r of respuestas) for (const [re, p] of reglas) if (re.test(r)) return p; return null; };
  const inversion = busca([[/^Hasta USD/, 5], [/^Entre USD/, 25], [/^Más de USD/, 35], [/^Prefiero que Nico/, 12]]);
  const rol = busca([[/^Sí, es/, 25], [/^Soy socio/, 20], [/^Trabajo ahí/, 10]]);
  const plazo = busca([[/^Lo antes posible$/, 20], [/^En 1 a 3 meses$/, 14], [/^Estoy viendo opciones$/, 4]]);
  const tabla = PUNTOS_RUBRO_PANEL[rubro] || {};
  let extra = null;
  respuestas.forEach(r => { if (extra === null && Object.prototype.hasOwnProperty.call(tabla, r)) extra = tabla[r]; });
  if (inversion === null || rol === null || plazo === null || extra === null) return { color: '', puntos: null, estimado: false };
  const puntos = inversion + rol + plazo + extra;
  return { color: puntos >= 80 ? 'verde' : puntos >= 46 ? 'amarillo' : 'rojo', puntos: puntos, estimado: true };
}

// ── Meta: campañas activas y eventos del píxel. Sin gasto, presupuesto ni costos. ──
function panelMeta_(dias, props) {
  const token = props.getProperty('META_ADS_TOKEN') || props.getProperty('CAPI_TOKEN');
  if (!token) return { campanas: { error: 'sin_token' }, pixel: { error: 'sin_token' } };
  const cache = CacheService.getScriptCache();
  const clave = 'panel-meta-v1-' + dias;
  const guardado = cache.get(clave);
  if (guardado) { try { return JSON.parse(guardado); } catch (e) {} }

  const out = { nombres: {} };
  const cuenta = 'act_' + AD_ACCOUNT_ID;
  const hoy = new Date();
  const dia = d => Utilities.formatDate(d, TZ_PANEL, 'yyyy-MM-dd');

  try {
    const todas = graph_(cuenta + '/campaigns', { fields: 'id,name,objective,effective_status', limit: 200 }, token).data || [];
    todas.forEach(c => { out.nombres[c.id] = c.name; });
    const activas = todas.filter(c => c.effective_status === 'ACTIVE');
    const filas = activas.length ? graph_(cuenta + '/insights', {
      level: 'campaign', limit: 200,
      fields: 'campaign_id,impressions,reach,inline_link_clicks,actions',
      time_range: JSON.stringify({ since: dia(new Date(hoy.getTime() - (dias - 1) * 86400000)), until: dia(hoy) }),
      filtering: JSON.stringify([{ field: 'campaign.id', operator: 'IN', value: activas.map(c => c.id) }])
    }, token).data || [] : [];
    const porId = {};
    filas.forEach(f => { porId[f.campaign_id] = f; });
    const OBJ = { OUTCOME_TRAFFIC: 'Tráfico', OUTCOME_LEADS: 'Clientes potenciales', OUTCOME_ENGAGEMENT: 'Interacción', OUTCOME_SALES: 'Ventas', OUTCOME_AWARENESS: 'Reconocimiento', OUTCOME_APP_PROMOTION: 'Promoción de app' };
    out.campanas = {
      lista: activas.map(c => {
        const f = porId[c.id] || {};
        const acc = {};
        (f.actions || []).forEach(a => { acc[a.action_type] = Number(a.value) || 0; });
        const imp = Number(f.impressions) || 0, clics = Number(f.inline_link_clicks) || 0;
        return {
          nombre: c.name, objetivo: OBJ[c.objective] || '',
          impresiones: imp, alcance: Number(f.reach) || 0, clics: clics,
          ctr: imp ? Math.round(clics / imp * 1000) / 10 : 0,
          visitas: acc.landing_page_view || 0,
          leads: acc['offsite_conversion.fb_pixel_lead'] || acc.lead || 0,
          chats: acc['onsite_conversion.messaging_conversation_started_7d'] || 0
        };
      })
    };
  } catch (e) { out.campanas = { error: 'meta', detalle: String(e.message).slice(0, 180) }; }

  try {
    (graph_(cuenta + '/ads', { fields: 'id,name', limit: 500 }, token).data || []).forEach(a => { out.nombres[a.id] = a.name; });
  } catch (e) {}

  try {
    const diasPixel = Math.min(dias, 7);
    const fin = Math.floor(hoy.getTime() / 1000);
    const horas = graph_(PIXEL_ID + '/stats', { aggregation: 'event', start_time: fin - diasPixel * 86400, end_time: fin, limit: 1000 }, token).data || [];
    const sumas = {};
    horas.forEach(h => (h.data || []).forEach(x => { sumas[x.value] = (sumas[x.value] || 0) + (Number(x.count) || 0); }));
    const NOMBRES = { PageView: 'Visitas a la landing', EvaluacionIniciada: 'Empezaron el formulario', CompleteRegistration: 'Dejaron sus datos', Lead: 'Lead (verde o amarillo)', LeadCalificado: 'Lead verde', Lead_Tibio: 'Lead amarillo', Lead_NoCalifica: 'Lead rojo', Contact: 'Abrieron WhatsApp' };
    out.pixel = {
      dias: diasPixel,
      eventos: Object.keys(NOMBRES).filter(k => sumas[k]).map(k => ({ nombre: NOMBRES[k], evento: k, n: sumas[k] }))
    };
  } catch (e) { out.pixel = { error: 'meta', detalle: String(e.message).slice(0, 180) }; }

  try { cache.put(clave, JSON.stringify(out), 600); } catch (e) {}
  return out;
}

function graph_(ruta, params, token) {
  const q = Object.keys(params).map(k => k + '=' + encodeURIComponent(params[k])).join('&');
  const r = UrlFetchApp.fetch('https://graph.facebook.com/' + CAPI_VERSION + '/' + ruta + '?' + q, { method: 'get', headers: { Authorization: 'Bearer ' + token }, muteHttpExceptions: true });
  let json = {};
  try { json = JSON.parse(r.getContentText()); } catch (e) {}
  if (r.getResponseCode() !== 200 || json.error) throw new Error((json.error && json.error.message) || ('Meta respondió ' + r.getResponseCode()));
  return json;
}

// Correr desde el editor para ver qué partes del panel tienen datos. No muestra datos de personas.
function probarPanel() {
  const props = PropertiesService.getScriptProperties();
  CacheService.getScriptCache().removeAll(DIAS_PANEL.map(d => 'panel-meta-v1-' + d));
  const meta = panelMeta_(30, props);
  const landing = panelLanding_(30, meta.nombres || {});
  const resumen = {
    clave_cargada: !!props.getProperty('PANEL_CLAVE'),
    token_campanas: props.getProperty('META_ADS_TOKEN') ? 'META_ADS_TOKEN' : props.getProperty('CAPI_TOKEN') ? 'CAPI_TOKEN' : 'ninguno',
    landing: landing.total, embudo: landing.embudo.map(e => e.n),
    campanas: meta.campanas.error ? meta.campanas : { activas: meta.campanas.lista.length },
    pixel: meta.pixel.error ? meta.pixel : { dias: meta.pixel.dias, eventos: meta.pixel.eventos.map(e => e.evento + ' ' + e.n) }
  };
  Logger.log(JSON.stringify(resumen));
  return resumen;
}

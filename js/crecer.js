import { general, niches as campaignNiches } from './crecer-preguntas.js';
import { verticals } from './verticales-preguntas.js?v=contacto-2';
import { debugDefaults } from './crecer-debug.js';
import { createLeadTracker } from './lead-tracking.js?v=contacto-2';

const params = new URLSearchParams(location.search);
const DEBUG = ['localhost', '127.0.0.1'].includes(location.hostname) && params.get('debug') === '1';
const vertical = document.body.dataset.vertical;
const contactFirst = document.body.hasAttribute('data-contact-first');
const niches = vertical ? verticals : campaignNiches;
const pinnedNiche = vertical || (Object.hasOwn(niches, params.get('n')) ? params.get('n') : '');
const storageKey = vertical
  ? `zigodev-${vertical}${DEBUG ? '-debug' : ''}-v1`
  : DEBUG ? 'zigodev-crecer-debug-v2' : 'zigodev-crecer-v2';
const whatsapp = '5491178258076';
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Píxel de Meta: si fbq no cargó (bloqueador, etc.), el formulario sigue funcionando igual.
function track(type, event, params = {}, options) {
  try {
    if (typeof window.fbq === 'function') window.fbq(type, event, params, options);
  } catch {
    // No frenamos el formulario por un error de medición.
  }
}

function trackingParams() {
  const niche = niches[state.niche];
  const budgetIndex = niche?.questions.findIndex(question => question.label === 'Inversión estimada') ?? -1;
  const params = { content_category: vertical || state.niche || 'general' };
  if (budgetIndex >= 0 && state.answers[budgetIndex]) params.presupuesto = state.answers[budgetIndex].value;
  return params;
}

const fields = [
  { name: 'nombre', label: 'Tu nombre', autocomplete: 'name', max: 80 },
  { name: 'negocio', label: 'Nombre del negocio', autocomplete: 'organization', max: 100 },
  {
    name: 'whatsapp',
    label: 'Tu WhatsApp',
    type: 'tel',
    autocomplete: 'tel',
    max: 30,
    help: 'Con código de área, sin 0 ni 15. Ej: 11 1234 5678'
  },
  vertical
    ? {
        name: 'presencia',
        label: 'Web o Instagram del negocio',
        optional: true,
        max: 100,
        placeholder: 'Sitio web o @usuario'
      }
    : {
        name: 'instagram',
        label: 'Instagram del negocio',
        optional: true,
        max: 60,
        placeholder: '@tunegocio'
      }
];

function loadDraft() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    if (saved?.pinnedNiche === pinnedNiche) return saved;
  } catch {
    // El formulario también funciona con el almacenamiento deshabilitado.
  }
  return {
    pinnedNiche,
    niche: pinnedNiche,
    stage: contactFirst ? 'business' : pinnedNiche ? 'question' : 'niche',
    index: 0,
    answers: [],
    contact: DEBUG ? { ...debugDefaults } : {},
    reference: 'ZD-' + crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8, '0').toUpperCase(),
    openedWhatsApp: false
  };
}

const state = loadDraft();
const trackProgress = vertical
  ? createLeadTracker(DEBUG ? '' : document.body.dataset.trackingEndpoint, vertical, state, storageKey, {
      contactFirst, questionCount: niches[vertical].questions.length
    })
  : () => {};
const container = document.querySelector('#questionnaire');
const card = document.querySelector('#filtro');
const progress = document.querySelector('#form-progress');
const fitList = document.querySelector('#fit-list');
const heroText = document.querySelectorAll('[data-niche]');

function persistDraft() {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // Las respuestas siguen disponibles en memoria.
  }
}

function saveDraft(immediate = false) {
  persistDraft();
  trackProgress(immediate);
}

function element(tag, attributes = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attributes)) {
    node.setAttribute(key, value);
  }
  node.append(...children);
  return node;
}

function icon(name) {
  const family = name === 'whatsapp' ? 'fa-brands' : 'fa-solid';
  return element('i', { class: `${family} fa-${name}`, 'aria-hidden': 'true' });
}

function action(text, className, handler, arrow) {
  const button = element('button', { type: 'button', class: className });
  if (arrow === 'arrow-left') button.append(icon(arrow));
  button.append(text);
  if (arrow === 'arrow-right') button.append(icon(arrow));
  button.addEventListener('click', handler);
  return button;
}

function screen(label, title, accent) {
  const heading = element(contactFirst ? 'h2' : 'h3', { class: 'question-title', id: 'current-question', tabindex: '-1' }, title);
  if (accent) heading.append(' ', element('span', {}, accent));
  return element('div', { class: 'form-step' }, element('p', { class: 'step-label' }, label), heading);
}

function optionGroup() {
  return element('div', { class: 'choices', role: 'group', 'aria-labelledby': 'current-question' });
}

function option(group, index, text, selected, choose) {
  const letter = 'ABCDE'[index];
  const button = element('button', {
    class: 'choice',
    type: 'button',
    'data-key': letter,
    'aria-pressed': String(Boolean(selected))
  }, element('span', { class: 'choice-key', 'aria-hidden': 'true' }, letter), element('span', {}, text));
  button.addEventListener('click', choose);
  group.append(button);
  return button;
}

function openStage(stage, index = state.index) {
  state.stage = stage;
  state.index = index;
  render(true);
}

function nicheScreen() {
  const view = screen('Para empezar', '¿Qué tipo de negocio tenés?');
  const group = optionGroup();
  Object.entries(niches).forEach(([key, niche], index) => {
    option(group, index, niche.name, state.niche === key, () => {
      if (state.niche !== key) {
        state.niche = key;
        state.answers = [];
        state.openedWhatsApp = false;
      }
      openStage('question', 0);
    });
  });
  view.append(group);
  return view;
}

function saveAnswer(value, custom = false) {
  const index = state.index;
  const questions = niches[state.niche].questions;
  if (index === 0 && !state.answers[0]) track('trackCustom', 'EvaluacionIniciada', trackingParams());
  state.answers[index] = { value, custom };
  state.openedWhatsApp = false;
  if (index + 1 === questions.length) {
    if (contactFirst && !state.registrationTracked) {
      track('track', 'CompleteRegistration', trackingParams());
      state.registrationTracked = true;
    }
    openStage(contactFirst ? 'review' : 'contact');
  } else {
    openStage('question', index + 1);
  }
}

function textAnswer(question, saved, custom) {
  const input = element('input', {
    type: 'text',
    name: 'respuesta',
    maxlength: '80',
    autocomplete: 'off',
    placeholder: custom ? 'Contanos cuál' : question.placeholder,
    'aria-describedby': 'answer-error'
  });
  if (custom) {
    input.setAttribute('aria-label', 'Contanos cuál');
  } else {
    input.setAttribute('aria-labelledby', 'current-question');
  }
  input.value = saved?.custom === custom ? saved.value : '';
  if (custom && input.value === 'Otro') input.value = '';
  if (contactFirst) input.required = true;
  const error = element('p', { class: 'error', id: 'answer-error', role: 'alert' });
  const button = element('button', { type: 'submit', class: 'primary-action' }, 'Seguir', icon('arrow-right'));
  const form = element('form', { class: 'text-answer' }, input, error, button);
  if (contactFirst) form.noValidate = true;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const value = input.value.trim();
    if ((contactFirst || !custom) && value.length < 2) {
      error.textContent = custom ? 'Contanos qué otro proceso querés resolver.' : 'Contanos en dos o tres palabras.';
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      return;
    }
    saveAnswer(value || 'Otro', custom);
  });
  return form;
}

function questionScreen() {
  const index = state.index;
  const questions = niches[state.niche].questions;
  const question = questions[index];
  const saved = state.answers[index];
  const position = `Pregunta ${index + 1} de ${questions.length}`;
  const view = screen(contactFirst ? `Paso ${index + 2} de ${questions.length + 1} · ${position}` : position, question.title);
  if (question.help) view.append(element('p', { class: 'form-note' }, question.help));

  if (question.options) {
    const group = optionGroup();
    let customForm;
    question.options.forEach((answer, optionIndex) => {
      const custom = question.customOption && answer === 'Otro';
      const selected = custom ? saved?.custom : saved?.value === answer && !saved.custom;
      const button = option(group, optionIndex, answer, selected, () => {
        if (!custom) {
          saveAnswer(answer);
          return;
        }
        for (const choice of group.children) choice.setAttribute('aria-pressed', String(choice === button));
        customForm ??= textAnswer(question, saved, true);
        group.after(customForm);
        customForm.querySelector('input').focus();
      });
    });
    view.append(group);
    if (saved?.custom) {
      customForm = textAnswer(question, saved, true);
      view.append(customForm);
    }
  } else {
    view.append(textAnswer(question, saved, false));
  }

  if (index > 0 || !pinnedNiche || contactFirst) {
    view.append(action('Atrás', 'back-action', () => {
      if (index > 0) openStage('question', index - 1);
      else openStage(contactFirst ? 'business' : 'niche');
    }, 'arrow-left'));
  }
  return view;
}

function contactError(field, rawValue) {
  const value = (rawValue || '').trim();
  switch (field.name) {
    case 'negocio':
      return value.length < 2 ? 'Escribí el nombre de tu negocio.' : '';
    case 'nombre':
      return value.length < 2 ? 'Escribí tu nombre.' : '';
    case 'whatsapp': {
      const digits = value.replace(/\D/g, '');
      if (!/^\d{8,15}$/.test(digits) || (contactFirst && !/^\+?[\d\s().-]+$/.test(value))) {
        return 'Ingresá un WhatsApp con código de área, por ejemplo 11 1234 5678.';
      }
      return '';
    }
  }
  return '';
}

// Los borradores anteriores pedían el contacto al final y usaban otros presupuestos.
function resumeContactFirst() {
  state.contact ||= {};
  state.answers = Array.isArray(state.answers) ? state.answers : [];
  const questions = niches[vertical].questions;
  const pending = questions.findIndex((question, index) => {
    const answer = state.answers[index];
    if (!answer?.value?.trim()) return true;
    if (question.customOption && answer.custom) return answer.value.trim().length < 2 || answer.value === 'Otro';
    return question.options ? !question.options.includes(answer.value) : answer.value.trim().length < 2;
  });
  const last = questions.length - 1;
  state.index = Math.min(Math.max(Number.isInteger(state.index) ? state.index : 0, 0), pending < 0 ? last : pending);
  const validContact = fields.every(field => !contactError(field, state.contact[field.name]));
  if (validContact && state.stage === 'review' && state.openedWhatsApp &&
      questions.every((_, index) => state.answers[index]?.value?.trim())) {
    state.contactConfirmed = true;
    state.registrationTracked = true;
    return;
  }
  if (pending >= 0 && state.answers[pending]) state.answers[pending] = null;
  if (!validContact || (!state.contactConfirmed && state.stage !== 'review')) {
    state.contactConfirmed = false;
    state.stage = 'business';
    return;
  }
  state.contactConfirmed = true;
  if (state.stage === 'contact' || (state.stage === 'review' && pending >= 0)) {
    state.stage = pending < 0 ? 'review' : 'question';
    state.index = pending < 0 ? last : pending;
  }
}

function contactScreen() {
  const business = state.stage === 'business';
  const view = business ? screen('Paso 1 de 7 · Contacto', '¿Cómo contactamos a tu negocio?')
    : screen('Casi listo', 'Dejanos tus datos', 'y seguimos por WhatsApp');
  if (business) view.append(element('p', { class: 'form-note' },
    'Los tres campos de contacto son obligatorios. Después siguen seis preguntas sobre tu proyecto.'));
  const form = element('form', { novalidate: '' });
  const grid = element('div', { class: 'contact-fields' });
  const controls = fields.map(field => {
    const id = `contact-${field.name}`;
    const label = element('label', { for: id }, field.label);
    if (field.optional && !business) label.append(' ', element('small', {}, '(opcional)'));
    const input = element('input', {
      id,
      name: field.name,
      type: field.type || 'text',
      autocomplete: field.autocomplete || 'off',
      maxlength: String(field.max),
      'aria-describedby': field.help ? `${id}-help ${id}-error` : `${id}-error`
    });
    input.required = !field.optional;
    if (field.placeholder) input.placeholder = field.placeholder;
    input.value = state.contactDraft?.[field.name] ?? state.contact[field.name] ?? '';
    input.addEventListener('input', () => {
      if (contactFirst) {
        // Al editar guardamos un borrador local. Solo enviamos datos confirmados a la planilla.
        state.contactDraft ||= {};
        state.contactDraft[field.name] = input.value;
        persistDraft();
      } else {
        state.contact[field.name] = input.value;
        state.openedWhatsApp = false;
        saveDraft();
      }
    });
    const row = element('div', { class: 'contact-field' }, label, input);
    if (field.help) row.append(element('p', { class: 'field-help', id: `${id}-help` }, field.help));
    const error = element('p', { class: 'error', id: `${id}-error`, 'aria-live': 'polite' });
    row.append(error);
    if (business && field.optional) {
      const details = element('details', { class: 'optional-contact' },
        element('summary', {}, 'Agregar web o Instagram (opcional)'), row);
      details.open = Boolean(input.value);
      grid.append(details);
    } else {
      grid.append(row);
    }
    return { field, input, error };
  });

  const cta = business ? 'Guardar y empezar' : 'Seguir';
  const note = business
    ? 'Al continuar, guardamos tu contacto para que Nico pueda escribirte por esta consulta.'
    : 'Usamos estos datos solo para responderte por esta consulta.';
  const submit = element('button', { type: 'submit', class: 'primary-action' }, cta);
  const notice = element('p', { class: 'form-note' }, note);
  if (business) form.append(grid, notice, submit);
  else {
    submit.append(icon('arrow-right'));
    form.append(grid, submit, notice);
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = {};
    let firstInvalid;
    for (const { field, input, error } of controls) {
      const value = input.value.trim().replace(/\s+/g, ' ');
      const message = contactError(field, value);
      values[field.name] = value;
      error.textContent = message;
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        firstInvalid ||= input;
      } else {
        input.removeAttribute('aria-invalid');
      }
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }
    for (const [name, value] of Object.entries(values)) {
      if (state.contact[name] !== value) state.openedWhatsApp = false;
      state.contact[name] = value;
      if (state.contactDraft) delete state.contactDraft[name];
    }
    if (business) {
      state.contactConfirmed = true;
      openStage('question');
    } else {
      track('track', 'CompleteRegistration', trackingParams());
      openStage('review');
    }
  });

  view.append(form);
  if (!business) view.append(action('Atrás', 'back-action', () => openStage('question'), 'arrow-left'));
  return view;
}

function whatsappMessage() {
  const niche = niches[state.niche];
  const contact = state.contact;
  const lines = [
    `Hola, soy ${contact.nombre} de ${contact.negocio}. Completé el formulario de ZigoDev:`
  ];
  if (state.niche !== 'otro') lines.push(`• ${vertical ? 'Consulta' : 'Rubro'}: ${niche.name}`);
  niche.questions.forEach((question, index) => {
    lines.push(`• ${question.label}: ${state.answers[index].value}`);
  });
  lines.push(`• WhatsApp: ${contact.whatsapp}`);
  if (contact.presencia) lines.push(`• Web / Instagram: ${contact.presencia}`);
  if (contact.instagram) {
    const handle = contact.instagram.replace(/^.*instagram\.com\//i, '').replace(/^@+/, '').split(/[/?#]/)[0];
    if (handle) lines.push(`• Instagram: @${handle}`);
  }
  lines.push(`Ref. ${state.reference}`);
  return lines.join('\n');
}

function reviewScreen() {
  const view = contactFirst ? screen('Último paso', 'Tu consulta está lista')
    : screen('Último paso', 'Mandanos', 'el mensaje');
  const text = whatsappMessage();
  const cta = contactFirst ? 'Abrir WhatsApp para enviar' : 'Enviar por WhatsApp';
  const label = element('span', {}, state.openedWhatsApp ? 'Abrir WhatsApp de nuevo' : cta);
  const status = element('p', { class: 'whatsapp-status', role: 'status' });
  if (state.openedWhatsApp) status.textContent = 'Si ya mandaste el mensaje, te respondemos por ahí.';
  const link = element('a', {
    class: 'primary-action',
    href: `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`,
    target: '_blank',
    rel: 'noopener noreferrer'
  }, icon('whatsapp'), label);
  function recordClick() {
    if (!state.openedWhatsApp) track('track', 'Lead', trackingParams(), { eventID: state.reference });
    state.openedWhatsApp = true;
    saveDraft(true);
    label.textContent = 'Abrir WhatsApp de nuevo';
    status.textContent = 'Si ya mandaste el mensaje, te respondemos por ahí.';
  }
  link.addEventListener('click', recordClick);
  const fallback = element('a', {
    href: contactFirst ? link.href : `https://wa.me/${whatsapp}`
  }, '+54 9 11 7825-8076');
  if (contactFirst) fallback.addEventListener('click', recordClick);
  view.append(
    element('p', { class: 'form-note' }, 'Abrí WhatsApp con tus respuestas ya escritas y enviá el mensaje.'),
    link,
    status,
    element('div', { class: 'review-header' },
      element('span', { class: 'step-label' }, 'Esto es lo que se manda'),
      action('Corregir', 'text-action', () => openStage(contactFirst ? 'business' : 'question', 0))
    ),
    element('p', { class: 'message-preview' }, text),
    element('p', { class: 'form-note' }, '¿No se abrió WhatsApp? Escribinos al ',
      fallback,
      ` y pasanos la referencia ${state.reference}.`)
  );
  return view;
}

const screens = {
  business: contactScreen,
  niche: nicheScreen,
  question: questionScreen,
  contact: contactScreen,
  review: reviewScreen
};
let displayedNiche;

function render(focus = false) {
  container.replaceChildren(screens[state.stage]());
  const total = niches[state.niche]?.questions.length ?? 6;
  const start = contactFirst ? 1 : 0;
  const completed = { business: 0, niche: 0, question: start + state.index, contact: total, review: total + 1 };
  progress.max = total + 1;
  progress.value = completed[state.stage];

  if (displayedNiche !== state.niche) {
    const copy = niches[state.niche] || general;
    if (!vertical) for (const node of heroText) node.textContent = copy[node.dataset.niche];
    if (fitList) fitList.replaceChildren(...copy.fit.map(text => element('li', {}, icon('check'), text)));
    if (!vertical) document.title = `Publicidad en redes para ${copy.audience} | ZigoDev`;
    displayedNiche = state.niche;
  }

  if (focus || !contactFirst) saveDraft(true);
  if (focus) {
    const heading = container.querySelector('#current-question');
    heading.focus({ preventScroll: true });
    const rect = heading.getBoundingClientRect();
    const headerHeight = document.querySelector('.campaign-header').offsetHeight;
    if (rect.top < headerHeight + 12 || rect.bottom > innerHeight) {
      card.scrollIntoView({ behavior: motion.matches ? 'instant' : 'smooth' });
    }
  }
}

document.addEventListener('keydown', event => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
  if (event.target.closest('input, textarea, select, [contenteditable]')) return;
  if (!/^[a-e]$/i.test(event.key)) return;
  const button = container.querySelector(`[data-key="${event.key.toUpperCase()}"]`);
  if (!button) return;
  const { top, bottom } = button.getBoundingClientRect();
  if (bottom <= document.querySelector('.campaign-header').offsetHeight || top >= innerHeight) return;
  event.preventDefault();
  button.click();
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('[data-reveal]').forEach(node => observer.observe(node));
}

const retryContact = contactFirst && state.contactConfirmed && !state.openedWhatsApp;
if (contactFirst) resumeContactFirst();
render();
if (retryContact) trackProgress(true);

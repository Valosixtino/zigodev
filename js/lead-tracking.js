export function createLeadTracker(endpoint, vertical, state, storageKey, { contactFirst = false, questionCount } = {}) {
  let timer;

  function send() {
    timer = undefined;
    state.trackingRevision = (state.trackingRevision || 0) + 1;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // El envío funciona aunque el navegador bloquee el almacenamiento.
    }

    const payload = {
      vertical,
      id: state.reference,
      version: state.trackingRevision,
      stage: state.stage,
      // La planilla ya admite seis casilleros vacíos para un contacto con cero respuestas.
      answers: Array.from({ length: contactFirst ? questionCount : state.answers.length },
        (_, index) => state.answers[index]?.value || ''),
      contact: {
        nombre: state.contact.nombre || '',
        negocio: state.contact.negocio || '',
        whatsapp: state.contact.whatsapp || '',
        presencia: state.contact.presencia || ''
      },
      openedWhatsApp: state.openedWhatsApp
    };
    const body = new Blob([JSON.stringify(payload)], { type: 'text/plain;charset=UTF-8' });
    try {
      if (navigator.sendBeacon?.(endpoint, body)) return;
    } catch {
      // Algunos navegadores integrados bloquean sendBeacon.
    }
    fetch(endpoint, { method: 'POST', mode: 'no-cors', keepalive: true, body }).catch(() => {});
  }

  function schedule(immediate = false) {
    if (!endpoint || (contactFirst ? !state.contactConfirmed : !state.answers.some(Boolean))) return;
    clearTimeout(timer);
    if (immediate) send();
    else timer = setTimeout(send, 600);
  }

  window.addEventListener('pagehide', () => {
    if (timer) {
      clearTimeout(timer);
      send();
    }
  });
  if (contactFirst) window.addEventListener('online', () => schedule(true));

  return schedule;
}

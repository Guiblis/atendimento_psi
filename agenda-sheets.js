const AGENDA_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxBv_eJVQ5dJ6_7lgB1RTNMO4VtlKCgaMPUmsOa_5WgVBvPMf77CMoid9OiL5bwNg/exec';
const AGENDA_URL_KEY = 'psi_agenda_script_url_v1';
const AGENDA_TOKEN_KEY = 'psi_agenda_token_v1';

function getAgendaConfig() {
  const url = (localStorage.getItem(AGENDA_URL_KEY) || AGENDA_SCRIPT_URL || '').trim();
  const token = (localStorage.getItem(AGENDA_TOKEN_KEY) || '').trim();
  return { url, token };
}

function configurarAgendaSheets(url, token) {
  if (typeof url === 'string') localStorage.setItem(AGENDA_URL_KEY, url.trim());
  if (typeof token === 'string') localStorage.setItem(AGENDA_TOKEN_KEY, token.trim());
}

async function salvarHorarioNaPlanilha({ data, horario, codigo, modalidade, status = 'Agendado' }) {
  const { url, token } = getAgendaConfig();
  if (!url) {
    return { ok: false, motivo: 'URL_NAO_CONFIGURADA' };
  }

  const payload = {
    data: data || '',
    horario: horario || '',
    codigo: codigo || '',
    modalidade: modalidade || 'Presencial',
    status: status || 'Agendado',
    ...(token ? { token } : {})
  };

  await fetch(url, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  return { ok: true };
}

async function buscarAtendimentosDoDia(dataIso) {
  const { url, token } = getAgendaConfig();
  if (!url) return { ok: false, motivo: 'URL_NAO_CONFIGURADA', atendimentos: [] };

  const params = new URLSearchParams({
    data: dataIso || new Date().toISOString().slice(0, 10),
    ...(token ? { token } : {})
  });

  const resp = await fetch(`${url}?${params.toString()}`);
  return await resp.json();
}

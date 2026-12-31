
const AGENDA_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzXUz175-99EYcgIEzxWZfbkyV-C7TywFzqq_7XefPeJd8iedgaKpBVYmXKqhXoPGcY/exec';
async function salvarHorarioNaPlanilha({ data, horario, codigo, modalidade, status = 'Agendado' }) {
  if (!AGENDA_SCRIPT_URL) {
    return { ok: false, motivo: 'URL_NAO_CONFIGURADA' };
  }

  const payload = {
    data: data || '',
    horario: horario || '',
    codigo: codigo || '',
    modalidade: modalidade || 'Presencial',
    status: status || 'Agendado'
  };

  await fetch(AGENDA_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors', 
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  return { ok: true };
}
async function buscarAtendimentosDoDia(dataIso) {
  const { url, token } = getAgendaConfig(); // ou use sua AGENDA_SCRIPT_URL
  if (!url) return { ok: false, motivo: 'URL_NAO_CONFIGURADA', atendimentos: [] };

  const params = new URLSearchParams({
    data: dataIso || new Date().toISOString().slice(0, 10),
    ...(token ? { token } : {})
  });

  const resp = await fetch(`${url}?${params.toString()}`);
  return await resp.json();
}

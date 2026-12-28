// Cole aqui a URL gerada em: Extensões -> Apps Script -> Implantar -> App da Web
const AGENDA_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzXUz175-99EYcgIEzxWZfbkyV-C7TywFzqq_7XefPeJd8iedgaKpBVYmXKqhXoPGcY/exec';

/**
 * Envia apenas dados de agenda (sem relatos clínicos) para a aba "Agenda"
 * da planilha Agenda_Atendimentos.
 */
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
    mode: 'no-cors', // Necessário para Apps Script em sites estáticos (GitHub Pages)
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  return { ok: true };
}
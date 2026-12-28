const AGENDA_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzXUz175-99EYcgIEzxWZfbkyV-C7TywFzqq_7XefPeJd8iedgaKpBVYmXKqhXoPGcY/exec';

async function salvarHorarioNaPlanilha({ data, horario, codigo, modalidade, status = 'Agendado' }) {
  if (!AGENDA_SCRIPT_URL) return;

  await fetch(AGENDA_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data, horario, codigo, modalidade, status })
  });
}
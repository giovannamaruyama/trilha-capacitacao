// Progresso das trilhas de capacitação. Cole este código em Extensões > Apps Script da planilha.
// Abas usadas: "Membros" (Trilha | Nome) e "Progresso" (Trilha | Membro | Etapa | Título | Concluída em).

const ABA_MEMBROS = 'Membros';
const ABA_PROG = 'Progresso';

// Rode uma vez (botão Executar) para criar as abas com os cabeçalhos.
function configurar() {
  const ss = SpreadsheetApp.getActive();
  if (!ss.getSheetByName(ABA_MEMBROS)) ss.insertSheet(ABA_MEMBROS).appendRow(['Trilha', 'Nome']);
  if (!ss.getSheetByName(ABA_PROG)) ss.insertSheet(ABA_PROG).appendRow(['Trilha', 'Membro', 'Etapa', 'Título', 'Concluída em']);
}

function doGet(e) {
  const p = e.parameter || {};
  let out;
  try {
    if (p.acao === 'membros') out = { membros: membros(p.trilha, p.nome) };
    else if (p.acao === 'progresso') out = { etapas: progresso(p.trilha, p.membro) };
    else if (p.acao === 'marcar') out = marcar(p);
    else out = { erro: 'ação inválida' };
  } catch (err) {
    out = { erro: String(err.message || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

const norm = s => String(s == null ? '' : s).trim().toLowerCase();
function linhas(aba) {
  const sh = SpreadsheetApp.getActive().getSheetByName(aba);
  if (!sh) throw new Error('Aba "' + aba + '" não existe. Rode configurar().');
  const v = sh.getDataRange().getValues();
  v.shift();
  return v;
}

// Na aba Membros, a coluna Trilha aceita o nome ("Data Science") ou o código ("data-science").
function membros(trilha, nome) {
  const ok = [norm(trilha), norm(nome)];
  const lista = linhas(ABA_MEMBROS)
    .filter(r => r[1] && ok.indexOf(norm(r[0])) >= 0)
    .map(r => String(r[1]).trim());
  return Array.from(new Set(lista)).sort((a, b) => a.localeCompare(b, 'pt-BR'));
}

function progresso(trilha, membro) {
  return linhas(ABA_PROG)
    .filter(r => norm(r[0]) === norm(trilha) && norm(r[1]) === norm(membro))
    .map(r => String(r[2]));
}

function marcar(p) {
  if (membros(p.trilha, p.nome).map(norm).indexOf(norm(p.membro)) < 0) return { erro: 'nome não cadastrado nesta área' };
  if (!p.etapa) return { erro: 'etapa vazia' };
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = SpreadsheetApp.getActive().getSheetByName(ABA_PROG);
    const v = sh.getDataRange().getValues();
    for (let i = v.length - 1; i >= 1; i--) {
      if (norm(v[i][0]) === norm(p.trilha) && norm(v[i][1]) === norm(p.membro) && String(v[i][2]) === String(p.etapa)) sh.deleteRow(i + 1);
    }
    if (p.feito === '1') sh.appendRow([p.trilha, String(p.membro).trim(), p.etapa, p.titulo || '', new Date()]);
  } finally {
    lock.releaseLock();
  }
  return { ok: true };
}

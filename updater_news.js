// ════════════════════════════════════════════════════════════════════════
//  NOVIDADES (25/dez/2026, pedido do dono)
//  ---------------------------------------------------------------------
//  Os itens do release_history.json são frases do tipo "TÍTULO: texto". Este
//  módulo separa as duas partes e tira o título das maiúsculas, para as duas
//  páginas que os mostram: o ATUALIZADOR (index.html), que passa uma novidade
//  de cada vez enquanto grava, e a LINHA DO TEMPO (timeline.html).
//
//  As maiúsculas saem sem lista de nomes para manter: a grafia de cada palavra
//  é a que o próprio arquivo mais usa no meio das frases (Kemper, Wi-Fi, SysEx,
//  setlist). Palavra que só existe em título fica como está (GT-1000, uma marca
//  nova), que é o erro menos feio. Só com as notas de UMA versão à mão (a lista
//  não carregou), a palavra comum desconhecida vai para minúsculas.
// ════════════════════════════════════════════════════════════════════════

// Palavras que só aparecem em título, ou que o texto escreve de outro jeito.
const KNOWN = {
  usb: 'USB', host: 'HOST', sysex: 'SysEx', kemper: 'Kemper', tonex: 'TONEX', ampero: 'Ampero', 'tank-g': 'Tank-G', neural: 'Neural', valeton: 'Valeton', darkglass: 'Darkglass', anagram: 'Anagram',
  soran: 'Soran', hotone: 'Hotone', freqlux: 'Freqlux', willtone: 'WillTone', strymon: 'Strymon', mobius: 'Mobius',
  amigável: 'amigável', chamada: 'chamada', configurar: 'configurar', correção: 'correção', correções: 'correções',
  girar: 'girar', grupos: 'grupos', guiado: 'guiado', híbrido: 'híbrido', minimalista: 'minimalista', novidades: 'novidades',
  repouso: 'repouso', seguir: 'seguir', teste: 'teste', timer: 'timer', estendida: 'estendida', disparo: 'disparo',
};

const clean = (s) => String(s == null ? '' : s).replace(/\s*\n\s*/g, ' ').trim();
const isCaps = (t) => {
  const l = t.replace(/[^\p{L}]/gu, '');
  return l.length > 1 && l.replace(/[^\p{Lu}]/gu, '').length / l.length >= .5;
};
const upFirst = (s) => s.replace(/^(["“'(]*)(\p{Ll})/u, (m, a, b) => a + b.toUpperCase());

// "TÍTULO: texto" → { t, b }. Sem título em maiúsculas, a frase inteira é o texto.
export function splitNews(item) {
  const s = clean(item);
  const m = /^(.{2,90}?):\s+(\S.*)$/u.exec(s);
  return m && isCaps(m[1]) ? { t: m[1], b: upFirst(m[2]) } : { t: '', b: upFirst(s) };
}

// Devolve a função que escreve um título em maiúsculas do jeito que o arquivo
// escreve aquelas palavras no meio do texto.
export function newsCaser(releases) {
  const seen = new Map(), few = (releases || []).length < 5;
  const strip = (w) => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}+″]+$/gu, '');
  for (const r of releases || []) {
    for (const it of r.items || []) {
      // a primeira palavra da frase tem maiúscula por outro motivo: não conta
      for (const phrase of splitNews(it).b.split(/(?:[.:;!?)]\s+)|\s[—–]\s/u)) {
        for (const raw of phrase.split(/\s+/).slice(1)) {
          const w = strip(raw);
          if (!w) continue;
          const k = w.toLowerCase();
          const f = seen.get(k) || {};
          f[w] = (f[w] || 0) + 1;
          seen.set(k, f);
        }
      }
    }
  }
  const word = (raw) => {
    const w = strip(raw);
    if (!w || w !== w.toUpperCase()) return raw;          // já está em minúsculas
    const k = w.toLowerCase();
    const f = seen.get(k);
    const best = KNOWN[k] || (f && Object.keys(f).sort((a, b) => f[b] - f[a])[0]);
    if (!best && few && /^\p{L}{4,}$/u.test(w)) return raw.replace(w, k);
    return best ? raw.replace(w, best) : raw;
  };
  return (title) => {
    const words = clean(title).split(' ').map(word);
    // STOMP é um modo do footswitch; "Stomp", só no nome da Ampero II Stomp
    words.forEach((w, i) => { if (w === 'Stomp' && words[i - 1] !== 'II') words[i] = 'STOMP'; });
    return upFirst(words.join(' '));
  };
}

// Corta no fim de uma frase quando o texto passa de `max` letras (a novidade
// passa na tela por alguns segundos; o texto inteiro está na linha do tempo).
export function shortNews(text, max = 280) {
  const s = clean(text);
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('; '));
  return end > 90 ? cut.slice(0, end) + '.' : cut.replace(/\s+\S*$/, '') + '…';
}

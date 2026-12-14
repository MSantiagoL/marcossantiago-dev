// O fio do meio da página: o nome que o visitante digita e o plano que escolhe
// seguem para o resumo dos planos e para o fecho.

// Os planos, o plano marcado e a terminação marcada vêm do HTML (src/sections/planos.html e dominio.html): o nome de
// cada plano é o texto de .plano__nome, o marcado é o que tem aria-checked="true", a terminação é a de aria-pressed.
export const PLANOS = {};
document.querySelectorAll('[data-planos] .plano').forEach((l) => {
  PLANOS[l.dataset.plano] = {
    nome: l.querySelector('.plano__nome')?.textContent.trim() ?? l.dataset.plano,
    spec: l.querySelector('.plano__spec')?.textContent.trim() ?? '',
  };
});
const marcado = document.querySelector('[data-planos] .plano[aria-checked="true"]') ?? document.querySelector('[data-planos] .plano');
const tldMarcada = document.querySelector('[data-tlds] .tld__escolher[aria-pressed="true"]')?.closest('.tld') ?? document.querySelector('[data-tlds] .tld');
// o nome de exemplo é o placeholder da busca ("seunegocio"); sem a busca, o domínio escrito no resumo ou no fecho
const escrito = document.querySelector('[data-dominio]')?.textContent.trim() ?? '';
const exemplo = document.querySelector('.busca__input')?.placeholder || escrito.split('.')[0] || 'seuprojeto';

const estado = {
  nome: '',
  tld: tldMarcada?.dataset.tld ?? '',
  plano: marcado?.dataset.plano ?? '',
  ciclo: 'mensal',
  precos: {}, // preenchido por planos.js: { site: { mensal: '19,90', anual: '15,90' }, ... }
};
const ouvintes = new Set();

export function definir(parcial) {
  Object.assign(estado, parcial);
  ouvintes.forEach(f => f(estado));
}
export function ouvir(f) {
  ouvintes.add(f);
  f(estado);
}
export const ler = () => estado;
export const dominio = e => `${e.nome || exemplo}${e.tld}`;

const WHATSAPP = 'https://wa.me/5511993795687';

export function textoWhatsApp({ projeto, email } = {}) {
  const e = ler();
  const nome = (projeto ?? e.nome ?? '').trim();
  const plano = PLANOS[e.plano];
  const partes = ['Olá, Marcos. Quero um orçamento.'];
  if (plano?.nome) {
    const detalhe = plano.spec ? `${plano.nome} — ${plano.spec}` : plano.nome;
    partes.push(`Serviço: ${detalhe}.`);
  }
  if (nome) partes.push(`Projeto: ${nome}.`);
  if (email) partes.push(`Meu e-mail: ${email}.`);
  return partes.join(' ');
}

export function urlWhatsApp(extra) {
  return `${WHATSAPP}?text=${encodeURIComponent(textoWhatsApp(extra))}`;
}

export function abrirWhatsApp(extra) {
  const url = urlWhatsApp(extra);
  const janela = window.open(url, '_blank', 'noopener');
  if (!janela) window.location.href = url;
}

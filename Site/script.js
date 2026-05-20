/* ══════════════════════════════════════════════
   script.js — Comportamento da Página MVP
   Funções: carrossel · navScroll · menuMobile
            anoAtual · contador · formulario
   ══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  carrossel();
  navScroll();
  menuMobile();
  anoAtual();
  contador();
  formulario();
});

/* ── 1. CARROSSEL ──────────────────────────────
   Troca slides automaticamente a cada 5s.
   classList.add/remove controla qual fica visível. */
function carrossel() {
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.dot');
  let atual = 0, timer;

  function ir(n) {
    slides[atual].classList.remove('ativo');
    dots[atual].classList.remove('ativo');
    atual = (n + slides.length) % slides.length; // circular
    slides[atual].classList.add('ativo');
    dots[atual].classList.add('ativo');
  }

  function reiniciar() { clearInterval(timer); timer = setInterval(() => ir(atual + 1), 5000); }

  document.getElementById('prev').onclick = () => { ir(atual - 1); reiniciar(); };
  document.getElementById('next').onclick = () => { ir(atual + 1); reiniciar(); };
  dots.forEach(d => d.onclick = () => { ir(+d.dataset.i); reiniciar(); });

  reiniciar(); // inicia
}

/* ── 2. NAV SCROLL ─────────────────────────────
   Adiciona .solido ao nav quando rolar > 80px. */
function navScroll() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () =>
    nav.classList.toggle('solido', window.scrollY > 80)
  );
}

/* ── 3. MENU MOBILE ────────────────────────────
   Toggle da classe .aberto no <ul> do menu. */
function menuMobile() {
  const btn  = document.getElementById('btnMenu');
  const menu = document.querySelector('#nav ul');
  btn.onclick = () => menu.classList.toggle('aberto');
  menu.querySelectorAll('a').forEach(a => a.onclick = () => menu.classList.remove('aberto'));
}

/* ── 4. ANO ATUAL ──────────────────────────────
   Insere o ano automaticamente no footer. */
function anoAtual() {
  document.getElementById('ano').textContent = new Date().getFullYear();
}

/* ── 5. CONTADOR DE VISITAS ────────────────────
   localStorage salva o valor entre visitas. */
function contador() {
  const v = (parseInt(localStorage.getItem('v')) || 0) + 1;
  localStorage.setItem('v', v);
  const el = document.getElementById('contador');
  let n = 0;
  const t = setInterval(() => {
    n = Math.min(n + Math.ceil(v / 30), v);
    el.textContent = n;
    if (n >= v) clearInterval(t);
  }, 40);
}

/* ── 6. FORMULÁRIO ─────────────────────────────
   preventDefault evita recarregar a página. */
function formulario() {
  document.getElementById('form').addEventListener('submit', e => {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    const res  = document.getElementById('resposta');
    res.textContent = `✅ Obrigado, ${nome}! Mensagem recebida.`;
    res.style.color = '#0f6e56';
    e.target.reset();
    setTimeout(() => res.textContent = '', 4000);
  });
}

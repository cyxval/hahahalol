(() => {
  'use strict';

  const body = document.body;
  const sceneStatus = document.getElementById('sceneStatus');
  const crackLayer = document.getElementById('crackLayer');
  const intruderScene = document.getElementById('intruderScene');
  const blackout = document.getElementById('blackout');
  const mobileMenuButton = document.getElementById('mobileMenu');
  const loginButton = document.getElementById('loginButton');
  const mainNav = document.querySelector('.main-nav');

  if (!crackLayer || !intruderScene || !blackout) {
    console.error('Scene elements are missing. Check index.html.');
    return;
  }

  // Normal mode: 30 seconds. Add ?fast=1 to the URL for a 2.5-second preview.
  const params = new URLSearchParams(window.location.search);
  const delayBeforeScene = params.has('fast') ? 2500 : 30000;
  let timers = [];

  function later(callback, delay) {
    const timer = window.setTimeout(callback, delay);
    timers.push(timer);
  }

  function announce(message) {
    if (sceneStatus) sceneStatus.textContent = message;
  }

  function startSequence() {
    if (body.classList.contains('cracking') || body.classList.contains('blacked')) return;

    // Stage 1 — the glass begins to fracture.
    announce('Внимание. Обнаружена визуальная аномалия.');
    body.classList.add('cracking');

    // Stage 2 — the masked figure rises into view.
    later(() => {
      body.classList.add('intruder-active');
      announce('ANONYMOUS. HELLO, WORLD.');
    }, 1250);

    // Stage 3 — signal distortion and visual interference.
    later(() => {
      body.classList.add('glitching');
      announce('Сигнал нестабилен.');
    }, 5800);

    // Stage 4 — the scene smears away into complete darkness.
    later(() => {
      body.classList.add('blacking');
      announce('Соединение потеряно.');
    }, 8100);

    later(() => {
      body.classList.add('blacked');
      body.classList.remove('cracking', 'intruder-active', 'glitching', 'blacking');
      announce('');
    }, 9650);
  }

  // The 30-second timer starts as soon as the page is opened.
  later(startSequence, delayBeforeScene);

  // The mobile navigation is a normal, harmless part of the demo portal.
  if (mobileMenuButton && mainNav) {
    mobileMenuButton.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('mobile-open');
      mobileMenuButton.setAttribute('aria-expanded', String(isOpen));
      mobileMenuButton.textContent = isOpen ? '×' : '☰';
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('mobile-open');
        mobileMenuButton.setAttribute('aria-expanded', 'false');
        mobileMenuButton.textContent = '☰';
      });
    });
  }

  // A small notice makes it explicit that the portal is a fictional demo.
  if (loginButton) {
    loginButton.addEventListener('click', () => {
      let notice = document.getElementById('demoNotice');
      if (!notice) {
        notice = document.createElement('div');
        notice.id = 'demoNotice';
        notice.className = 'demo-notice';
        notice.setAttribute('role', 'status');
        notice.textContent = 'Это демонстрационный портал. Авторизация здесь не выполняется.';
        document.body.appendChild(notice);
      }
      notice.classList.add('show');
      window.setTimeout(() => notice.classList.remove('show'), 3200);
    });
  }

  // Press R after the blackout to replay the experience without re-opening the URL.
  document.addEventListener('keydown', (event) => {
    if (event.key && event.key.toLowerCase() === 'r' && body.classList.contains('blacked')) {
      timers.forEach(window.clearTimeout);
      timers = [];
      body.classList.remove('cracking', 'intruder-active', 'glitching', 'blacking', 'blacked');
      later(startSequence, 500);
    }
  });
})();

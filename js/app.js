'use strict';
const dialog = document.querySelector('#module');
const title = document.querySelector('#module-title');
const names = {quran:'Al-Quran Rasm Uthmani',tawaf:'Tawaf Counter',sai:'Sa’i Counter',zikir:'Zikir Counter',dua:'Koleksi Doa',guide:'Panduan Haji',countdown:'Countdown to Hajj',daily:'Amalan Harian',prep:'Persediaan Haji',khatam:'Tracker Khatam',expense:'Perbelanjaan',journal:'Jurnal',settings:'Tetapan'};
document.querySelectorAll('[data-module]').forEach(button => button.addEventListener('click', () => {title.textContent = names[button.dataset.module];dialog.showModal();}));

if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(error => console.error('Offline setup failed:', error)));

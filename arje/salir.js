/* Aviso antes de salir: el botón o gesto «Atrás» no cierra la app de golpe.
   1. Si hay una ventanita abierta, la cierra. 2. En medio de una actividad, pregunta si quiere dejarla.
   3. En otra pantalla, vuelve al inicio. 4. En el inicio, pregunta «¿Quieres salir?».
   Cómo funciona: con el primer toque se pone un escalón extra en el historial; «Atrás» gasta ese escalón y avisa aquí.
   El navegador solo lo permite después de un toque: si se abre la app y se da Atrás sin tocar nada, se sale sin aviso.
   Lo propio de cada app va en la etiqueta: <script src="salir.js" data-app="…" data-color="…" data-cierra data-deja data-inicio>
   (los tres últimos son selectores, separados por «|», de los botones que la app ya tiene.
   «a=>b» quiere decir: si se ve a, toca b). */
(() => {
  const D = document.currentScript.dataset, APP = D.app || document.title.split(' · ')[0], LLAVE = 'salir:' + location.pathname;
  const lista = t => (t || '').split('|').map(x => x.trim()).filter(Boolean);
  const visible = s => [...document.querySelectorAll(s)].reverse().find(e => !e.disabled && e.getClientRects().length);
  const busca = t => { for (const s of lista(t)) { const [hay, toca] = s.split('=>'), e = visible(hay); if (e) return toca ? visible(toca) || e : e; } };
  const marca = v => ({salir: v}), en = () => history.state && history.state.salir;
  const ses = v => { try { return v ? sessionStorage.setItem(LLAVE, v) : sessionStorage.getItem(LLAVE); } catch (e) { return null; } };
  let caja = null, modo = '', saliendo = 0, visto = location.href;
  // Al recargar, el escalón ya existe aunque la pantalla actual no tenga marca
  const nav = performance.getEntriesByType('navigation')[0];
  let listo = !!en() || !!(nav && nav.type !== 'navigate' && ses());

  function arma() {
    if (caja && modo === 'salir' || saliendo) return;
    try {
      if (en() === 'piso') history.pushState(marca('tope'), '', visto);
      else if (!listo) { visto = location.href; history.replaceState(marca('piso'), ''); history.pushState(marca('tope'), ''); }
      listo = true; ses('1');
    } catch (e) {}
  }
  for (const t of ['pointerup', 'click', 'keydown']) addEventListener(t, arma, true);
  const mira = () => { if (en() !== 'piso') visto = location.href; };
  addEventListener('click', () => setTimeout(mira)); addEventListener('hashchange', mira);

  const CSS = `#salir{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;padding:20px;background:rgba(10,8,30,.62);font-size:17px}
#salir>div{width:min(360px,100%);max-height:100%;overflow:auto;box-sizing:border-box;padding:24px 22px 20px;border-radius:22px;background:#fff;color:#1e1b2e;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.4)}
#salir h2{margin:0 0 8px;font-size:22px;line-height:1.2;color:inherit;font-family:inherit;font-weight:700;letter-spacing:normal;text-transform:none;text-shadow:none;-webkit-text-stroke:0;transform:none}#salir p{margin:0 0 18px;font-size:17px;line-height:1.45;color:#4b4760}
#salir button{display:block;width:100%;min-height:50px;margin:10px 0 0;padding:10px 16px;border:2px solid transparent;border-radius:14px;font:inherit;font-weight:700;font-size:17px;cursor:pointer;box-shadow:none}
#salir .si{background:${D.color || '#5b2fb8'};color:#fff}#salir .no{background:transparent;border-color:#8b87a0;color:#1e1b2e}
#salir button:focus-visible{outline:3px solid #1e1b2e;outline-offset:3px}
:is([data-theme=dark],[data-tema=noche],[data-nox="1"]) #salir>div{background:#231f3d;color:#f6f4ff}:is([data-theme=dark],[data-tema=noche],[data-nox="1"]) #salir p{color:#cfcae6}
:is([data-theme=dark],[data-tema=noche],[data-nox="1"]) #salir .no{color:#f6f4ff}:is([data-theme=dark],[data-tema=noche],[data-nox="1"]) #salir button:focus-visible{outline-color:#fff}`;

  let antes = null;
  function quita() { if (!caja) return; caja.remove(); caja = null; modo = ''; if (antes && antes.isConnected) antes.focus({preventScroll: true}); antes = null; }
  function pregunta(m, titulo, texto, si, no, alNo) {
    quita(); antes = document.activeElement; modo = m;
    if (!document.getElementById('salir-css')) { const s = document.createElement('style'); s.id = 'salir-css'; s.textContent = CSS; document.head.append(s); }
    caja = document.createElement('div'); caja.id = 'salir';
    caja.innerHTML = '<div role="alertdialog" aria-modal="true" aria-labelledby="salir-t" aria-describedby="salir-p"><h2 id="salir-t"></h2><p id="salir-p"></p><button type="button" class="si"></button><button type="button" class="no"></button></div>';
    const q = s => caja.querySelector(s), b = [q('.si'), q('.no')];
    q('h2').textContent = titulo; q('p').textContent = texto; b[0].textContent = si; b[1].textContent = no || ''; b[1].hidden = !no; if (!no) b[1].style.display = 'none';
    const queda = () => { saliendo = 0; quita(); arma(); };
    b[0].onclick = queda; b[1].onclick = alNo;
    caja.onclick = e => { e.stopPropagation(); if (e.target === caja) queda(); };
    caja.onkeydown = e => {
      e.stopPropagation();
      if (e.key === 'Escape') { e.preventDefault(); queda(); }
      if (e.key === 'Tab') { e.preventDefault(); const k = b.filter(x => x.style.display !== 'none'); k[(k.indexOf(document.activeElement) + 1) % k.length].focus(); }
    };
    document.body.append(caja); b[0].focus({preventScroll: true});
  }
  function sal() {
    saliendo = 1; quita(); history.back(); // si se llegó desde otra página, vuelve a ella
    setTimeout(() => { // en la app instalada no hay página anterior y el navegador no deja cerrarla desde aquí
      if (document.visibilityState === 'hidden') { saliendo = 0; return; }
      window.close();
      pregunta('salir', 'Listo, hasta pronto', matchMedia('(pointer:coarse)').matches ? 'Toca Atrás una vez más y sales de ' + APP + '.' : 'Ya puedes cerrar esta ventana.', 'Mejor me quedo');
    }, 450);
  }
  addEventListener('popstate', () => {
    if (en() !== 'piso') { if (caja && modo === 'salir') quita(); return; }
    if (saliendo) return;
    if (caja) { quita(); return arma(); } // «Atrás» con la pregunta de la actividad abierta: se queda
    const c = busca(D.cierra); if (c) { arma(); return c.click(); }
    const d = busca(D.deja);
    if (d) { arma(); return pregunta('deja', '¿Quieres dejar esta actividad?', 'Vas a volver al menú de ' + APP + '.', 'Seguir aquí', 'Dejarla', () => { quita(); d.isConnected && d.click(); }); }
    const i = busca(D.inicio); if (i) { arma(); return i.click(); }
    pregunta('salir', '¿Quieres salir de ' + APP + '?', D.texto || 'Lo que llevas hecho queda guardado en este aparato.', 'Seguir aquí', 'Salir', sal);
  });
  addEventListener('pageshow', e => { if (e.persisted) { saliendo = 0; quita(); } });
})();

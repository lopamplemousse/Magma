// Magma, par lopamplemousse. Tous droits réservés.
// Mises à jour automatiques et notifications. Tout se passe sur l'appareil.
const VERSION = 16, NOUVEAU = [
  'Les messages pour proposer une idée partent en arrière-plan, sans attendre.',
  'Alimentation : tes besoins, tes macros, tes compléments, et un journal rapide où quelques mots suffisent.',
  'Blessures et santé, avec la croix rouge : les exercices à risque prennent un *, ceux qui aident passent en vert.',
  'Les calories dépensées à côté de chaque séance.',
  'Le WOD du jour, numéroté, dans Cross et sur l’accueil.',
  'Composer ta semaine à partir de la date de ton choix.',
  'Une citation par jour, une présentation au premier lancement, et une page Aide et liens utiles.',
  'Propose tes idées ou signale un bug, sans compte ni adresse.'];
const NOTIF = { tout: 1, repos: 1, maj: 1, ...LS.get('mg:notif', {}) }, notifSauve = () => LS.set('mg:notif', NOTIF);
const notifOK = () => typeof Notification !== 'undefined' && Notification.permission === 'granted';
const notifPossible = () => typeof Notification !== 'undefined' && 'serviceWorker' in navigator;
let SW_ = null; const swDit = m => { const c = navigator.serviceWorker?.controller || SW_?.active; if (c) c.postMessage(m); };

/* bandeau dans l'app : marche partout, même sans autorisation */
let bandT = 0;
function bandeau(t, b, ic = 'cloche', col = 'rouge', a = '') {
  let e = $('#bandeau'); if (!e) { e = document.createElement('button'); e.id = 'bandeau'; e.setAttribute('role', 'status'); document.body.append(e); }
  const d = $('#feuille').open ? $('#feuille') : document.body; if ($('#chrono').open) $('#chrono').append(e); else d.append(e);
  e.className = 'k-' + col; e.dataset.a = 'bandeau:' + a; e.innerHTML = `${puce(ic, col)}<span class="f1"><strong>${esc(t)}</strong>${b ? `<span>${esc(b)}</span>` : ''}</span>`; e.hidden = false; e.style.animation = 'none'; void e.offsetWidth; e.style.animation = ''; clearTimeout(bandT); bandT = setTimeout(() => e.hidden = true, 6500);
}
/* genre : repos ou maj */
function previens(genre, id, t, b, o = {}) {
  if (!NOTIF.tout || !NOTIF[genre]) return; if (document.hidden) { if (notifOK()) swDit({ q: 'montre', id, t, b, tag: genre }); return; }
  bandeau(t, b, o.ic || (genre === 'repos' ? 'tps' : 'ok'), o.col || (genre === 'repos' ? 'ambre' : 'vert'), o.a || '');
}
/* ce qui reste à faire après un repos, dit en une ligne */
const suiteJ = () => { if (!J || T.o && T.o.mode !== 'repos') return ''; const e = J.ex[J.cur] || J.ex.find(x => faits(x) < x.sets.length); if (!e) return ''; const n = faits(e), s = e.sets.find(x => !x.ok); if (!s) return ''; const [kg, r] = vaut(s); return `${e.n}, série ${n + 1} sur ${e.sets.length}${kg ? ' : ' + nb(kg, 2) + ' kg' : ''}${r ? (kg ? ' × ' : ' : ') + r + (e.sec ? ' s' : ' reps') : ''}`; };
/* phrase pour un passage d'une étape du chrono à la suivante */
function passage(o, i) { const x = o.seg[i], y = o.seg[i + 1]; if (!x || x.air != null || y && y.air != null) return null;
  if (!y) return o.mode === 'repos' ? ['Repos terminé, on reprend', suiteJ() || 'Au travail'] : ['C’est terminé', (o.n || 'Séance') + ' : bien joué'];
  if (y.k === 'r') return ['Effort terminé', (y.n || 'Repos') + ', ' + hms(y.d)]; if (x.k === 'r') return ['Repos terminé, on reprend', y.n + (y.d ? ', ' + hms(y.d) : '')]; if (x.k === 'p') return null; return ['Étape suivante', y.n + (y.d ? ', ' + hms(y.d) : '')]; }
const idPas = (o, i) => 'c' + (o.k0 || 0) + '.' + i;
function surPassage(o, i, plein, tard = 0) { const p = passage(o, i); if (!p || !document.hidden && plein) return; previens('repos', idPas(o, i), p[0] + (tard > 5 ? ', depuis ' + hms(tard) : ''), p[1]); }
/* l'app passe à l'arrière-plan : les prochaines alertes sont confiées au téléphone */
function confie() { const o = T.o; if (!o?.t0 || !NOTIF.tout || !NOTIF.repos || !notifOK()) return; const l = []; let t = 0; const m = T.ms() / 1000; for (let i = 0; i < o.seg.length && o.seg[i].d; i++) { t += o.seg[i].d; if (t <= m) continue; if (t - m > 3600 || l.length > 60) break; const p = passage(o, i); if (p) l.push({ id: idPas(o, i), at: Date.now() + (t - m) * 1000, t: p[0], b: p[1], tag: 'repos' }); } if (l.length) swDit({ q: 'plan', l }); }
document.addEventListener('visibilitychange', () => { if (document.hidden) confie(); else swDit({ q: 'annule' }); });

/* ---------- mises à jour ---------- */
const MAJ = { vu: LS.get('mg:vu', 0), e: '', pret: 0,
  async verifie(main) { if (!SW_) return main && toast('Les mises à jour marchent une fois l’app en ligne'); if (!navigator.onLine) { this.e = 'Pas de réseau pour l’instant'; main && feuille(); return; } try { await SW_.update(); this.vu = Date.now(); LS.set('mg:vu', this.vu); this.e = ''; if (main && !SW_.installing && !SW_.waiting && !this.pret) toast('Tu as la dernière version'); } catch { this.e = 'Vérification impossible, nouvel essai plus tard'; } if (F.at(-1)?.[0] === 'notifs') feuille(); },
  occupe: () => !!T.o || F.some(f => !['notifs', 'nouveautes', 'apropos'].includes(f[0])) || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || ''),
  applique() { if (!this.pret) return; if (this.occupe()) return setTimeout(() => this.applique(), 4000); this.pret = 0; location.reload(); } };
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const avant = !!navigator.serviceWorker.controller; let une = 0;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!avant && !une) { une = 1; return; } MAJ.pret = 1; MAJ.applique(); });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => { SW_ = r; MAJ.verifie(); }).catch(() => {});
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - MAJ.vu > 6e4) MAJ.verifie(); }); addEventListener('online', () => MAJ.verifie()); setInterval(() => MAJ.verifie(), 18e5);
}
{ const av = LS.get('mg:version', 0), ancien = av || CP.l.length && !(MOI?.neuf); if (av !== VERSION) { LS.set('mg:version', VERSION); if (ancien) { LS.set('mg:nouv', VERSION); const dit = () => document.getElementById('lance') ? setTimeout(dit, 400) : previens('maj', 'maj' + VERSION, 'Magma vient de se mettre à jour', 'Touche ici pour voir ce qui change', { ic: 'ok', col: 'vert', a: 'nouveautes' }); setTimeout(dit, 600); } } }

/* ---------- pages ---------- */
PG.notifs = () => { const ok = notifOK(), non = notifPossible() && Notification.permission === 'denied', oui = (k, n, d, ic, c) => `<div class="lg">${puce(ic, c)}<span class="f1"><strong>${n}</strong><span class="g">${d}</span></span><button class="pil" aria-label="${n}" aria-pressed="${!!NOTIF[k]}" data-a="notif:${k}" ${k !== 'tout' && !NOTIF.tout ? 'disabled style="opacity:.45"' : ''}>${NOTIF[k] ? 'Oui' : 'Non'}</button></div>`;
  return tete('Notifications') + `<h1>Ce que Magma te dit</h1>${oui('tout', 'Notifications', 'Tout activer ou tout couper', 'cloche', 'rouge')}${oui('repos', 'Repos et exercices', 'Quand reprendre, quand c’est fini', 'tps', 'ambre')}${oui('maj', 'Mises à jour', 'Quand une nouvelle version est installée', 'ok', 'vert')}
  ${NOTIF.tout ? ok ? `<p class="coach"><b>Autorisées sur cet appareil.</b> Quand Magma est ouverte, l’alerte s’affiche en haut de l’écran. Sinon, elle arrive comme une notification.</p><div class="btns">${btn('Faire un essai dans 5 secondes', 'notifessai', 's')}</div>` : non ? `<p class="coach">Ton appareil bloque les notifications de Magma. Rouvre-les dans ses réglages, rubrique Notifications. Le bandeau dans l’app, lui, marche toujours.</p>` : IOS && !INSTALLE ? '<p class="coach">Sur iPhone, installe d’abord Magma sur l’écran d’accueil : les notifications n’existent que dans l’app installée.</p>' : notifPossible() ? `<p class="coach">Pour l’instant, les alertes s’affichent seulement dans l’app. Autorise les notifications pour en recevoir aussi quand tu changes d’app.</p><div class="btns">${btn('Autoriser sur cet appareil', 'notifauto')}</div>` : '' : ''}
  ${plis('notif', [['Écran verrouillé : ce qui marche', IOS ? 'Sur iPhone, une app web s’endort dès que l’écran est verrouillé : l’alerte de fin de repos peut alors arriver en retard, ou seulement quand tu reviens. Pendant un chrono, Magma garde donc l’écran allumé. Laisse-la ouverte : le bandeau, le son et le chrono sont toujours à l’heure.' : 'Android et les ordinateurs affichent l’alerte même si tu changes d’app, sauf si l’économie de batterie endort le navigateur. Pendant un chrono, Magma garde l’écran allumé.', 'tel', 'ambre', IOS], ['Qui envoie ces notifications ?', 'Ton appareil, tout seul. Il n’y a pas de serveur, et personne ne sait quand tu t’entraînes.', 'bouclier', 'vert']])}
  <section class="sec"><h2>Mises à jour</h2><p style="margin-top:6px">Tu as la version ${VERSION}. ${MAJ.e || (MAJ.vu ? 'Vérifié ' + (Date.now() - MAJ.vu < 12e4 ? 'à l’instant' : 'le ' + dire(iso(new Date(MAJ.vu))) + ' à ' + new Date(MAJ.vu).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })) + '.' : '')}</p><p class="g p" style="margin-top:6px">Ouvre Magma avec internet : elle vérifie, télécharge et se relance toute seule, sans toucher à tes données. Une app web ne peut pas le faire quand elle est fermée.</p><div class="btns"><div class="cote">${btn('Vérifier maintenant', 'majverif', 's')}${btn('Voir les nouveautés', 'ouvre:nouveautes', 's')}</div></div></section>`; };
PG.nouveautes = () => tete('Nouveautés') + `<h1>Version ${VERSION}</h1><ul class="puces" style="margin-top:14px">${NOUVEAU.map(x => `<li>${x}</li>`).join('')}</ul><p class="g p" style="margin-top:16px">Tes comptes, tes séances et tes réglages n’ont pas bougé.</p><div class="btns">${btn('C’est vu', 'retour')}</div>`;
Object.assign(ACT, {
  bandeau(a) { $('#bandeau').hidden = true; if (a) ouvre(a); },
  notif(k) { NOTIF[k] = NOTIF[k] ? 0 : 1; notifSauve(); if (k === 'tout' && NOTIF.tout && notifPossible() && Notification.permission === 'default' && !(IOS && !INSTALLE)) return ACT.notifauto(); feuille(); },
  async notifauto() { try { await Notification.requestPermission(); } catch {} if (F.at(-1)?.[0] === 'notifs') feuille(); else rendu(); if (notifOK()) toast('Notifications autorisées'); },
  notifessai() { toast('Change d’app maintenant, ou reste ici'); const at = Date.now() + 5000, id = 'essai' + at, x = { id, at, t: 'Repos terminé, on reprend', b: 'Ceci est un essai', tag: 'repos' }; swDit({ q: 'plan', l: [x] }); },
  majverif() { MAJ.verifie(1); },
});

/* démarrage, une fois tous les fichiers chargés */
if (MOI) { rendu(); T.dessine(); if (MOI.neuf) ouvre('bienvenue'); } else { document.body.classList.add('dehors'); cptStart(); }
setTimeout(() => { try { sessionStorage.removeItem('mg:rep'); } catch {} }, 9000);
/* demande au navigateur de ne jamais effacer les données de Magma, même s'il manque de place */
try { navigator.storage?.persist?.(); } catch {}

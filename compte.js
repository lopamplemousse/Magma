// Magma, par lopamplemousse. Tous droits réservés.
// Comptes : tout reste sur cet appareil. Aucun envoi, aucun serveur, aucune adresse e-mail.
const CP = (() => { try { return JSON.parse(localStorage.getItem('mg:comptes')) || { l: [], cur: null }; } catch { return { l: [], cur: null }; } })();
const cpSauve = () => { try { localStorage.setItem('mg:comptes', JSON.stringify(CP)); return true; } catch { return false; } };
const MOI = CP.l.find(c => c.id === CP.cur) || null;
const K = n => `mg:${MOI ? MOI.id : 'x'}:${n}`;                         // chaque compte a ses propres cases de rangement
const INSTALLE = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
try { history.scrollRestoration = 'manual'; } catch {}
let invite = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); invite = e; document.dispatchEvent(new Event('invite')); });

const MOTS = 'galet lilas cumin sapin corail tulipe safran bambou cactus citron nuage prune menthe quartz olive pollen ruban saule tamis velours zinc abricot basalte cerise dahlia ecume fougere girofle hublot indigo jasmin kayak lichen mangue nacre ocre papaye radis sorbet turbine verger ardoise biscuit camphre domino ebene framboise genet herisson iris jacinthe koala luzerne muscade noisette origan pistache ravine sesame tisane'.split(' ');
const hasard = n => { const t = new Uint32Array(1), m = 4294967296 - 4294967296 % n; do crypto.getRandomValues(t); while (t[0] >= m); return t[0] % n; };
const idHasard = () => { const a = hasard(MOTS.length); let b; do b = hasard(MOTS.length); while (b === a); return MOTS[a] + '-' + MOTS[b] + '-' + (100 + hasard(900)); };
const mdpHasard = () => { const c = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'; return Array.from({ length: 3 }, () => Array.from({ length: 4 }, () => c[hasard(c.length)]).join('')).join('-'); };
const normal = s => s.trim().toLowerCase();

const ANCIENS = {21099:1,58085:2,64655:3,39162:4,86749:5,68827:6,67010:7,10375:8,70677:9,87780:10,10956:11,5878:12,29557:13,16110:14,5809:15,12189:16,2687:17,6387:18,40847:19,11321:20,78630:21,5197:22,60789:23,20951:24}; // anciens codes de programmes, pour ne rien perdre à la mise à jour
const hach = s => [...s].reduce((x, c) => (x * 31 + c.charCodeAt(0)) % 99991, 7), traduit = p => ANCIENS[hach(p)] ? 'k' + String(ANCIENS[hach(p)]).padStart(2, '0') : p;
const CPT = { vue: CP.l.length ? 'entrer' : INSTALLE || !IOS ? 'creer' : 'installer', mil: false, nom: '', surnom: 'chef', id: '', mdp: '', err: '', voir: false };
const E_ = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const ETAPES_IOS = `<ol class="etapes"><li>Ouvre cette page dans <b>Safari</b>.</li><li>Appuie sur <b>Partager</b>, puis <b>Sur l’écran d’accueil</b>.</li><li>Laisse <b>Ouvrir comme app web</b> activé, puis <b>Ajouter</b>.</li><li>Ouvre Magma depuis sa nouvelle icône et crée ton compte là-bas.</li></ol>`;
function cptHtml() {
  const c = CPT, champ = `<label for="cid">Identifiant</label><input id="cid" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="40" value="${E_(c.id)}" required>`;
  const mdp = (ac) => `<label for="cmdp">Mot de passe</label><div class="oeil"><input id="cmdp" name="password" type="${c.voir ? 'text' : 'password'}" autocomplete="${ac}" maxlength="60" value="${E_(c.mdp)}" required><button type="button" data-cp="voir">${c.voir ? 'Cacher' : 'Voir'}</button></div>`, err = c.err ? `<p class="cerr" role="alert">${c.err}</p>` : '';
  if (c.vue === 'installer') return `<h2>Installe Magma${IOS ? ' d’abord' : ''}</h2><p>${IOS ? 'Sur iPhone, l’app installée range ses données à part de Safari. Installe-la avant de créer ton compte, sinon tu devras recommencer.' : 'Internet sert seulement à l’installation. Ensuite, tout marche hors ligne.'}</p>${guideInstall()}<button type="button" class="clien" data-cp="creer">${IOS ? 'Continuer quand même dans le navigateur' : 'Continuer dans le navigateur'}</button>`;
  if (c.vue === 'entrer') return `<h2>Content de te revoir</h2><form id="cform" action="#" method="post">${champ}${mdp('current-password')}${err}<button class="cbtn">Se connecter</button></form><button type="button" class="clien" data-cp="creer">Créer un autre compte</button><button type="button" class="clien" data-cp="recup">Retrouver mon compte d’un autre appareil</button><button type="button" class="clien" data-cp="oubli">J’ai oublié mes identifiants</button>${c.oubli ? `<p class="cnote">Les comptes de cet appareil : ${CP.l.map(x => '<b>' + E_(x.u) + '</b>').join(', ')}. Le mot de passe se retrouve dans le trousseau de ton téléphone, dans tes notes ou sur ta capture d’écran. Personne d’autre ne l’a, pas même l’auteur de l’app.</p>` : ''}`;
  if (c.vue === 'recup') return `<h2>Retrouver mon compte</h2><p>Sur ton autre appareil, ouvre Magma et active <b>Relier mes appareils</b> (Moi, Compte et sauvegarde). Puis entre ici le même identifiant et le même mot de passe. Il faut internet sur les deux.</p><form id="cform" action="#" method="post">${champ}${mdp('current-password')}${c.gh ? `<label for="ctok">Clé GitHub, la même que sur l’autre appareil</label><input id="ctok" type="password" autocomplete="off" value="${E_(c.tok)}" required>` : ''}${err}<button class="cbtn" ${c.att ? 'disabled' : ''}>${c.att ? 'Recherche de ton autre appareil…' : 'Retrouver mon compte'}</button></form><button type="button" class="clien" data-cp="gh">${c.gh ? 'Sans clé GitHub' : 'J’utilise une copie GitHub (avancé)'}</button><button type="button" class="clien" data-cp="creer">Créer un nouveau compte</button>`;
  return `${INSTALLE ? '' : `<button type="button" class="cinst" data-cp="inst">${'<img src="icone-192.png" alt="" width="40" height="40">'}<span><b>Installer Magma sur cet appareil</b><span>iPhone, Android, Windows ou Mac, en images</span></span></button>`}<h2>Crée ton compte</h2><p>Un identifiant, un mot de passe, rien d’autre. Pas d’e-mail, pas de code à recevoir.</p>
  <div class="cnote"><b>Choisis un identifiant et un mot de passe que tu n’utilises nulle part ailleurs</b>, pour que personne ne puisse faire le lien avec toi. Ne mets ni prénom ni nom dans l’identifiant.</div>
  <form id="cform" action="#" method="post"><button type="button" class="cbtn2" data-cp="mil">Création d’un identifiant pour militaire</button>${c.mil ? '<p class="cpt">Identifiant tiré au hasard, sans rapport avec toi. Appuie encore pour en avoir un autre.</p>' : ''}
  ${champ}${mdp('new-password')}<button type="button" class="clien g_" data-cp="mdp">Proposer un mot de passe</button>
  ${c.mil ? `<label>Comment veux-tu qu’on t’appelle ?</label><div class="cpils">${['chef', 'boss', 'monsieur', 'madame', 'champion', 'championne'].map(s => `<button type="button" aria-pressed="${c.surnom === s}" data-cp="sur:${s}">${s}</button>`).join('')}</div><input id="csur" maxlength="20" autocomplete="off" placeholder="ou écris ton surnom" value="${['chef', 'boss', 'monsieur', 'madame', 'champion', 'championne'].includes(c.surnom) ? '' : E_(c.surnom)}" aria-label="Autre surnom">` : `<label for="cnom">Ton prénom, juste pour te dire bonjour</label><input id="cnom" maxlength="20" autocomplete="off" value="${E_(c.nom)}"><p class="cpt">Il reste sur cet appareil. Tu peux aussi mettre un surnom.</p>`}
  ${err}<button class="cbtn">Créer mon compte</button></form>
  <p class="cpt">Tes séances, ton poids et tes progrès sont enregistrés seulement sur cet appareil. Le choix de l’identifiant ne change rien à leur suivi.</p>
  ${CP.l.length ? '<button type="button" class="clien" data-cp="entrer">J’ai déjà un compte ici</button>' : ''}<button type="button" class="clien" data-cp="recup">Retrouver mon compte d’un autre appareil</button>`;
}
function cptDessine() { const b = document.getElementById('cpt'); b.querySelector('.cboite').innerHTML = cptHtml(); b.hidden = false; }
const cptLire = () => { const v = i => document.getElementById(i)?.value; CPT.id = v('cid') ?? CPT.id; CPT.mdp = v('cmdp') ?? CPT.mdp; CPT.nom = v('cnom') ?? CPT.nom; CPT.tok = v('ctok') ?? CPT.tok; if (v('csur')?.trim()) CPT.surnom = v('csur').trim(); };
async function trousseau(u, p, nom) { // Chrome, Edge, Android et Windows ; Safari le propose de lui-même à l'envoi du formulaire
  try { if (window.PasswordCredential) await Promise.race([navigator.credentials.store(new PasswordCredential({ id: u, password: p, name: nom || u })), new Promise(r => setTimeout(r, 4000))]); } catch {}
}
async function cptEnvoi(e) {
  e.preventDefault(); cptLire(); const c = CPT, u = c.id.trim(), p = c.mdp; c.err = '';
  if (c.vue === 'entrer') { const x = CP.l.find(a => normal(a.u) === normal(u) && a.p === p); if (!x) { c.err = 'Identifiant ou mot de passe incorrect. Vérifie les majuscules du mot de passe.'; return cptDessine(); } CP.cur = x.id; cpSauve(); await trousseau(x.u, p, x.nom); return location.reload(); }
  if (c.vue === 'recup') { if (c.att) return; c.att = 1; cptDessine(); try { if (c.gh && (c.tok || '').trim()) await recupere(u, p, c.tok.trim()); else await recupereLien(u, p); await trousseau(u, p); return location.reload(); } catch (x) { c.err = x.message + '.'; } c.att = 0; return cptDessine(); }
  const nom = (c.mil ? c.surnom : c.nom).trim();
  if (u.length < 3) c.err = 'Ton identifiant doit avoir au moins 3 caractères.'; else if (p.length < 6) c.err = 'Ton mot de passe doit avoir au moins 6 caractères.'; else if (normal(u) === normal(p)) c.err = 'Le mot de passe doit être différent de l’identifiant.'; else if (CP.l.some(a => normal(a.u) === normal(u))) c.err = 'Cet identifiant existe déjà sur cet appareil.'; else if (!c.mil && nom.length > 2 && normal(u).includes(normal(nom))) c.err = 'Ton identifiant contient ton prénom. Choisis-en un sans rapport avec toi.';
  if (c.err) return cptDessine();
  const id = 'c' + Date.now().toString(36) + hasard(1296).toString(36); CP.l.push({ id, u, p, nom: nom || 'toi', mil: c.mil ? 1 : 0, t: Date.now(), neuf: 1 }); CP.cur = id;
  try { const v = localStorage.getItem('avj1'); if (v && CP.l.length === 1) { const o = JSON.parse(v); for (const x of Object.values(o)) { const d = x.d; if (d?.prog && x.k !== 'prog') d.prog = traduit(d.prog); if (d?.ref?.prog) d.ref.prog = traduit(d.ref.prog); } localStorage.setItem(`mg:${id}:it`, JSON.stringify(o)); localStorage.removeItem('avj1'); } for (const x of ['avj1d', 'avj1g', 'avj1t', 'avj1p']) localStorage.removeItem(x); } catch {}
  if (!cpSauve()) { CP.l.pop(); CP.cur = null; c.err = 'Cet appareil refuse d’enregistrer. Quitte la navigation privée ou libère de la place.'; return cptDessine(); }
  await trousseau(u, p, nom); location.reload();
}
function cptStart() {
  const b = document.getElementById('cpt'); cptDessine(); b.addEventListener('submit', cptEnvoi);
  b.addEventListener('click', e => { const a = e.target.closest('[data-cp]'); if (!a) return; cptLire(); const [k, v] = a.dataset.cp.split(':'), c = CPT; c.err = ''; if (k === 'voir') c.voir = !c.voir; if (k === 'creer' || k === 'entrer' || k === 'recup') c.vue = k; if (k === 'inst') { c.vue = 'installer'; scrollTo(0, 0); } if (k === 'mil') { c.mil = true; c.id = idHasard(); } if (k === 'mdp') { c.mdp = mdpHasard(); c.voir = true; } if (k === 'sur') { c.surnom = v; const s = document.getElementById('csur'); if (s) s.value = ''; } if (k === 'oubli') c.oubli = !c.oubli; if (k === 'gh') c.gh = !c.gh; cptDessine(); });
}

// Magma, par lopamplemousse. Tous droits réservés.
// Alimentation : besoins du jour, macros, compléments, journal rapide ou précis, calories dépensées par séance.
// La bibliothèque d'aliments (Anses Ciqual 2025) n'est chargée qu'en ouvrant Alimentation.
const GR_A = ['', 'Plats composés', 'Fruits, légumes, légumineuses', 'Céréales, pains, féculents', 'Viandes, œufs, poissons', 'Produits laitiers', 'Boissons', 'Produits sucrés', 'Glaces', 'Matières grasses', 'Sauces et condiments', 'Petite enfance', 'Compléments'];
const EXTRA_A = [['Protéine en poudre, whey', 12, 380, 78, 6, 6, 0, 'whey protein powder shake'], ['Protéine en poudre, caséine', 12, 360, 80, 4, 2, 0, 'casein protein'], ['Gainer en poudre', 12, 390, 20, 70, 4, 1, 'mass gainer'], ['Barre protéinée', 12, 350, 30, 35, 10, 5, 'protein bar'], ['Skyr nature', 5, 63, 11, 4, 0.2, 0, 'skyr icelandic yogurt'], ['Cola sans sucres', 6, 0, 0, 0, 0, 0, 'diet cola zero soda'], ['Boisson énergisante', 6, 45, 0, 11, 0, 0, 'energy drink'], ['Crème fraîche épaisse 30 %', 5, 292, 2.4, 3, 30, 0, 'heavy cream sour cream'], ['Café noir, sans sucre', 6, 2, 0.2, 0, 0, 0, 'black coffee espresso'], ['Thé ou infusion, sans sucre', 6, 1, 0, 0.2, 0, 0, 'tea herbal'], ['Eau', 6, 0, 0, 0, 0, 0, 'water'], ['Créatine', 12, 0, 0, 0, 0, 0, 'creatine'], ['Collagène en poudre', 12, 360, 90, 0, 0, 0, 'collagen peptides'], ['Boisson d’électrolytes sans sucre', 6, 2, 0, 0.5, 0, 0, 'electrolytes'], ['Oeufs brouillés au beurre', 4, 170, 11, 1.5, 13, 0, 'scrambled eggs'], ['Ration de combat, plat chaud', 1, 140, 7, 15, 5, 2, 'mre ration']];
/* raccourcis : [nom affiché, mots pour retrouver l'aliment, grammes, portion dite] */
const FAV_A = [['Œuf', 'oeuf dur', 55, '1 œuf'], ['Riz cuit', 'riz blanc cuit sans sel', 150, '1 assiette'], ['Pâtes cuites', 'pates seches standard cuites', 200, '1 assiette'], ['Poulet', 'poulet filet sans peau grille', 150, '1 filet'], ['Steak haché 5 %', 'steak hache 5% cuit', 100, '1 steak'], ['Steak haché 15 %', 'steak hache 15% cuit', 100, '1 steak'], ['Saumon', 'saumon elevage roti', 130, '1 pavé'], ['Thon en boîte', 'thon naturel appertise', 100, '1 petite boîte'], ['Poisson blanc', 'cabillaud cuit sans precision', 150, '1 filet'], ['Jambon', 'jambon cuit choix', 40, '1 tranche'],
  ['Pain', 'pain blanc baguette', 50, '1/5 de baguette'], ['Pain de mie', 'pain de mie complet', 25, '1 tranche'], ['Flocons d’avoine', 'flocons avoine', 50, '1 bol'], ['Pomme de terre', 'pomme terre bouillie', 200, '2 moyennes'], ['Patate douce', 'patate douce cuite', 200, '1 moyenne'], ['Frites', 'frites surgelees friteuse', 150, '1 portion'], ['Pizza', 'pizza aliment moyen', 300, '1/2 pizza'], ['Burger', 'hamburger restauration rapide', 220, '1 burger'], ['Kebab', 'kebab pita crudites', 300, '1 kebab'],
  ['Lait', 'lait demi ecreme uht', 250, '1 verre'], ['Yaourt', 'yaourt lait fermente nature', 125, '1 pot'], ['Fromage blanc', 'fromage blanc 2-3%', 100, '1 portion'], ['Skyr', 'skyr', 150, '1 pot'], ['Fromage', 'emmental', 25, '1 tranche'], ['Beurre', 'beurre 80% doux', 10, '1 noisette'], ['Huile d’olive', 'huile olive vierge', 10, '1 cuillère à soupe'],
  ['Banane', 'banane chair crue', 120, '1 banane'], ['Pomme', 'pomme chair peau crue', 150, '1 pomme'], ['Légumes verts', 'haricot vert cuit', 150, '1 portion'], ['Brocoli', 'brocoli cuit aliment moyen', 150, '1 portion'], ['Salade', 'salade sucrine crue', 50, '1 bol'], ['Avocat', 'avocat chair', 80, '1/2 avocat'], ['Amandes', 'amande grillee salee', 30, '1 poignée'], ['Chocolat noir', 'chocolat noir 50', 20, '2 carrés'],
  ['Whey', 'whey', 30, '1 dose'], ['Barre protéinée', 'barre proteinee', 60, '1 barre'], ['Café', 'cafe noir sans sucre', 100, '1 tasse'], ['Bière', 'biere blonde', 250, '1 demi'], ['Vin', 'vin rouge', 125, '1 verre'], ['Soda', 'cola sucre', 330, '1 canette']];
const UNIT_A = [[/^(g|gr|grammes?)$/, 1, 1], [/^kg$/, 1000, 1], [/^(ml|millilitres?)$/, 1, 1], [/^cl$/, 10, 1], [/^(l|litres?)$/, 1000, 1], [/^tranches?$/, 25], [/^parts?$/, 120], [/^bols?$/, 250], [/^verres?$/, 200], [/^assiettes?$/, 300], [/^(cuill[eè]res? a soupe|cuilleres? a soupe|c a s|cas|cs)$/, 15], [/^(cuill[eè]res? a cafe|cuilleres? a cafe|c a c|cac|cc)$/, 5], [/^poignees?$/, 30], [/^portions?$/, 0], [/^pots?$/, 125], [/^bo[iî]tes?$/, 140], [/^canettes?$/, 330], [/^barres?$/, 60], [/^(doses?|scoops?|mesures?)$/, 30], [/^carres?$/, 10], [/^tasses?$/, 150], [/^demis?$/, 250]];
const NB_A = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, dix: 10, demi: .5, demie: .5, moitie: .5, quart: .25 };
const porDe = i => { const n = nA(ALIM[i][0]); return /fromage|emmental|comte|raclette|mozzarella|chevre|parmesan|camembert|feta|brie|cheddar|gruyere/.test(n) && !/blanc|frais/.test(n) ? 25 : /^huile|^beurre|^margarine/.test(n) ? 10 : /^oeuf/.test(n) ? 55 : /^pain/.test(n) ? 50 : /^sauce|^ketchup|^mayonnaise|^moutarde|^vinaigrette/.test(n) ? 20 : /^chocolat|^bonbon/.test(n) ? 20 : /whey|caseine|proteine en poudre|collagene/.test(n) ? 30 : POR_G[ALIM[i][1]] || 100; };
const POR_G = { 1: 300, 2: 150, 3: 150, 4: 120, 5: 125, 6: 250, 7: 40, 8: 80, 9: 10, 10: 15, 11: 100, 12: 30 };
const CUIS_A = [['nat', 'Nature', 0], ['eau', 'Vapeur ou à l’eau', 0], ['gri', 'Grillé', 0], ['four', 'Au four', 3], ['poe', 'Poêlé', 6], ['fri', 'Frit', 12]];
const DON_A = [['ros', 'Rosé ou saignant', .97], ['pt', 'À point', 1], ['bc', 'Bien cuit', 1.06]];
const SAUCE_A = [['', 'Aucune'], ['ketchup', 'Ketchup', 15], ['mayonnaise', 'Mayonnaise', 15], ['vinaigrette 50', 'Vinaigrette', 15], ['sauce tomate cuisinee pizza', 'Sauce tomate', 60], ['creme fraiche epaisse', 'Crème', 30], ['bearnaise', 'Béarnaise', 25], ['sauce soja preemballee', 'Soja', 10], ['huile olive vierge', 'Huile', 10], ['beurre 80% doux', 'Beurre', 10], ['melange fromages rapes', 'Fromage râpé', 20]];
const COMPL_A = { whey: ['Protéine en poudre (whey)', 'Après ta séance ou quand ta journée manque de protéines : 25 à 30 g. Le total de la journée compte plus que l’heure.'], caseine: ['Caséine', 'Le soir, avant de dormir : 30 à 40 g.'], creatine: ['Créatine', '3 à 5 g tous les jours, à heure fixe, avec un repas, même les jours sans sport. Pas besoin de phase de charge.'], collagene: ['Collagène', '10 à 15 g avec un peu de vitamine C (un jus d’orange suffit), 30 à 60 minutes avant une séance qui sollicite tendons et articulations.'], cafeine: ['Caféine', 'Environ 3 mg par kg de poids, 45 minutes avant l’effort. Rien après 15 h, pour ne pas gâcher ton sommeil.'], omega3: ['Oméga 3', 'Avec un repas qui contient des graisses, pour mieux les absorber.'], vitd: ['Vitamine D', 'Avec ton repas le plus gras de la journée, surtout l’hiver. Le mieux est de faire doser avant.'], magnesium: ['Magnésium', 'Le soir, au dîner ou au coucher.'], electro: ['Électrolytes', 'Pendant les efforts de plus d’une heure, par forte chaleur ou si tu transpires beaucoup.'], gainer: ['Gainer', 'Entre les repas, seulement si tu n’arrives pas à manger assez pour prendre du poids.'], bcaa: ['BCAA ou EAA', 'Inutiles si tu atteins ta cible de protéines. Utiles seulement à jeun ou si tes apports sont bas.'], fer: ['Fer', 'Seulement après une prise de sang et sur avis médical : trop de fer est nocif.'] };
const MET_D = { muscu: 5, course: 9.8, cross: 8, hyrox: 8.5, velo: 7, pilates: 3, etir: 2.3, mix: 6, autre: 6 };

/* ---------- le corps et les besoins ---------- */
const poidsAct = () => { const P = tous('body').filter(b => b.kg).sort((a, b) => a.id < b.id ? -1 : 1); return P.at(-1)?.kg || profil().kg0 || null; };
function bmr() {
  const p = profil(), kg = poidsAct() || 75, mg = p.mg, age = p.naiss ? new Date().getFullYear() - p.naiss : 30, h = p.tcm || (p.sexe === 'f' ? 165 : 178);
  return Math.round(mg ? 370 + 21.6 * kg * (1 - mg / 100) : 10 * kg + 6.25 * h - 5 * age + (p.sexe === 'f' ? -161 : 5)); // Katch-McArdle si masse grasse connue, sinon Mifflin-St Jeor
}
/* une séance : MET du sport x métabolisme de base de la personne, par heure */
function kcalSport(disc, min, l) {
  if (!min) return 0; const kg = poidsAct() || 75;
  if (l?.run?.km && disc === 'course') return Math.round(kg * l.run.km * 1.0);
  if (l?.run2?.w && disc === 'velo') return Math.round(l.run2.w * min * 60 / 1000 / .24 / 4.184);
  return Math.round((MET_D[disc] || 6) * bmr() / 24 * min / 60);
}
const kcalLog = l => kcalSport(l.disc, (l.dur || 0) / 60, l);
const kcalTxt = (disc, min) => { const k = kcalSport(disc, min); return k ? '≈ ' + k + ' kcal' : ''; };
function besoins(d = auj()) {
  const p = profil(), B0 = bmr(), act = { assis: 1.3, debout: 1.45, physique: 1.6 }[p.neat || 'assis'], L7 = logs().filter(l => l.date > plus(d, -7) && l.date <= d), sport7 = Math.round(L7.reduce((a, l) => a + kcalLog(l), 0) / 7), jour = logs().filter(l => l.date === d).reduce((a, l) => a + kcalLog(l), 0);
  const base = Math.round(B0 * act + sport7), but = p.but || 'maintien', f = { seche: p.rythme === 'doux' ? .88 : .8, maintien: 1, masse: p.rythme === 'doux' ? 1.07 : 1.12 }[but], plancher = Math.max(Math.round(B0 * 1.1), p.sexe === 'f' ? 1200 : 1500);
  const kcal = Math.max(plancher, Math.round(base * f / 10) * 10), kg = poidsAct() || 75, maigre = p.mg ? kg * (1 - p.mg / 100) : null;
  const prot = Math.round(maigre && p.mg > 25 ? maigre * 2.4 : kg * { seche: 2.2, maintien: 1.8, masse: 1.8 }[but]), lip = Math.round(Math.max(kg * (but === 'seche' ? .8 : 1), kcal * .22 / 9)), glu = Math.max(0, Math.round((kcal - prot * 4 - lip * 9) / 4));
  return { B0, act, sport7, jour, base, kcal, prot, lip, glu, but, plancher: kcal === plancher };
}

/* ---------- la bibliothèque ---------- */
let alimP = null, IDX_A = null;
const chargeAlim = () => alimP ||= new Promise((ok, ko) => { if (window.ALIM) return ok(); const s = document.createElement('script'); s.src = 'data-aliments.js?v=' + VERSION; s.onload = () => ok(); s.onerror = () => { alimP = null; ko(); }; document.head.append(s); }).then(() => { if (!IDX_A) { ALIM.push(...EXTRA_A); IDX_A = ALIM.map(a => ' ' + nA(a[0] + ' ' + a[7]).replace(/[^a-z0-9%]+/g, ' ') + ' '); } });
function chercheA(q, n = 12) {
  const w = nA(q).replace(/[^a-z0-9%]+/g, ' ').trim().split(' ').filter(x => x.length > 1 || /\d/.test(x)); if (!w.length || !IDX_A) return [];
  const r = []; IDX_A.forEach((s, i) => { if (w.every(x => s.includes(' ' + x) || s.includes(x + ' ') || (x.length > 3 && s.includes(x)))) r.push(i); });
  const t = w[0]; return r.sort((a, b) => (IDX_A[b].startsWith(' ' + t) - IDX_A[a].startsWith(' ' + t)) || ALIM[a][0].length - ALIM[b][0].length).slice(0, n);
}
const nA = s => sansAccent(String(s).replace(/œ/gi, 'oe').replace(/æ/gi, 'ae')), motsA = s => nA(s).replace(/[^a-z0-9% ]+/g, ' ').split(' ').filter(w => w && !/^(de|du|des|d|la|le|les|l|au|aux|en)$/.test(w)).map(w => w.replace(/(s|x)$/, ''));
const favDe = txt => { const t = motsA(txt); if (!t.length) return null; let best = null, ex = 99; for (const f of FAV_A) { const m = motsA(f[0]); if (t.every(w => m.includes(w)) && m.length - t.length < ex) { best = f; ex = m.length - t.length; } } return best; };
/* un article du repas : i (indice), g (grammes), cuis, don, sauce */
function itemA(i, g, o = {}) { return { i, n: ALIM[i][0], g: Math.round(g), cuis: o.cuis || '', don: o.don || '', sauce: o.sauce || '' }; }
function valeur(it) {
  if (it.v) return it.v; // repas enregistré : valeurs figées
  const a = ALIM[it.i], f = it.g / 100 * (DON_A.find(x => x[0] === it.don)?.[2] || 1), huile = (CUIS_A.find(x => x[0] === it.cuis)?.[2] || 0) * it.g / 100;
  let k = a[2] * f + huile * 9, p = a[3] * f, c = a[4] * f, l = a[5] * f + huile;
  const s = SAUCE_A.find(x => x[0] && x[0] === it.sauce); if (s) { const j = chercheA(s[0], 1)[0]; if (j != null) { const b = ALIM[j], q = s[2] / 100; k += b[2] * q; p += b[3] * q; c += b[4] * q; l += b[5] * q; } }
  return { k: Math.round(k), p: +p.toFixed(1), c: +c.toFixed(1), l: +l.toFixed(1) };
}
/* « 2 oeufs, 150 g de riz et une banane » -> articles */
function lisRepas(t) {
  const out = [];
  for (let m of nA(t).split(/,|;|\+|\bet\b|\bavec\b|\n/)) {
    m = m.replace(/\b(de|d|du|des|la|le|les|l|un peu)\b/g, ' ').replace(/\s+/g, ' ').trim(); if (!m) continue;
    let q = null, u = null, x;
    if ((x = m.match(/^(\d+(?:[.,]\d+)?)\s*([a-z]+(?: a (?:soupe|cafe))?)?\s*(.*)$/))) { q = num(x[1]); const un = UNIT_A.find(([r]) => r.test(x[2] || '')); if (un) { u = un; m = x[3]; } else m = ((x[2] || '') + ' ' + x[3]).trim(); }
    else if ((x = m.match(/^(un|une|deux|trois|quatre|cinq|six|sept|huit|dix|demi|demie|moitie|quart)\s+(.*)$/))) { q = NB_A[x[1]]; m = x[2]; const y = m.match(/^([a-z]+(?: a (?:soupe|cafe))?)\s+(.*)$/), un = y && UNIT_A.find(([r]) => r.test(y[1])); if (un) { u = un; m = y[2]; } }
    const fav = favDe(m), i = fav ? chercheA(fav[1], 1)[0] : chercheA(m, 1)[0]; if (i == null) { out.push({ inconnu: m }); continue; }
    const por = fav ? fav[2] : porDe(i);
    const g = u ? (u[2] ? q * u[1] : (q || 1) * (u[1] || por)) : q != null ? (q >= 20 && !fav ? q : q * por) : por;
    out.push(itemA(i, g));
  }
  return out;
}

/* ---------- pages ---------- */
const MOM_A = [['pdj', 'Petit-déj'], ['dej', 'Déjeuner'], ['din', 'Dîner'], ['col', 'Collation']];
const momentA = () => { const h = new Date().getHours(); return h < 10 ? 'pdj' : h < 15 ? 'dej' : h < 18 ? 'col' : 'din'; };
const repasDu = d => tous('repas').filter(r => r.date === d).sort((a, b) => MOM_A.findIndex(m => m[0] === a.m) - MOM_A.findIndex(m => m[0] === b.m) || a.ts - b.ts);
const totA = L => L.reduce((s, r) => { for (const it of r.it) { const v = valeur(it); s.k += v.k; s.p += v.p; s.c += v.c; s.l += v.l; } return s; }, { k: 0, p: 0, c: 0, l: 0 });
const barreA = (v, max, c, t) => `<div class="mac"><span class="r ec"><span>${t}</span><b>${Math.round(v)} / ${max}${t === 'Calories' ? ' kcal' : ' g'}</b></span><i><s style="width:${Math.min(100, v / Math.max(1, max) * 100)}%;background:${v > max * 1.08 ? 'var(--rouge)' : c}"></s></i></div>`;
const BUT_A = { seche: 'Sèche', maintien: 'Maintien', masse: 'Prise de masse' };

PG.alim = () => {
  const d = V.alj || auj(), b = besoins(d), L = repasDu(d), T = totA(L), p = profil(), C = p.compl || [], kg = poidsAct();
  if (!IDX_A) { chargeAlim().then(() => F.at(-1)?.[0] === 'alim' && feuille()); return tete('Alimentation') + '<p class="g" style="padding:30px 0">Chargement des aliments…</p>'; }
  const trend = (() => { const P = tous('body').filter(x => x.kg).sort((a, b) => a.id < b.id ? -1 : 1); if (P.length < 3) return ''; const a = P.filter(x => x.id.slice(5) > plus(auj(), -21)); if (a.length < 2) return ''; const k = (a.at(-1).kg - a[0].kg) / Math.max(1, ecart(a[0].id.slice(5), a.at(-1).id.slice(5))) * 7, bon = b.but === 'seche' ? k < -.1 && k > -1.2 : b.but === 'masse' ? k > .05 && k < .5 : Math.abs(k) < .3;
    return `<p class="coach"><b>Ton poids ${k < -.05 ? 'baisse de ' + nb(-k, 2) : k > .05 ? 'monte de ' + nb(k, 2) : 'est stable, ' + nb(k, 2)} kg par semaine.</b> ${bon ? 'C’est cohérent avec ton objectif, continue.' : b.but === 'seche' ? (k <= -1.2 ? 'C’est trop rapide : ajoute environ 200 kcal par jour pour garder tes muscles.' : 'Pour sécher, retire environ 150 kcal par jour ou ajoute une séance de cardio.') : b.but === 'masse' ? (k >= .5 ? 'C’est rapide : tu prends sûrement du gras. Retire environ 150 kcal par jour.' : 'Pour prendre du muscle, ajoute environ 150 kcal par jour.') : 'Ajuste de 150 kcal par jour dans le sens voulu.'}</p>`; })();
  return tete('Alimentation') + `<div class="r ec" style="margin:4px 0 10px"><button class="rond" data-a="alj:-1" aria-label="Jour précédent">${ico(I.ret)}</button><h1 style="font-size:24px">${d === auj() ? 'Aujourd’hui' : dire(d)}</h1><button class="rond" data-a="alj:1" aria-label="Jour suivant" ${d >= auj() ? 'disabled' : ''}>${ico(I.av)}</button></div>
    <div class="macros">${barreA(T.k, b.kcal, 'var(--vif)', 'Calories')}${barreA(T.p, b.prot, '#1c63c9', 'Protéines')}${barreA(T.c, b.glu, '#d9a400', 'Glucides')}${barreA(T.l, b.lip, '#1f8a5b', 'Lipides')}</div>
    <p class="g p" style="margin:6px 0 2px">Objectif : ${BUT_A[b.but].toLowerCase()}. ${b.jour ? 'Tes séances du jour : ' + b.jour + ' kcal dépensées. ' : ''}Il te reste <b>${Math.max(0, b.kcal - T.k)} kcal</b>.</p>
    <div class="btns">${btn('Ajouter ce que j’ai mangé', 'mange')}</div>
    ${MOM_A.map(([m, n]) => { const R = L.filter(r => r.m === m); if (!R.length) return ''; const t = totA(R); return `<section class="sec"><div class="r ec"><h2 style="font-size:18px">${n}</h2><span class="g">${t.k} kcal</span></div>${R.map(r => r.it.map(it => { const v = valeur(it); return `<div class="lg"><span class="f1"><strong>${esc(it.n)}</strong><span class="g">${it.g} g${it.cuis && it.cuis !== 'nat' ? ', ' + CUIS_A.find(x => x[0] === it.cuis)[1].toLowerCase() : ''}${it.sauce ? ', ' + SAUCE_A.find(x => x[0] === it.sauce)?.[1].toLowerCase() : ''} · P ${nb(v.p, 0)} G ${nb(v.c, 0)} L ${nb(v.l, 0)}</span></span><strong>${v.k}</strong></div>`; }).join('') + `<div class="btns" style="margin-top:2px"><div class="cote">${btn('Refaire ce repas', 'refait:' + r.id, 't')}${btn('Supprimer', 'repasdel:' + r.id, 't x')}</div></div>`).join('')}</section>`; }).join('') || '<p class="g sec">Rien de noté pour ce jour. Décris ton repas en quelques mots, ou coche des aliments : Magma estime le reste.</p>'}
    ${trend}
    ${det('albes', 'Tes besoins', `${b.kcal} kcal par jour`, `<div class="lg"><span class="f1"><strong>Métabolisme de base</strong><span class="g">${p.mg ? 'D’après ta masse maigre' : 'D’après ton poids, ta taille, ton âge'}</span></span><strong>${b.B0}</strong></div><div class="lg"><span class="f1"><strong>Vie de tous les jours</strong><span class="g">${{ assis: 'Plutôt assis', debout: 'Souvent debout', physique: 'Métier physique' }[p.neat || 'assis']}</span></span><strong>+${Math.round(b.B0 * (b.act - 1))}</strong></div><div class="lg"><span class="f1"><strong>Entraînements</strong><span class="g">Moyenne de tes 7 derniers jours</span></span><strong>+${b.sport7}</strong></div><div class="lg"><span class="f1"><strong>${BUT_A[b.but]}</strong><span class="g">${b.but === 'seche' ? 'Déficit modéré pour garder tes muscles' : b.but === 'masse' ? 'Léger surplus pour limiter le gras' : 'Ni plus ni moins'}</span></span><strong>${b.kcal}</strong></div>${b.plancher ? '<p class="g p">Magma ne descend jamais sous ce seuil : manger moins fait perdre du muscle et de l’énergie.</p>' : ''}<p class="g p">Protéines ${b.prot} g, lipides ${b.lip} g, glucides ${b.glu} g. ${kg ? '' : 'Note ton poids dans Data pour un calcul juste.'}</p><div class="btns">${btn('Mes infos et mon objectif', 'ouvre:alinfo', 's')}</div>`, 0, 'perso', 'vert')}
    ${det('alcom', 'Mes compléments', C.length ? C.map(c => COMPL_A[c][0]).join(', ') : 'Protéines, créatine, collagène…', `<div class="pils" style="margin-bottom:10px">${Object.entries(COMPL_A).map(([k, [n]]) => `<button class="pil" aria-pressed="${C.includes(k)}" data-a="compl:${k}">${n.replace(/ \(.*\)/, '')}</button>`).join('')}</div>${C.map(c => `<div class="lg"><span class="f1"><strong>${COMPL_A[c][0]}</strong><span class="g">${COMPL_A[c][1]}</span></span></div>`).join('') || '<p class="g p">Coche ceux que tu prends : Magma te dit quand les prendre.</p>'}`, 0, 'coeur', 'violet')}
    <p class="g p" style="margin-top:14px;font-size:13px">Estimations à partir de la table Ciqual de l’Anses. Ce n’est pas une prescription : en cas de maladie, de grossesse ou de rapport difficile avec la nourriture, parles-en à un médecin ou un diététicien.</p>`;
};
PG.alinfo = () => { const p = profil(); return tete('Mes infos') + `<h1>Pour calculer tes besoins</h1><p class="g" style="margin:6px 0 12px">Tout reste sur ton appareil. La masse grasse est facultative : si tu la connais, le calcul est plus juste.</p>
  ${seg([['h', 'Homme'], ['f', 'Femme']], p.sexe || 'h', 'pf:sexe')}<div class="cote" style="margin-top:12px"><label>Année de naissance<input id="an" inputmode="numeric" value="${p.naiss || ''}" placeholder="1995"></label><label>Taille, cm<input id="at" inputmode="numeric" value="${p.tcm || ''}" placeholder="178"></label></div>
  <div class="cote"><label>Poids, kg<input id="ak" inputmode="decimal" value="${nb(poidsAct()) || ''}"></label><label>Masse grasse, %<input id="am" inputmode="decimal" value="${p.mg || ''}" placeholder="facultatif"></label></div>
  <p class="jr">Hors sport, tu es plutôt</p>${seg([['assis', 'Assis'], ['debout', 'Debout'], ['physique', 'Physique']], p.neat || 'assis', 'pf:neat')}
  <p class="jr">Ton objectif</p>${seg([['seche', 'Sèche'], ['maintien', 'Maintien'], ['masse', 'Prise de masse']], p.but || 'maintien', 'pf:but')}
  ${p.but && p.but !== 'maintien' ? `<p class="jr">Rythme</p>${seg([['doux', 'Doux'], ['normal', 'Normal']], p.rythme || 'normal', 'pf:rythme')}` : ''}
  <div class="btns">${btn('Enregistrer', 'alinfook')}</div>`; };

/* ---------- ajouter un repas ---------- */
PG.mange = () => {
  const R = V.rep ||= { m: momentA(), it: [], q: '', txt: '', o: -1 }, T = R.it.reduce((s, it) => { const v = valeur(it); s.k += v.k; s.p += v.p; return s; }, { k: 0, p: 0 }), res = R.q ? chercheA(R.q, 14) : [];
  const opts = (it, j) => { const g4 = ALIM[it.i]?.[1] === 4, cuit = [2, 3, 4].includes(ALIM[it.i]?.[1]), fro = /fromage|emmental|comte|raclette|mozzarella|chevre|parmesan|camembert|feta/.test(sansAccent(it.n)); return `<div class="opta">
      <p class="jr">Quantité</p><div class="pils">${(fro ? [['15', 'Tranche fine'], ['25', 'Normale'], ['40', 'Épaisse']] : [[Math.round(it.g * .6), 'Petite'], [it.g0 || it.g, 'Normale'], [Math.round((it.g0 || it.g) * 1.5), 'Grande']]).map(([g, n]) => `<button class="pil" data-a="rg:${j}:${g}" aria-pressed="${+g === it.g}">${n}</button>`).join('')}<label class="gram"><input data-rg="${j}" inputmode="numeric" value="${it.g}" aria-label="Grammes"> g</label></div>
      ${cuit ? `<p class="jr">Cuisson</p><div class="pils">${CUIS_A.map(([k, n]) => `<button class="pil" data-a="rc:${j}:${k}" aria-pressed="${(it.cuis || 'nat') === k}">${n}</button>`).join('')}</div>` : ''}
      ${g4 && !/oeuf/.test(sansAccent(it.n)) ? `<p class="jr">${/poisson|saumon|thon|cabillaud|sardine|maquereau|truite|colin|merlu/.test(sansAccent(it.n)) ? 'Cuit (blanc ou rosé)' : 'Cuit'}</p><div class="pils">${DON_A.map(([k, n]) => `<button class="pil" data-a="rd:${j}:${k}" aria-pressed="${(it.don || 'pt') === k}">${n}</button>`).join('')}</div><p class="g p" style="font-size:13px">Pesé cuit : la cuisson change très peu les calories.</p>` : ''}
      <p class="jr">Sauce ou ajout</p><div class="pils">${SAUCE_A.map(([k, n]) => `<button class="pil" data-a="rs:${j}:${k.replaceAll(' ', '_')}" aria-pressed="${(it.sauce || '') === k}">${n}</button>`).join('')}</div></div>`; };
  return tete('Ce que j’ai mangé') + `${seg(MOM_A, R.m, 'rm')}
    <label style="margin-top:14px">Décris en quelques mots<textarea id="rtxt" rows="2" placeholder="2 œufs, 150 g de riz, une banane et un café">${esc(R.txt)}</textarea></label><div class="btns" style="margin-top:6px">${btn('Estimer', 'rtxt', 's')}</div>
    <label style="margin-top:10px">Ou cherche un aliment<input id="aq" type="search" value="${esc(R.q)}" placeholder="Saumon, pâtes, fromage, whey…" autocomplete="off"></label>
    <div id="rres">${R.q ? res.map(i => `<button class="lg" data-a="radd:${i}"><span class="f1"><strong>${esc(ALIM[i][0])}</strong><span class="g">${ALIM[i][2]} kcal pour 100 g · ${GR_A[ALIM[i][1]]}</span></span>${ico(I.plus)}</button>`).join('') || '<p class="g p">Aucun aliment trouvé. Essaie un mot plus simple.</p>' : `<div class="pils" style="margin-top:8px">${FAV_A.map((f, k) => `<button class="pil" data-a="rfav:${k}">${f[0]}</button>`).join('')}</div>`}</div>
    ${R.it.length ? `<section class="sec"><div class="r ec"><h2 style="font-size:18px">Ce repas</h2><b>${T.k} kcal, ${nb(T.p, 0)} g de protéines</b></div>${R.it.map((it, j) => { const v = valeur(it); return `<div class="pl"><div class="r ec"><button data-a="ro:${j}" style="text-align:left;flex:1;min-height:44px"><strong>${esc(it.n)}</strong><span class="g" style="display:block">${it.g} g · ${v.k} kcal · touche pour préciser</span></button><button class="rond" data-a="rdel:${j}" aria-label="Retirer">${ico(I.x)}</button></div>${R.o === j ? opts(it, j) : ''}</div>`; }).join('')}${R.inc?.length ? `<p class="g p">Pas reconnu : ${R.inc.map(esc).join(', ')}. Cherche-le ci-dessus.</p>` : ''}<div class="btns">${btn('Enregistrer le repas', 'rok')}</div></section>` : ''}`;
};
const repEdit = f => { f(V.rep); feuille(); };
Object.assign(ACT, {
  alim() { ouvre('alim'); }, alj(n) { const d = plus(V.alj || auj(), +n); V.alj = d > auj() ? auj() : d; feuille(); },
  mange() { V.rep = null; ouvre('mange'); },
  rm(m) { repEdit(R => R.m = m); }, rtxt() { const t = v_('rtxt'); if (!t) return toast('Décris ton repas'); const L = lisRepas(t); repEdit(R => { R.txt = ''; R.it.push(...L.filter(x => !x.inconnu).map(x => ({ ...x, g0: x.g }))); R.inc = L.filter(x => x.inconnu).map(x => x.inconnu); R.o = -1; }); },
  radd(i) { repEdit(R => { const g = porDe(+i); R.it.push({ ...itemA(+i, g), g0: g }); R.q = ''; R.o = R.it.length - 1; }); },
  rfav(k) { const f = FAV_A[k], i = chercheA(f[1], 1)[0]; if (i == null) return toast('Aliment introuvable'); repEdit(R => { R.it.push({ ...itemA(i, f[2]), g0: f[2] }); R.o = -1; }); toast(f[0] + ' : ' + f[3]); },
  ro(j) { repEdit(R => R.o = R.o === +j ? -1 : +j); }, rdel(j) { repEdit(R => { R.it.splice(j, 1); R.o = -1; }); },
  rg(j, g) { repEdit(R => R.it[j].g = +g); }, rc(j, k) { repEdit(R => R.it[j].cuis = k); }, rd(j, k) { repEdit(R => R.it[j].don = k); }, rs(j, k) { repEdit(R => R.it[j].sauce = k.replaceAll('_', ' ')); },
  rok() { const R = V.rep; if (!R?.it.length) return; const d = V.alj || auj(); put('repas-' + d + '-' + Date.now().toString(36), 'repas', { date: d, m: R.m, ts: Date.now(), it: R.it.map(({ i, n, g, cuis, don, sauce }) => { const x = { i, n, g, cuis, don, sauce }; return { ...x, v: valeur(x) }; }) }); V.rep = null; retour(); toast('Repas enregistré'); },
  refait(id) { const r = get(id); if (!r) return; const d = V.alj || auj(); put('repas-' + d + '-' + Date.now().toString(36), 'repas', { ...r, date: d, ts: Date.now() }); feuille(); toast('Ajouté à ' + (d === auj() ? 'aujourd’hui' : dire(d))); },
  repasdel(id) { del(id); feuille(); },
  compl(k) { const C = profil().compl || []; setProfil({ compl: C.includes(k) ? C.filter(x => x !== k) : [...C, k] }); feuille(); },
  pf(k, v) { if ($('#an')) { const o = {}; for (const [i, f] of [['an', 'naiss'], ['at', 'tcm'], ['am', 'mg']]) { const x = num(v_(i)); if (x) o[f] = x; } setProfil(o); } setProfil({ [k]: v }); feuille(); },
  alinfook() { const an = num(v_('an')), t = num(v_('at')), k = num(v_('ak')), m = num(v_('am')); if (an && (an < 1930 || an > new Date().getFullYear() - 12)) return toast('Vérifie l’année de naissance'); if (t && (t < 120 || t > 230)) return toast('Vérifie la taille'); if (m && (m < 3 || m > 60)) return toast('Vérifie la masse grasse');
    setProfil({ naiss: an, tcm: t, mg: m }); if (k && k > 30 && k < 300 && Math.abs(k - (poidsAct() || 0)) > .05) put('body-' + auj(), 'body', { ...(get('body-' + auj()) || {}), kg: k }); retour(); toast('Enregistré'); },
});
document.addEventListener('input', e => { const t = e.target; if (t.id === 'aq' && V.rep) { V.rep.q = t.value; const p = t.selectionStart; feuille(); const n = $('#aq'); if (n) { n.focus(); n.setSelectionRange(p, p); } } else if (t.dataset.rg != null && V.rep) { const g = num(t.value); if (g > 0 && g < 5000) V.rep.it[t.dataset.rg].g = Math.round(g); } else if (t.id === 'rtxt' && V.rep) V.rep.txt = t.value; });
document.addEventListener('change', e => { if (e.target.dataset.rg != null && V.rep) feuille(); });

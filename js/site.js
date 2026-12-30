{
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const url = u => /^(https?:|mailto:|[\w./#-]+$)/i.test(u) && !/^javascript/i.test(u) ? esc(u) : '#';
let langue = LABO.langueParDefaut || 'fr';
try { const l = localStorage.getItem('langue'); if (l === 'fr' || l === 'en') langue = l; } catch {}

// Texte brut dans la langue active, avec repli sur l'autre langue.
const brut = v => v && typeof v === 'object' ? v[langue] || v.fr || v.en || '' : v ?? '';
const t = v => esc(brut(v));
const mot = (fr, en) => langue === 'fr' ? fr : en;
const jour = s => { const [a, m, j] = s.split('-').map(Number); return new Date(a, m - 1, j); };
const date = s => jour(s).toLocaleDateString(langue === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const nomAxe = id => brut(AXES.find(a => a.id === id)?.nom) || id;
const axes = ids => esc((ids || []).map(nomAxe).join(', '));
const liens = l => l?.length ? `<p class="liens">${l.map(x => `<a href="${url(x.url)}">${t(x.nom)}</a>`).join('')}</p>` : '';
const titre = x => x.url ? `<a href="${url(x.url)}">${t(x.titre)}</a>` : t(x.titre);
const initiales = n => n.split(/\s+/).map(m => m[0]).slice(0, 2).join('').toUpperCase();

// Adresse du lecteur intégré pour un lien YouTube ou Google Drive, sinon ''.
const lecteur = u => {
  let m = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|live\/|embed\/|shorts\/))([\w-]{11})/.exec(u || '');
  if (m) return 'https://www.youtube-nocookie.com/embed/' + m[1];
  m = /drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/.exec(u || '');
  return m ? 'https://drive.google.com/file/d/' + m[1] + '/preview' : '';
};
const rencontres = auj => {
  const venir = r => jour(r.date) >= auj;
  const l = [...RENCONTRES].sort((a, b) => venir(b) - venir(a) || (venir(a) ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));
  $('seances').innerHTML = l.map(r => {
    const v = venir(r), lect = lecteur(r.video), ls = [
      v && r.meet && [mot('Rejoindre sur Google Meet', 'Join on Google Meet'), r.meet],
      r.video && [lect ? mot('Ouvrir la vidéo dans un nouvel onglet', 'Open the video in a new tab') : mot("Voir l'enregistrement", 'Watch the recording'), r.video],
      r.diapos && [mot('Diapositives', 'Slides'), r.diapos]].filter(Boolean);
    return `<article class="ligne"><div class="meta">${v ? `<strong>${mot('À venir', 'Upcoming')}</strong><br>` : ''}${esc(date(r.date))}${r.heure ? '<br>' + t(r.heure) : ''}</div>
      <div><h3>${t(r.titre)}</h3>${r.intervenant ? `<p class="meta">${mot('Présenté par ', 'Presented by ')}${esc(r.intervenant)}</p>` : ''}${r.texte ? `<p>${t(r.texte)}</p>` : ''}
      ${lect ? `<button class="lire" type="button" data-src="${esc(lect)}" data-titre="${t(r.titre)}">${mot('Regarder la vidéo ici', 'Watch the video here')}</button>` : ''}
      ${ls.length ? `<p class="liens">${ls.map(([n, u]) => `<a href="${url(u)}" target="_blank" rel="noopener">${n}</a>`).join('')}</p>` : ''}</div></article>`;
  }).join('') || `<p class="vide">${mot('Les comptes rendus de nos premières présentations seront publiés ici.', 'Our first presentations will be posted here.')}</p>`;
};

const publications = () => {
  const norme = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const q = norme($('q').value.trim()), an = $('annee').value, ax = $('axe').value;
  const l = PUBLICATIONS.filter(p => (!an || String(p.annee) === an) && (!ax || p.axes?.includes(ax))
    && norme([brut(p.titre), p.auteurs, brut(p.revue)].join(' ')).includes(q));
  const ans = [...new Set(l.map(p => p.annee))].sort((a, b) => b - a);
  $('compte').textContent = l.length + ' publication' + (l.length > 1 ? 's' : '');
  $('liste').innerHTML = ans.map(a => `<div class="annee"><h3 class="an">${esc(a)}</h3><div>${l.filter(p => p.annee === a).map(p =>
    `<article><h3>${t(p.titre)}</h3><p>${esc(p.auteurs)}</p><p class="meta">${t(p.revue)}. ${axes(p.axes)}</p>${liens(p.liens)}</article>`).join('')}</div></div>`).join('')
    || `<p class="vide">${mot('Aucune publication ne correspond à ces filtres.', 'No publication matches these filters.')}</p>`;
};

const options = (el, tous, l) => {
  const v = el.value;
  el.innerHTML = `<option value="">${tous}</option>` + l.map(([k, n]) => `<option value="${esc(k)}">${esc(n)}</option>`).join('');
  el.value = v;
};

const afficher = () => {
  document.documentElement.lang = langue;
  document.title = brut(LABO.nom);
  $('exemple').hidden = !LABO.maquette;
  $('langue').textContent = mot('English', 'Français');
  $('langue').lang = '';
  $('sigle').textContent = brut(LABO.sigle);
  $('nom').textContent = brut(LABO.nom);
  $('domaine').textContent = brut(LABO.domaine);
  $('presentation').textContent = brut(LABO.presentation);

  $('rythme').innerHTML = ACTIVITES.map(a => `<article class="ligne"><div class="meta">${t(a.quand)}</div><div><h3>${titre(a)}</h3><p>${t(a.texte)}</p></div></article>`).join('');
  $('axes').innerHTML = AXES.map(a => `<article><p class="formule" aria-hidden="true">${esc(a.formule).replace(/_\{(.*?)\}/g, '<sub>$1</sub>').replace(/\^\{(.*?)\}/g, '<sup>$1</sup>')}</p><h3>${t(a.nom)}</h3><p>${t(a.texte)}</p></article>`).join('');
  $('projets').innerHTML = PROJETS.map(p => `<article class="ligne"><div class="meta">${esc(p.periode)}<br>${axes(p.axes)}</div><div><h3>${titre(p)}</h3><p>${t(p.texte)}</p></div></article>`).join('');
  $('membres').innerHTML = EQUIPE.map(g => `<div class="groupe"><h3>${t(g.groupe)}</h3><div class="gens">${g.membres.map(m =>
    `<article>${m.photo ? `<img class="portrait" src="${url(m.photo)}" alt="" loading="lazy">` : `<div class="portrait" aria-hidden="true">${esc(initiales(m.nom))}</div>`}
    <div><h4>${esc(m.nom)}</h4>${m.role ? `<p>${t(m.role)}</p>` : ''}${m.themes ? `<p class="meta">${t(m.themes)}</p>` : ''}${liens(m.liens)}</div></article>`).join('')}</div></div>`).join('');

  options($('annee'), mot('Toutes', 'All'), [...new Set(PUBLICATIONS.map(p => p.annee))].sort((a, b) => b - a).map(a => [a, a]));
  options($('axe'), mot('Tous', 'All'), AXES.map(a => [a.id, brut(a.nom)]));
  publications();

  const auj = new Date(); auj.setHours(0, 0, 0, 0);
  rencontres(auj);
  $('agenda').innerHTML = [...ACTUALITES].sort((a, b) => b.date.localeCompare(a.date)).map(n =>
    `<article class="ligne"><div class="meta">${jour(n.date) >= auj ? mot('À venir : ', 'Upcoming: ') : ''}${esc(date(n.date))}</div><div><h3>${titre(n)}</h3><p>${t(n.texte)}</p></div></article>`).join('');
  $('offres').innerHTML = OFFRES.filter(o => !o.limite || jour(o.limite) >= auj).map(o =>
    `<article class="ligne"><div><h3>${titre(o)}</h3><p>${t(o.texte)}</p>${o.limite ? `<p class="limite">${mot('Candidature avant le ', 'Apply by ')}${esc(date(o.limite))}</p>` : ''}</div></article>`).join('')
    || `<p class="vide">${mot("Aucune offre en ce moment.", 'No open positions at the moment.')}</p>`;

  // Une rubrique sans contenu est masquée, avec son lien de menu.
  const montrer = (id, oui) => { $(id).hidden = !oui; const a = document.querySelector(`nav a[href="#${id}"]`); if (a) a.hidden = !oui; };
  const offres = OFFRES.some(o => !o.limite || jour(o.limite) >= auj);
  montrer('titre-projets', PROJETS.length); montrer('projets', PROJETS.length);
  montrer('publications', PUBLICATIONS.length);
  montrer('actualites', ACTUALITES.length || offres);
  montrer('col-agenda', ACTUALITES.length); montrer('col-offres', offres);

  const contact = !!(LABO.email || LABO.telephone || brut(LABO.adresse) || LABO.liens.length);
  montrer('contact', contact); $('vers-contact').hidden = !contact;
  $('coordonnees').innerHTML = [
    [mot('Écrire', 'Write'), LABO.email && `<a href="mailto:${esc(LABO.email)}">${esc(LABO.email)}</a>`],
    [mot('Téléphoner', 'Call'), LABO.telephone && `<a href="tel:${esc(LABO.telephone.replace(/\s/g, ''))}">${esc(LABO.telephone)}</a>`],
    [mot('Venir', 'Visit'), t(LABO.adresse)],
    [mot('Suivre', 'Follow'), LABO.liens.map(x => `<a href="${url(x.url)}">${t(x.nom)}</a>`).join('\n')],
  ].filter(x => x[1]).map(([h, c]) => `<div><h3>${h}</h3><p>${c}</p></div>`).join('');
  $('pied').textContent = '© ' + new Date().getFullYear() + ' ' + brut(LABO.nom);
  dessiner();
};

// Simulation de l'accueil : W(t) sur [0,1], histogramme des W(1) et densité N(0,1).
const N = 80, PAS = 140, MAX = 3.2;
let chemins = [];
const simuler = () => {
  const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
  chemins = Array.from({ length: N }, () => {
    let w = 0; const c = [0];
    for (let i = 0; i < PAS; i++) c.push(w += gauss() / Math.sqrt(PAS));
    return c;
  });
};
function dessiner() {
  const svg = $('brownien'), L = svg.clientWidth, H = svg.clientHeight;
  if (!L || !chemins.length) return;
  const T = L * .74, D = L - T, y = v => H / 2 - v / MAX * (H / 2 - 8);
  const ligne = c => 'M' + c.map((v, i) => (i / PAS * T).toFixed(1) + ' ' + y(v).toFixed(1)).join('L');
  const pas = .4, ech = D * .82 / .55; // densité 0,55 = 82 % de la largeur
  let barres = '';
  for (let a = -MAX; a < MAX - 1e-9; a += pas) {
    const n = chemins.filter(c => c[PAS] >= a && c[PAS] < a + pas).length;
    barres += `<rect x="${T + 6}" y="${y(a + pas) + 1}" width="${Math.min(n / N / pas * ech, D - 6)}" height="${y(a) - y(a + pas) - 2}" fill="#ffd36b"/>`;
  }
  const loi = [];
  for (let v = -MAX; v <= MAX; v += .08) loi.push((T + 6 + Math.exp(-(v ** 2) / 2) / Math.sqrt(2 * Math.PI) * ech).toFixed(1) + ' ' + y(v).toFixed(1));
  svg.innerHTML = chemins.map((c, i) => `<path d="${ligne(c)}" fill="none" stroke="${i ? ['#5cc4f5', '#8dacff', '#1d5aff'][i % 3] : '#04135c'}" stroke-width="${i ? 1 : 3}" opacity="${i ? .6 : 1}"/>`).reverse().join('')
    + barres + `<path d="M${loi.join('L')}" fill="none" stroke="#04135c" stroke-width="3"/>`;
}

$('langue').onclick = () => { langue = mot('en', 'fr'); try { localStorage.setItem('langue', langue); } catch {} afficher(); };
$('relancer').onclick = () => { simuler(); dessiner(); };
// La vidéo ne se charge qu'au clic : la page reste légère.
$('seances').onclick = e => {
  const b = e.target.closest('.lire'); if (!b) return;
  const f = document.createElement('iframe');
  f.src = b.dataset.src; f.title = b.dataset.titre; f.allow = 'fullscreen; encrypted-media; picture-in-picture'; f.allowFullscreen = true;
  b.replaceWith(f); f.focus();
};
$('q').oninput = $('annee').onchange = $('axe').onchange = publications;
simuler();
afficher();
const taille = new ResizeObserver(dessiner);
taille.observe($('brownien'));
}

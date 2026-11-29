// README du hub genere depuis GROUPES (etape 10, D1 ; audit I1-I3) et classement du mur en L sous EN 1997.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const charger = () => import(pathToFileURL(path.join(__dirname, '..', 'scripts', 'readme.mjs')).href);
const readme = () => fs.readFileSync(path.join(__dirname, '..', 'README.md'), 'utf8');

test('le tableau des outils du README est a jour (node scripts/readme.mjs)', async () => {
  const R = await charger();
  assert.equal(readme().replace(/\r\n/g, '\n'), R.readmeAJour(readme()).replace(/\r\n/g, '\n'));
});

test('chaque outil publie des GROUPES figure une fois dans le README', async () => {
  const R = await charger();
  const t = readme();
  for (const g of R.groupes()) {
    for (const o of g.outils) {
      if (o.renvoi || !o.href) continue;
      assert.ok(t.includes(`(${o.href})`), `${R.texte(o.nom)} absent du README`);
    }
  }
  assert.doesNotMatch(t, /Fondbis|fondbis/);
});

test('le mur en L est range sous EN 1997 seulement, avec le beton arme (retour du 29/11/2026)', async () => {
  const R = await charger();
  const avecMur = R.groupes().filter((x) => x.outils.some((o) => /mur-en-l/.test(o.href ?? '')));
  assert.equal(avecMur.map((x) => x.id).join(','), 'en1997');
  const mur = avecMur[0].outils.find((o) => /mur-en-l/.test(o.href ?? ''));
  assert.ok(!mur.renvoi);
  assert.match(R.texte(mur.long), /EN 1992-1-1/);
});

test('texte : indices et entites convertis, barres echappees', async () => {
  const R = await charger();
  assert.equal(R.texte('K<sub>a</sub> &sect;6.2 a|b'), 'K_a §6.2 a\\|b');
});

test('D2 : la liste de diffusion de CONVENTIONS.md couvre tous les outils publies du hub', async () => {
  const R = await charger();
  const { DEPOTS } = await import(pathToFileURL(path.join(__dirname, '..', 'scripts', 'conventions.mjs')).href);
  const depots = new Set(Object.values(DEPOTS));
  for (const g of R.groupes()) {
    for (const o of g.outils) {
      if (!o.href || o.route) continue;
      const depot = new URL(o.href).pathname.split('/').filter(Boolean)[0];
      assert.ok(depots.has(depot), `${depot} absent de scripts/conventions.mjs`);
    }
  }
  const conv = fs.readFileSync(path.join(__dirname, '..', 'CONVENTIONS.md'), 'utf8');
  assert.match(conv, /kPa/);
  assert.doesNotMatch(conv, /`assemblages-ec3`,\s*`poinconnement`/);
});

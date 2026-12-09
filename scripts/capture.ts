/**
 * Capture automatique d'un site client pour le portfolio.
 *
 *   npm run capture -- <url> <slug>
 *   ex. npm run capture -- https://www.salon-exemple.fr salon-exemple
 *
 * - Capture ordinateur 1440×900 et capture mobile 390×844 (rétina ×2).
 * - Attend le chargement complet, tente de fermer les bandeaux cookies.
 * - Enregistre dans src/content/projets/<slug>/captureDesktop.png et captureMobile.png.
 * - Si le projet n'existe pas encore, crée une fiche BROUILLON (couverture = capture ordinateur)
 *   à compléter ensuite dans /keystatic.
 */
import { chromium, type Browser, type Page, devices } from 'playwright';
import { dump, load } from 'js-yaml';
import { existsSync } from 'node:fs';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const [rawUrl, slug] = process.argv.slice(2);

function fail(msg: string): never {
  console.error(`\n✗ ${msg}\n`);
  process.exit(1);
}

if (!rawUrl || !slug) {
  fail('Usage : npm run capture -- <url> <slug>\n  ex. npm run capture -- https://www.salon-exemple.fr salon-exemple');
}
let url: URL;
try {
  url = new URL(/^https?:\/\//.test(rawUrl) ? rawUrl : `https://${rawUrl}`);
} catch {
  fail(`URL invalide : ${rawUrl}`);
}
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  fail(`Slug invalide : « ${slug} ». Utilisez uniquement des minuscules, chiffres et tirets (ex. salon-exemple).`);
}

const ROOT = path.resolve(import.meta.dirname, '..');
const dir = path.join(ROOT, 'src/content/projets', slug);
const entryFile = path.join(dir, 'index.yaml');

// --- Bandeaux cookies -------------------------------------------------------

/** Boutons connus des gestionnaires de consentement courants en France (refus en priorité). */
const CONSENT_SELECTORS = [
  // Axeptio
  '#axeptio_btn_dismiss',
  '#axeptio_btn_acceptAll',
  // Tarteaucitron
  '#tarteaucitronAllDenied2',
  '#tarteaucitronPersonalize2',
  // Didomi
  '#didomi-notice-disagree-button',
  '#didomi-notice-agree-button',
  // OneTrust
  '#onetrust-reject-all-handler',
  '#onetrust-accept-btn-handler',
  // Cookiebot
  '#CybotCookiebotDialogBodyButtonDecline',
  '#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll',
  // Complianz, CookieYes, Cookie Notice (WordPress)
  '.cmplz-deny',
  '.cky-btn-reject',
  '#cn-refuse-cookie',
  '#cn-accept-cookie',
  // Osano / Cookie Consent
  '.cc-deny',
  '.cc-dismiss',
];

const CONSENT_TEXT =
  /^\s*(continuer sans accepter|tout refuser|refuser( tout| et fermer)?|je refuse|tout accepter|accepter( et fermer| tout)?|j'accepte|j’accepte|ok|compris|reject all|accept all|accept|agree|i agree)\s*$/i;

/** Conteneurs à masquer si aucun bouton n'a fonctionné. */
const CONSENT_CONTAINERS = [
  '#axeptio_overlay',
  '#tarteaucitronRoot',
  '#didomi-host',
  '#onetrust-consent-sdk',
  '#CybotCookiebotDialog',
  '#cmplz-cookiebanner-container',
  '.cky-consent-container',
  '#cookie-notice',
  '.cc-window',
  '#usercentrics-root',
  '#sd-cmp',
  '[id*="cookie" i][class*="banner" i]',
  '[class*="cookie-banner" i]',
  '[class*="cookie-consent" i]',
];

async function hideConsentContainers(page: Page): Promise<number> {
  return page.evaluate((sels) => {
    let n = 0;
    for (const s of sels) {
      document.querySelectorAll<HTMLElement>(s).forEach((el) => {
        el.style.setProperty('display', 'none', 'important');
        n++;
      });
    }
    document.documentElement.style.removeProperty('overflow');
    document.body.style.removeProperty('overflow');
    return n;
  }, CONSENT_CONTAINERS);
}

async function dismissCookies(page: Page): Promise<string> {
  let clicked = '';
  outer: for (const frame of page.frames()) {
    for (const sel of CONSENT_SELECTORS) {
      const el = frame.locator(sel).first();
      if (await el.isVisible().catch(() => false)) {
        await el.click({ timeout: 2000 }).catch(() => {});
        clicked = `bouton ${sel}`;
        break outer;
      }
    }
  }
  if (!clicked) {
    const byText = page.getByRole('button', { name: CONSENT_TEXT }).first();
    if (await byText.isVisible().catch(() => false)) {
      const label = (await byText.textContent())?.trim() ?? '';
      await byText.click({ timeout: 2000 }).catch(() => {});
      clicked = `bouton « ${label} »`;
    }
  }
  // Laisse le temps aux animations de fermeture, puis masque ce qui reste (voile, message de remerciement…).
  if (clicked) await page.waitForTimeout(2000);
  const hidden = await hideConsentContainers(page);
  if (clicked) return clicked;
  return hidden ? `${hidden} bandeau(x) masqué(s)` : 'aucun bandeau détecté';
}

// --- Capture -----------------------------------------------------------------

async function settle(page: Page): Promise<void> {
  // Certains sites ne terminent jamais l'événement « load » (widget, carte, police externe…) :
  // on attend le DOM, puis le chargement complet avec une limite, sans échouer.
  for (let attempt = 1; ; attempt++) {
    try {
      await page.goto(url.href, { waitUntil: 'domcontentloaded', timeout: 120_000 });
      break;
    } catch (err) {
      if (attempt >= 3) throw err;
      console.log(`  (chargement difficile, nouvelle tentative ${attempt + 1}/3…)`);
    }
  }
  await page.waitForLoadState('load', { timeout: 20_000 }).catch(() => {});
  await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  await page.evaluate(() => document.fonts?.ready);
  // Fait défiler la page pour déclencher les images en lazy-load, puis revient en haut.
  await page.evaluate(async () => {
    const step = window.innerHeight;
    for (let y = 0; y < Math.min(document.body.scrollHeight, step * 8); y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 150));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState('networkidle', { timeout: 8_000 }).catch(() => {});
  // Attend que les images visibles à l'écran soient réellement chargées (connexion lente).
  await page
    .waitForFunction(
      () =>
        [...document.images]
          .filter((img) => {
            const r = img.getBoundingClientRect();
            return r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
          })
          .every((img) => img.complete && img.naturalWidth > 0),
      undefined,
      { timeout: 30_000, polling: 250 },
    )
    .catch(() => console.log('  (certaines images ne se sont pas chargées à temps)'));
  await page.waitForTimeout(1200);
}

async function launch(): Promise<Browser> {
  try {
    return await chromium.launch();
  } catch {
    try {
      // Repli : le Google Chrome installé sur l'ordinateur.
      return await chromium.launch({ channel: 'chrome' });
    } catch {
      fail('Aucun navigateur disponible. Lancez une fois : npx playwright install chromium');
    }
  }
}

async function shoot(
  browser: Browser,
  options: Parameters<Browser['newContext']>[0],
  file: string,
  label: string,
): Promise<void> {
  const context = await browser.newContext({ ...options, locale: 'fr-FR', timezoneId: 'Europe/Paris' });
  const page = await context.newPage();
  await settle(page);
  const cookies = await dismissCookies(page);
  await page.waitForTimeout(400);
  await page.screenshot({ path: file, type: 'png' });
  await context.close();
  console.log(`✓ ${label} → ${path.relative(ROOT, file)} (cookies : ${cookies})`);
}

// --- Fiche projet --------------------------------------------------------------

type Entry = Record<string, unknown>;

async function writeEntry(entry: Entry): Promise<void> {
  await writeFile(entryFile, dump(entry, { lineWidth: -1, noRefs: true }), 'utf8');
}

async function main(): Promise<void> {
  await mkdir(dir, { recursive: true });
  const desktopFile = path.join(dir, 'captureDesktop.png');
  const mobileFile = path.join(dir, 'captureMobile.png');

  console.log(`Capture de ${url.href}…`);
  const browser = await launch();
  let pageTitle = '';
  try {
    await shoot(browser, { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, desktopFile, 'Ordinateur 1440×900');
    const iphone = devices['iPhone 14'] ?? {};
    await shoot(
      browser,
      { ...iphone, viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
      mobileFile,
      'Mobile 390×844',
    );
    const ctx = await browser.newContext();
    const p = await ctx.newPage();
    await p.goto(url.href, { waitUntil: 'domcontentloaded', timeout: 30_000 }).catch(() => {});
    pageTitle = (await p.title().catch(() => '')).split(/[|–—-]/)[0]?.trim() ?? '';
    await ctx.close();
  } finally {
    await browser.close();
  }

  const rel = (file: string) => `../${slug}/${file}`;

  if (existsSync(entryFile)) {
    const entry = (load(await readFile(entryFile, 'utf8')) ?? {}) as Entry;
    entry.captureDesktop = rel('captureDesktop.png');
    entry.captureMobile = rel('captureMobile.png');
    if (!entry.url) entry.url = url.href;
    await writeEntry(entry);
    console.log(`✓ Fiche existante mise à jour : ${path.relative(ROOT, entryFile)}`);
  } else {
    await copyFile(desktopFile, path.join(dir, 'couverture.png'));
    const host = url.hostname.replace(/^www\./, '');
    await writeEntry({
      titre: pageTitle || host,
      statut: 'brouillon',
      client: pageTitle || '[À REMPLIR] Nom du client',
      secteur: null,
      type: 'vitrine',
      couleurPanneau: 'auto',
      annee: new Date().getFullYear(),
      url: url.href,
      resume: '[À REMPLIR] Résumé du projet en 160 caractères maximum.',
      couverture: rel('couverture.png'),
      couvertureAlt: `Page d’accueil du site ${host}`,
      captureDesktop: rel('captureDesktop.png'),
      captureMobile: rel('captureMobile.png'),
      galerie: [],
      besoin: '[À REMPLIR] Le contexte du client et ce qu’il attendait de son site.\n',
      realisation: '[À REMPLIR] Ce que vous avez conçu et développé.\n',
      resultat: '[À REMPLIR] Ce qui a changé pour le client. Uniquement des faits vérifiables.\n',
      technologies: [],
      temoignage: {},
      misEnAvant: false,
      ordre: 10,
    });
    console.log(`✓ Nouvelle fiche BROUILLON créée : ${path.relative(ROOT, entryFile)}`);
  }

  console.log(`\nÉtape suivante : npm run dev, puis ouvrez http://127.0.0.1:4321/keystatic/collection/projets/item/${slug}`);
  console.log('Choisissez le secteur, complétez les textes, passez le statut à « Publié » et enregistrez.\n');
}

main().catch((err: unknown) => fail(err instanceof Error ? err.message : String(err)));

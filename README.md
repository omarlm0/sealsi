# SEALSI — Oceanic Scent 5 L

Site vitrine et parcours de demande de devis pour la lessive liquide **SEALSI
Oceanic Scent 5 L**, construit à partir du pack de livraison final
(`SEALSI_Web_Design_Handoff_Final_Packaging_v1`).

> **Modèle commercial : sur devis.** Aucun prix public, aucun paiement en ligne
> et aucune promesse de stock. Le tarif, les disponibilités et les modalités de
> livraison sont confirmés par SEALSI avant toute commande.

## Stack

- React 19 + TypeScript
- Vite 8
- CSS design system maison (`src/index.css`), sans Tailwind
- Vitest pour les tests unitaires
- Polices auto-hébergées : Inter (latin) et Noto Sans Arabic (arabe), via
  `@fontsource-variable`

## Démarrage

```bash
npm install
npm run dev
```

Le site est servi sur <http://localhost:5173>.

| Commande                  | Rôle                                                       |
| ------------------------- | ---------------------------------------------------------- |
| `npm run dev`             | Serveur de développement avec rechargement à chaud         |
| `npm run build`           | Vérification TypeScript + build de production dans `dist/` |
| `npm run preview`         | Prévisualisation du build                                  |
| `npm run typecheck`       | TypeScript seul                                            |
| `npm test`                | Tests Vitest (routing, calculs, i18n, helpers de demande)  |
| `npm run optimize:images` | Régénère les variantes WebP et l’image Open Graph          |

## Langues et routes

Le site est bilingue **français / arabe**. La langue fait partie de l’URL :
le français vit à la racine, l’arabe sous le préfixe `/ar`. Chaque version est
donc indexable, partageable et restaurable depuis un signet — il n’y a plus de
préférence stockée dans `localStorage`.

- `/` et `/demande` → français, `lang="fr"`, `dir="ltr"`
- `/ar` et `/ar/demande` → arabe, `lang="ar"`, `dir="rtl"`
- Le sélecteur FR / AR du header réécrit l’URL (`pushState`) en conservant la
  page courante ; Précédent / Suivant resynchronisent la langue depuis l’URL.
- Les balises `hreflang` (`fr`, `ar`, `x-default`), le canonical, `og:locale` et
  le JSON-LD suivent la page et la langue actives.

Le routage utilise l’API History (URL lisibles, sans `#`).

| URL (préfixer par `/ar` pour l’arabe) | Page                                           |
| ------------------------------------- | ---------------------------------------------- |
| `/`                                   | Accueil : hero, signature, produit, pro         |
| `/demande`                            | Commande : quantité, coordonnées et récapitulatif sur une page |
| `/selection`                          | Ancienne URL, redirigée côté client vers `/demande` |
| `/revendeurs`                         | Offre revendeurs + formulaire de commande (quantité & coordonnées) |
| `/revendeurs/infos`                   | Formulaire d’information revendeur (cible directe) |
| `/professionnels`                     | Offre professionnels + formulaire de commande (quantité & coordonnées) |
| `/professionnels/infos`               | Formulaire d’information professionnel (cible directe) |
| `/contact`                            | Page contact : téléphone, e-mail et accès au formulaire |
| `/dashboard`                          | Tableau de bord interne des demandes (hors navigation, `noindex`) |
| `/mentions-legales`                   | Mentions légales                                |
| `/confidentialite`                    | Politique de confidentialité                    |
| `/conditions-de-vente`                | Conditions générales de vente                   |
| `/404` (et toute URL inconnue)        | Page introuvable, en `noindex`                  |

Les liens de section utilisent des ancres (`/#univers`, `/ar#univers`).

## Contenu et règles produit

Les textes des deux langues vivent dans **`src/i18n/copy.ts`** (source unique :
`COPY.fr` et `COPY.ar` partagent la même structure, vérifiée par un test). Les
faits produit, les routes et les helpers de langue sont dans
**`src/data/site.ts`**. L’identité, les coordonnées et les champs légaux sont
dans **`src/config/company.ts`** (ré-exporté par `business.ts`) ; le contenu des
trois pages légales est dans `COPY.*.legal.docs`.

- Bouteille : **5 L**
- Carton : **4 bouteilles = 20 L**
- Quantité exprimée en **cartons entiers** (1 à 999 dans cette version)
- **100 lavages** sur la base de 50 ml par lavage, selon dosage, charge et
  dureté de l’eau
- Aucun prix, taxe, stock ou service non validé n’est affiché

Le plafond de 999 cartons est une **limite de démonstration** : remplacez-la par
la règle commerciale validée avant mise en ligne.

## Commande et persistance

- La quantité est stockée dans `localStorage` sous la clé `sealsi-cartons`.
- Avec **Supabase configuré** (recommandé), chaque demande envoyée (commande ou
  information) est insérée dans la table partagée `public.requests` via
  `src/lib/requestsApi.ts`. Elle apparaît dans `/dashboard` sur tous les
  appareils après connexion de l’équipe.
- **Sans Supabase**, le formulaire retombe sur un stockage local
  (`localStorage`, clé `sealsi-requests`, `src/lib/requestStore.ts`) : la demande
  n’est alors visible que dans `/dashboard` sur le même navigateur.
- `/demande` réunit la quantité et les coordonnées sur une seule page.
- Aucune quantité n’est forcée à l’arrivée : la quantité démarre vide et le
  bouton de confirmation reste bloqué tant qu’un nombre entier de cartons n’a
  pas été choisi. Le plafond de 999 et les raccourcis restent des valeurs de
  démonstration.
- Depuis une page métier, le bouton principal du hero fait défiler jusqu’au
  formulaire intégré (`/professionnels#commande`, `/revendeurs#commande`), qui
  combine quantité et coordonnées sur place.

## Formulaire de commande

`src/components/OrderForm.tsx` réunit la quantité et le formulaire. Il est
partagé par `/demande` (avec fil d’Ariane et étapes) et par les pages
`/revendeurs` et `/professionnels`, où il remplace l’ancien sélecteur de
volumes. Il valide les champs côté client (nom, téléphone, ville, e-mail
facultatif, consentement), place le focus sur le premier champ invalide,
conserve les valeurs saisies et annonce les erreurs via `role="alert"`.

Le formulaire contient un **champ piège** invisible : un robot qui le remplit
reçoit une confirmation factice sans aucune requête réseau.

### Brancher Supabase (base partagée + connexion équipe)

Les requêtes utilisent l’API REST et l’API Auth de Supabase directement avec
`fetch` (aucun SDK à installer). Le client est dans **`src/lib/supabase.ts`**,
les opérations métier dans **`src/lib/requestsApi.ts`** et le schéma SQL dans
**`supabase/schema.sql`**.

1. Créez un projet sur <https://supabase.com>.
2. Dans **SQL Editor**, exécutez le contenu de `supabase/schema.sql`. Il crée
   la table `public.requests`, ses index, active la RLS et applique ces règles :
   - `anon` peut seulement **insérer** une demande (`status = 'new'`, `note = ''`) ;
   - `authenticated` peut **lire et mettre à jour** les demandes ;
   - personne ne peut supprimer via l’API publique.
3. Dans **Authentication > Users**, créez manuellement le compte de l’équipe
   (e-mail + mot de passe, avec **Auto Confirm User** coché), puis désactivez
   les inscriptions publiques (**Sign In / Providers** selon la version du
   tableau de bord).
4. La config publique du projet (URL + clé **publishable**) est déjà versionnée
   dans **`.env`** : tout hébergeur qui construit depuis GitHub la récupère
   automatiquement. Pour surcharger en local, créez `.env.local` ; pour un autre
   projet, définissez `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` dans
   l’environnement de l’hébergeur :

   ```env
   VITE_SUPABASE_URL=https://xxxxxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=...
   ```

   N’utilisez jamais une clé `service_role` dans une variable `VITE_*` : toute
   valeur `VITE_*` est envoyée au navigateur. La clé publishable/anon est
   publique par conception ; ce sont les politiques RLS qui protègent les
   données.

5. Relancez le serveur de développement (ou le build). Les formulaires envoient
   désormais les demandes dans `public.requests`, et `/dashboard` demande la
   connexion avant de les afficher.

Payload inséré (correspond aux colonnes de `public.requests`) :

```json
{
  "reference": "SLS-20261104-ABCD",
  "kind": "order",
  "created_at": "2026-11-04T10:30:00.000Z",
  "status": "new",
  "note": "",
  "details": {
    "reference": "SLS-20261104-ABCD",
    "createdAt": "2026-11-04T10:30:00.000Z",
    "product": "Oceanic Scent 5 L",
    "cartons": 6,
    "bottles": 24,
    "litres": 120,
    "type": "Professionnel / revendeur",
    "name": "…",
    "company": "…",
    "phone": "…",
    "city": "…",
    "email": "…",
    "message": "…"
  }
}
```

Pour une demande d’information, `kind` vaut `"info"` et `details` contient
`audience` (`professional` ou `reseller`), `company` ou `name`, `email`,
`phone`, `address` et `city`.

En cas d’échec réseau ou de refus Supabase, le visiteur voit un message
d’erreur dans une fenêtre de dialogue et peut réessayer sans quitter le
formulaire ; aucun lien WhatsApp ou brouillon e-mail n’est proposé.

### Sans Supabase (mode démo local)

Si `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` sont vides, **aucune donnée
n’est envoyée sur le réseau**. La soumission enregistre la demande dans le
`localStorage` du navigateur, génère une référence et ouvre la fenêtre de
confirmation. La demande apparaît immédiatement dans `/dashboard` sur ce même
navigateur, sans connexion.

> **Limite importante :** ce mode local ne partage pas les demandes entre
> appareils ni entre navigateurs. Il est destiné au développement et aux tests,
> pas à la production.

## Formulaire d’information (professionnels / revendeurs)

`src/components/InfoRequestForm.tsx` alimente les pages dédiées
`/professionnels/infos` et `/revendeurs/infos` avec un formulaire court de
demande d’information. Le bouton principal des pages métier, lui, ouvre
désormais le formulaire de commande complet (`OrderForm`).

- **Professionnel** : nom de la société (obligatoire), nom du contact, e-mail,
  téléphone, adresse, ville.
- **Revendeur** : nom du commerce (obligatoire, `Nom du commerce`), nom du
  contact (obligatoire), e-mail, téléphone, adresse, ville.

Les deux variantes partagent la validation, le champ piège, le consentement et
la même transmission que `OrderForm` : insertion Supabase si la base est
configurée, sinon enregistrement local avec une référence dédiée. En cas
d’échec, une fenêtre d’erreur permet de réessayer sans quitter le formulaire. Le payload contient `reference`,
`createdAt`, `audience` (`professional` ou `reseller`), puis `company` ou
`name`, `email`, `phone`, `address` et `city`.

## Tableau de bord équipe (`/dashboard`)

`src/pages/DashboardPage.tsx` :

- **Avec Supabase**, affiche un formulaire de connexion (e-mail + mot de passe
  du compte créé dans Supabase). Une fois connecté, il charge les demandes
  depuis la table partagée et enregistre chaque changement de statut ou note
  directement dans Supabase. La session est rafraîchie automatiquement et
  effacée à la déconnexion ou à l’expiration.
- **Sans Supabase**, lit et modifie les demandes du `localStorage` de ce
  navigateur (mode démo).

Chaque demande est présentée sous forme de fiche : type de demande, référence,
date, coordonnées du client, quantité pour les commandes, message éventuel. Le
tableau de bord permet de :

- appeler le client via un lien `tel:` ou copier son numéro ;
- filtrer par statut (`À rappeler`, `Confirmée`, `Annulée`) et rechercher par
  nom, téléphone, référence, société, ville ou e-mail ;
- changer le statut d’une demande et enregistrer une note interne ;
- se déconnecter de la session équipe.

La route est masquée de la navigation publique, exclue du sitemap et générée en
`noindex, follow`. L’accès aux données est protégé par la connexion Supabase et
les politiques RLS : un visiteur non connecté ne peut ni lire ni modifier les
demandes. Limitez la création de comptes dans Supabase (inscriptions publiques
désactivées) et ne partagez le compte équipe qu’avec les personnes concernées.

## Sécurité

Les mesures en place et la liste de contrôle sont détaillées dans
[SECURITY.md](SECURITY.md). En résumé :

- `supabase/schema.sql` (ré-exécutable dans le SQL Editor sur un projet
  existant) ajoute la validation serveur des demandes, des contraintes de
  taille, des triggers anti-falsification, la journalisation des modifications
  (`public.request_events`) et limite les mises à jour authentifiées aux seules
  colonnes `status` et `note`.
- Les en-têtes de sécurité sont fournis pour Vercel (`vercel.json`) et
  Netlify/Cloudflare Pages (`public/_headers`) : CSP stricte sans script inline
  (le bootstrap de langue vit dans `public/lang-boot.js`), HSTS, `nosniff`,
  `frame-ancestors 'none'`, politiques de permissions et COOP/CORP.
- Côté Supabase : inscriptions publiques désactivées (déjà le cas), un compte
  par membre de l’équipe, protection contre les mots de passe compromis,
  URL de redirection limitées au domaine de production, SMTP + SPF/DKIM/DMARC.
- Limite connue : n’importe qui peut encore envoyer des demandes via l’API
  publique (validation et quotas de taille côté base, mais pas de CAPTCHA ni de
  limitation de débit). Pour la production, placer les envois derrière une Edge
  Function/Worker avec Turnstile et supprimer l’INSERT public direct.

## Coordonnées et informations légales

`src/config/company.ts` centralise (et `src/config/business.ts` ré-exporte) :

- le domaine (`https://www.sealsi.com` — **à confirmer**),
- l’e-mail `sealsi.contact@gmail.com` et le téléphone `+212 730 804 136`
  (**à confirmer**),
- les champs légaux marqués `[À COMPLÉTER]` (raison sociale, siège, SIRET,
  TVA, responsable de publication, hébergeur, médiateur).

La page publique `/contact` (et `/ar/contact`) reprend le téléphone, l’e-mail et
un accès au formulaire de demande, sans aucun lien WhatsApp.

Les pages légales affichent un encart rappelant que ces champs doivent être
remplacés avant la mise en ligne. Aucune donnée d’entreprise n’est inventée.
Leur contenu bilingue est dans `src/i18n/copy.ts` (`legal.docs`) : c’est la
seule source, aucune copie n’est maintenue ailleurs.

`npm run build` liste les champs légaux encore vides. Pour interdire un build
de production tant qu’ils restent des marqueurs, lancez-le avec
`SEALSI_STRICT_LEGAL=1` : le premier `[À COMPLÉTER]` fait alors échouer le
build.

## Notifications des nouvelles demandes

Deux canaux préviennent l’équipe lorsqu’un client envoie une commande ou une
demande d’information :

- **Tableau de bord** (`/dashboard`) : tant que la page est ouverte, elle
  vérifie les nouvelles demandes toutes les 15 secondes (et au retour sur
  l’onglet). Une bannière, un son et — après un clic sur « Activer les alertes
  navigateur » — une notification du navigateur signalent chaque nouvelle
  demande. Aucune configuration Supabase n’est requise.
- **E-mail** : la fonction Edge `supabase/functions/notify-request` envoie un
  e-mail à `sealsi.contact@gmail.com` via [Resend](https://resend.com) à
  chaque insertion dans `public.requests`.

Mise en place de l’e-mail (une seule fois) :

1. Créer un compte Resend (avec `sealsi.contact@gmail.com`) et une clé API.
   Sans domaine vérifié, l’expéditeur par défaut `SEALSI <onboarding@resend.dev>`
   fonctionne pour l’adresse du compte Resend. Pour envoyer depuis
   `contact@sealsi.com`, vérifier le domaine puis définir `NOTIFY_FROM`.
2. Déployer la fonction et enregistrer les secrets (CLI Supabase) :
   ```bash
   supabase functions deploy notify-request
   supabase secrets set RESEND_API_KEY=re_xxx
   # optionnel : NOTIFY_FROM="SEALSI <contact@sealsi.com>" NOTIFY_EMAIL=autre@exemple.com
   ```
3. Dans le tableau de bord Supabase : **Database → Webhooks → Create a new
   webhook** : table `requests`, événement `Insert`, type **Supabase Edge
   Function**, fonction `notify-request`. Laisser Supabase ajouter l’en-tête
   d’autorisation (la fonction conserve la vérification JWT par défaut).
4. Tester en envoyant une demande depuis le site : l’e-mail doit arriver sur
   `sealsi.contact@gmail.com`.

Ne jamais mettre la clé Resend dans une variable `VITE_*` ni dans le dépôt :
elle reste un secret de la fonction Edge.

## Images

Les visuels sont dans `public/assets`, avec des variantes WebP responsives :

- hero : `oceanic-hero.webp` (1881 × 836) et `-640` / `-960` / `-1280` / `-1600`
- hero mobile : recadrage dédié bouteille + arches `oceanic-hero-mobile.webp`
  (931 × 836) et `-480` / `-720`
- packshot : 320 / 480 / 640 px (`sealsi-oceanic-packshot-*.webp`)
- signature : 700 / 1000 / 1400 px (`sealsi-oceanic-signature*.webp`)
- Open Graph : `sealsi-og.jpg` (1200 × 630, généré depuis le master)

Le script externe `public/lang-boot.js` applique `lang` / `dir` avant le
premier rendu, puis précharge la variante mobile ou desktop du hero selon la
largeur de l’écran (`imagesrcset`). La page d’accueil utilise un `<picture>`
qui sert le recadrage mobile sous 760 px et les variantes larges au-dessus.

> La scène hero est une direction visuelle générée. Avant production,
> remplacez-la par un rendu 3D ou une retouche avec l’étiquette source exacte
> pour garantir les petits textes et les proportions du packaging.

`npm run optimize:images` régénère ces fichiers depuis
`assets-src/products/sealsi-oceanic-packshot.png`,
`assets-src/products/oceanic-hero.png` (scène 1881 × 836, recadrée pour le
mobile par le script) et `public/assets/sealsi-oceanic-signature.webp`. Le
dossier `assets-src/` n’est **pas versionné** : conservez-le localement pour
pouvoir relancer le script.

Le master PNG n’est plus dupliqué dans `public/` : seules les variantes WebP et
l’image Open Graph sont déployées. Le logo du header et du footer utilise
`sealsi-logo-*.webp` (le PNG reste la référence du JSON-LD `Organization`).

## Mise en page et performance

- Coque fluide : `--container: 1600px` et gouttières de 64 px (40 px sous
  1050 px, 22 px sous 760 px). Toutes les sections, le header, le hero, les
  formulaires et le footer partagent ces deux tokens.
- Le header centre réellement la navigation entre la marque et les utilitaires
  à partir de 1180 px ; le sélecteur de langue reste accessible avant que le
  logo ou les liens ne se compriment.
- Hero : scène en image de fond pleine largeur à partir de 761 px, avec la
  bouteille à droite et un voile dégradé à gauche pour garder le texte lisible ;
  sous 760 px, le texte reste sur le fond marine puis le recadrage mobile
  bouteille + arches s’affiche en bas avec un fondu (aucune image lourde ni
  grand packshot à charger sur téléphone). La légende « Oceanic Scent » garde
  son fond translucide sur desktop et est masquée sur mobile.
- Les routes secondaires (`/revendeurs`, `/professionnels`, formulaires
  d’information, contact, tableau de bord, pages légales, 404) sont chargées en
  `React.lazy` ; l’accueil et le parcours de commande restent dans le bundle
  initial.
- Images : `width` / `height` sur le hero, le packshot, la signature et le
  logo ; `loading="lazy"` sous la ligne de flottaison ; préchargement de la
  variante mobile ou desktop du hero via `public/lang-boot.js`.

## Indexation et SEO

Le site est prêt à être indexé :

- `index.html` : `robots` = `index, follow`, canonical absolu, `hreflang`
  (`fr`, `ar`, `x-default`), Open Graph et Twitter Cards avec une image
  absolue `1200 × 630` et un texte alternatif localisé
- `scripts/seo-prerender.ts` génère, à la fin du build, un fichier HTML statique
  par route (`dist/**/index.html`) et `dist/404.html`, avec le bon `lang` /
  `dir`, le titre, la description, le canonical, les `hreflang` et le JSON-LD
- le JSON-LD `Organization` / `WebSite` / `Product` vient de
  `src/seo/meta.ts` (partagé entre le build et `App.tsx`), avec `inLanguage` et
  `url` qui suivent la langue
- `public/robots.txt` : `Allow: /` et déclaration du sitemap
- `public/sitemap.xml` : chaque page indexable en version FR et `/ar`, avec les
  liens `xhtml:link` réciproques ; `/contact` y figure, `/dashboard` non
- `/dashboard` et `/ar/dashboard` sont prérendus en `noindex, follow` et
  masqués de la navigation publique ; `/selection` et la 404 restent également
  en `noindex, follow`
- le routeur met à jour le titre, la description, le canonical, `og:url`,
  `og:locale`, `hreflang` et `robots` à chaque navigation ; la page 404 reste
  en `noindex, follow` et le serveur renvoie un vrai statut 404

Avant mise en ligne, confirmez le domaine, les coordonnées et les informations
légales, puis vérifiez le sitemap dans la Search Console.

## Accessibilité

- Lien d’évitement vers le contenu principal
- Vrais liens et boutons, navigation clavier complète
- Focus visible, `aria-current`, `aria-expanded`, `aria-pressed` sur FR / AR
- Labels explicites, `aria-invalid` et `aria-describedby` sur les erreurs
- Erreurs annoncées avec `role="alert"`
- `<dialog>` native pour la confirmation ou l’erreur d’envoi d’une demande
- Titres hiérarchisés (`h1` → `h2` → `h3`), y compris dans le pied de page
- Prise en charge de `prefers-reduced-motion`
- RTL complet : propriétés logiques (`inset-inline-*`, `padding-inline-*`,
  `border-inline-*`, `text-align: end`), flèches directionnelles inversées et
  interlignage/letter-spacing adaptés à l’arabe
- Aucun débordement horizontal, mise en page sur une colonne en mobile

## Déploiement

Déployez le contenu de `dist/`. Chaque route possède son propre
`index.html` ; il n’y a **pas** de réécriture SPA globale, afin que les URL
inconnues renvoient un vrai 404 et un statut HTTP 404.

Des fichiers prêts à l’emploi sont fournis :

- `public/_redirects` pour Netlify / Cloudflare Pages
- `vercel.json` pour Vercel

Ils ne contiennent que les redirections permanentes des anciennes URL
(`/selection`, `/lessive/oceanic-5l` et leurs équivalents `/ar`).

Exemple Nginx :

```nginx
location / {
  try_files $uri $uri/ =404;
}
error_page 404 /404.html;
```

La configuration publique Supabase est versionnée dans `.env` (clé
publishable uniquement). Pour utiliser un autre projet, surchargez
`VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` dans l’environnement de build
de votre hébergeur. Sans configuration, le site fonctionne mais le tableau de
bord reste limité au navigateur de chaque appareil.

## Checklist avant mise en ligne

- [ ] Confirmer le domaine et mettre à jour `SITE.url`, `index.html`,
      `robots.txt`, `sitemap.xml` et les URL `hreflang` si nécessaire
- [ ] Remplacer tous les champs `[À COMPLÉTER]` dans `src/config/company.ts`,
      puis vérifier que `SEALSI_STRICT_LEGAL=1 npm run build` passe
- [ ] Confirmer `sealsi.contact@gmail.com` et le numéro `+212 730 804 136`
- [ ] Créer le projet Supabase, exécuter `supabase/schema.sql`, créer le compte
      équipe et désactiver les inscriptions publiques
- [ ] Vérifier que `.env` (ou l’environnement de l’hébergeur) pointe vers le
      bon projet Supabase (jamais de clé `service_role` en `VITE_*`)
- [ ] Tester une demande publique puis sa lecture et sa mise à jour depuis
      `/dashboard` sur un autre appareil
- [ ] Valider la quantité maximale, les zones de livraison et les délais
- [ ] Vérifier les pages légales avec un conseil juridique
- [ ] Relancer `npm run typecheck`, `npm test`, `npm run build` et
      `npm run optimize:images`
- [ ] Contrôler le rendu FR et `/ar` (RTL) à 360 / 768 / 1024 px, puis lancer
      Lighthouse

# ⚜️ Conforme — vérificateur Loi 96

**En ligne :** https://zito7.github.io/conforme/ · Français · English

![Conforme](docs/apercu.jpg)

Depuis le 1er juin 2025, les nouvelles règles de la Loi 96 sur les **inscriptions de produits** et l’**affichage public** sont en vigueur. Une entreprise fautive risque **3 000 $ à 30 000 $ par infraction**, doublé puis triplé en cas de récidive. Les détaillants, les importateurs et les boutiques en ligne ont des centaines, parfois des milliers de produits à vérifier, souvent à la main.

Conforme fait le tri en quelques secondes :

| Mode | Ce qu’il fait |
|---|---|
| 📷 **Photo** | Lit un emballage ou une vitrine (OCR français + anglais), colore chaque mot selon sa langue et juge : sur un produit, le français doit être au moins équivalent ; sur une affiche avec une marque dans une autre langue, le français doit occuper au moins **deux fois plus d’espace** (mesuré sur les boîtes de texte). |
| 📝 **Texte** | Description, page web, menu : chaque mot anglais est surligné pendant qu’on tape. |
| 🛒 **Catalogue** | Export CSV Shopify, WooCommerce ou Excel : verdict produit par produit, pires cas en premier. |
| 🌐 **Site web** | L’extension Chrome parcourt le site (robots.txt respecté), apparie chaque page anglaise à sa version française (hreflang, `/en/`↔`/fr/`, sous-domaines, `?lang=`) et trouve les phrases anglaises oubliées sur les pages françaises. |
| 🏢 **Mon espace** | Profil d’entreprise (nom, logo, marques de commerce), historique de toutes les analyses, courbe de progrès, plusieurs entreprises pour les agences, sauvegarde par fichier. |
| 🧾 **Rapport PDF** | Daté, au nom et au logo de l’entreprise, à garder au dossier. |
| 📬 **Veille hebdomadaire** | GitHub Actions revérifie chaque client le lundi et envoie par courriel (Resend) ce qui a changé. |
| 🔑 **Abonnements** | Stripe Billing (Payment Links + portail client). Un robot planifié lit les événements Stripe et envoie des clés de licence signées (ECDSA P-256), vérifiées hors ligne : aucun serveur à payer. |

Les marques de commerce se mettent de côté d’un toucher : elles peuvent rester dans une autre langue, mais les mots génériques restent visés.

## Pourquoi c’est différent

- **Rien ne quitte l’ordinateur.** L’OCR (Tesseract, en WebAssembly) et l’analyse tournent dans le navigateur. Les fichiers de langue sont hébergés ici, aucun serveur tiers.
- **Indépendant.** Les outils existants viennent surtout d’agences de traduction, qui vendent ensuite la traduction. Conforme se contente de mesurer.
- **Pensé pour les PME** : pas d’installation, pas de compte.

## Comment ça marche

- `src/lexicon.js` : ~53 000 mots classés français ou anglais selon leur fréquence dans chaque langue (wordfreq, différence de fréquence Zipf d’au moins 1). Les mots ambigus, les chiffres et les unités ne comptent pas. Un mot accentué inconnu compte comme français.
- `src/conforme.js` : découpage en mots (élisions comprises), classement, verdicts produit / affiche, lecture CSV robuste, choix automatique des colonnes de texte d’un export Shopify.
- `src/site.js` : extraction du texte visible, liens, hreflang, appariement FR/EN, robots.txt, robot d’exploration qui accepte n’importe quel `fetch`, comparaison d’une semaine à l’autre.
- `src/licence.js`, `src/store.js`, `src/app.js` : licences signées, espace de travail (IndexedDB), interface.
- `extension/` : extension Chrome (Manifest V3), `monitor/` : veille hebdomadaire.
- `vendor/` : Tesseract.js 5 et les données `fra` + `eng`, servis depuis le site.

Le guide du propriétaire (paiements, licences, veille, extension) : [docs/ADMIN.md](docs/ADMIN.md).

## Lancer

```bash
python3 -m http.server   # puis http://localhost:8000
npm test                 # 51 tests, Node ≥ 18
python3 tools/build_lexicon.py   # régénère le lexique (pip install wordfreq)
```

## Limites

Conforme aide à trouver les problèmes ; ce n’est pas un avis juridique et il ne remplace ni un avocat ni l’OQLF. L’OCR peut rater du texte stylisé ou courbé. Les exceptions de la Charte (produits culturels, marques déposées sans version française au registre, etc.) restent à juger au cas par cas.

© 2026 Joseph Lenz. Tous droits réservés.

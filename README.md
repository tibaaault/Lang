# Lang

Application d'apprentissage des langues par répétition espacée, hébergée
gratuitement sur GitHub Pages, avec Supabase pour les comptes et la
synchronisation.

- **Vietnamien** : un parcours guidé de 32 leçons courtes (190 mots), sans
  vies ni limite — mots à reconnaître, paires à relier, phrases à assembler
  en tuiles, écoute, écriture. Un exercice raté revient en fin de leçon.
- **Comprendre, pas seulement dire** (vietnamien) : cinq dialogues à écouter
  avant d'en voir le texte, les prix à reconnaître à l'oreille, une leçon pour
  marchander, et deux leçons d'entraînement aux tons.
- **Lao** : un kit de séjour en 11 leçons — saluer, remercier, se faire
  comprendre, compter en kips, commander, marchander — avec la prononciation
  en lettres latines sous chaque mot.
- **Thaï** : le même parcours, en 20 leçons (125 mots), avec la prononciation
  en lettres latines sous chaque mot thaï.
- **Phrases utiles** : toutes les phrases d'un parcours, par situation, à
  chercher et à faire lire à voix haute.
- **Anglais à l'oral** : 17 leçons pour qui lit l'anglais mais cherche ses
  mots — tournures pour gagner du temps, calques à éviter, prononciation,
  conversation de pub, et clés pour décoder l'irlandais et l'australien.
  Cinq dialogues à écouter, dont un à Dublin et un en Australie.
  Une unité de phrases à trou pour ne plus hésiter sur la conjugaison
  (did + base, did ou have, participes, modaux).
- **Anglais pas à pas** : 14 leçons écrites pour un vrai débutant, du premier
  « I am » au passé, au futur et à la comparaison, chaque piège de francophone
  expliqué en français.
- **Capitales** : chaque pays a son drapeau, à reconnaître aussi.
- **Anglais B2+** : faux amis, phrasal verbs, vocabulaire de nuance.
- Tous les cours suivent le même format de parcours : un onglet par cours
  suivi, des leçons de cinq mots, et les phrases à trou où l'on écrit.
- **Indonésien** : kit de voyage — politesse, marchandage, commander, s'orienter.
- Exercices à trous, production, écoute, choix multiple.
- Planification par **FSRS** : chaque mot revient juste avant d'être oublié.
- Fonctionne **hors-ligne** et s'installe sur l'écran d'accueil.
- **Plusieurs comptes**, chacun avec sa progression privée et une page
  commune où l'on voit les séries de jours de chacun.

## Notre appart (`/appart/`)

Une seconde page, servie sur `https://<compte>.github.io/<dépôt>/appart/`,
pour chercher un appartement à deux. Mêmes comptes que Lang, même projet
Supabase, tables séparées (`public.appart_*`, voir
[`supabase/appart.sql`](supabase/appart.sql), déjà appliqué).

- **Annonces** : on colle le texte d'une annonce, la fiche se remplit
  (loyer, charges, surface, pièces, DPE, parking, balcon, honoraires…).
  Statut de suivi, date de visite, checklist de visite partagée.
- **Score sur 100** : prix, trajets jusqu'aux deux lieux de travail, avis
  de chacun après la visite, atouts. Poids réglables.
- **Alertes** : critères éliminatoires (meublé, pas de chambre séparée, pas
  de parking, hors budget, DPE G), encadrement des loyers à Lille, plafond
  des honoraires, dépôt de garantie illégal.
- **Comparer** côte à côte, **Budget** (règle du tiers, partage 50/50 ou au
  prorata, coût d'entrée), **Dossier** locataire et rétroplanning du
  déménagement, lettre de présentation.
- On rejoint l'espace commun avec un **code d'invitation** ; les politiques
  RLS réservent toutes les données aux membres du foyer.

Le code est dans [`src/appart/`](src/appart/) ; les calculs et la lecture
d'annonce sont testés dans `src/appart/__tests__/`.

## Ce qu'il faut faire une seule fois

### 1. Supabase (comptes et synchronisation)

Lang s'installe dans un **projet Supabase existant**, partagé avec une autre
application. Tout ce qu'il crée vit dans un schéma séparé nommé `lang` : aucune
table, aucune fonction et aucun déclencheur de l'application existante n'est
touché, et l'ensemble se retire d'un seul `drop schema lang cascade`.

**Cette étape est déjà faite.** Elle est conservée ici pour mémoire, ou pour
reconstruire le projet ailleurs :

1. Ouvrir le projet Supabase, puis **SQL Editor → New query**, coller tout le
   contenu de [`supabase/schema.sql`](supabase/schema.sql), puis **Run**.
2. Aller dans **Project Settings → API** (rubrique *Data API*) et ajouter
   `lang` à la liste **Exposed schemas**, à côté de `public`. Sans cette
   étape, l'API répond `PGRST106` et la synchronisation échoue.
3. Reporter `Project URL` et la clé *publishable* dans
   [`.env.production`](.env.production). L'URL est la racine du projet, sans
   le suffixe `/rest/v1/`.

**Ne pas modifier les réglages d'authentification du projet** : ils sont
communs aux deux applications. La confirmation par email y est déjà
désactivée, donc les inscriptions sont immédiates et ne consomment aucun
quota d'envoi.

> Les comptes (`auth.users`) sont communs aux deux applications : une personne
> inscrite sur l'autre pourrait se connecter à Lang avec les mêmes
> identifiants. Elle n'apparaît dans la liste des profils qu'après avoir
> réellement ouvert Lang, et ne voit alors que des pseudos et des totaux.

### 2. GitHub Pages (hébergement)

1. Créer un dépôt **public** (GitHub Pages n'est gratuit que sur un dépôt
   public) et y pousser ce projet.
2. Dans **Settings → Pages**, choisir **Source : GitHub Actions**.
3. C'est tout. Chaque poussée sur `main` reconstruit et publie le site
   automatiquement, en passant d'abord les tests.

Si GitHub Actions devient indisponible (compte bloqué pour facturation, quota
épuisé), `npm run deploy` construit en local et publie sur la branche
`gh-pages` ; il faut alors basculer la source dans **Settings → Pages**.

Le site est ensuite servi sur `https://<compte>.github.io/<dépôt>/`.

> Il n'y a aucun secret à configurer : les identifiants Supabase sont dans
> [`.env.production`](.env.production), versionné. La clé *publishable* part
> de toute façon dans le JavaScript envoyé à chaque visiteur ; la ranger dans
> un secret d'Actions n'en donnerait que l'illusion. Elle identifie le projet
> sans autoriser quoi que ce soit : ce sont les politiques RLS du fichier SQL
> qui garantissent que chacun ne lit que ses données. En revanche, une clé
> `sb_secret_...` ou `service_role` ne doit jamais figurer dans le dépôt.

### 3. Installer sur le téléphone

- **iPhone** : ouvrir le site dans Safari → Partager → « Sur l'écran
  d'accueil ».
- **Android** : Chrome propose « Installer l'application ».

## Développer en local

```bash
npm install
npm run dev          # http://localhost:5173
npm test             # tests du moteur de répétition et de la correction
npm run build        # build de production dans dist/
```

Sans fichier `.env.local`, l'application tourne entièrement en local et la
progression est enregistrée dans le navigateur — c'est le mode par défaut,
et il n'exige aucune configuration. Pour tester la
synchronisation, copier `.env.example` en `.env.local` et y mettre les deux
valeurs Supabase.

## Ajouter du contenu

Une unité est un fichier JSON dans [`src/content/`](src/content/). Il suffit
de le déposer et de l'importer dans [`src/content/index.ts`](src/content/index.ts).
Le format est décrit par les types de [`src/types.ts`](src/types.ts) :

- `lexemes` : les mots, avec leur sens, une note d'usage et des exemples.
- `exercises` : `cloze` (phrase à trou), `recall` (production),
  `choice` (choix multiple), `listen` (dictée).

Pour les exercices à trou, `accepted` liste toutes les réponses justes et
`nearMisses` les erreurs plausibles **avec leur explication** — c'est cette
explication qui fait apprendre, davantage que la correction elle-même.

## Organisation du code

| Fichier | Rôle |
| --- | --- |
| `src/engine/fsrs.ts` | Quand revoir chaque mot |
| `src/engine/scheduler.ts` | Quoi réviser, sous quelle forme |
| `src/engine/grade.ts` | Correction des réponses libres |
| `src/store/progress.ts` | Progression locale |
| `src/store/sync.ts` | Comptes et fusion entre appareils |
| `supabase/schema.sql` | Tables et droits, dans le schéma `lang` |
| `src/content/` | Les leçons |
| `src/ui/` | Les écrans |

## Ajouter des leçons de vietnamien

Tout le parcours tient dans [`src/content/vi/path.ts`](src/content/vi/path.ts) :
chaque leçon est une liste de mots et une liste de phrases. Les exercices sont
fabriqués à la volée à partir de ces deux listes (`src/engine/lesson.ts`), il
n'y a donc rien d'autre à écrire.

Une seule règle, vérifiée par `npm test` : une phrase n'emploie que des mots
enseignés dans sa leçon ou dans une leçon antérieure (les noms propres vont
dans `PROPER_NOUNS`). C'est ce qui permet de la proposer en tuiles.

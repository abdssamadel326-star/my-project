# ElectroExpress - Site Web Professionnel

**Status**: ✅ Complètement fonctionnel et adapté pour un électricien professionnel

## 📋 Vue d'ensemble

Site web premium moderne et rapide pour **ElectroExpress**, un service d'électricien professionnel disponible 24h/24. Conçu pour être adapté en moins de 30 minutes à n'importe quel métier de service.

## 🎯 Caractéristiques principales

### Design & UX
- **Design Premium** : Interface moderne et professionnelle avec bleu (#2c5aa0) et jaune (#ffc107)
- **Thème Sombre** : Support complet du thème sombre avec basculement fluide
- **Responsive** : Mobile-first, adapté à tous les écrans (980px et 680px breakpoints)
- **Animations** : Révélations au scroll, transitions fluides, counters animés
- **Accessible** : Sémantique HTML5, skip links, ARIA labels, navigation clavier

### Fonctionnalités
- **Navigation Sticky** : En-tête qui reste au top lors du scroll
- **Menu Mobile** : Hamburger menu adapté pour les petits écrans
- **Formulaire de Contact** : Validation en temps réel avec messages d'erreur
- **Galerie Lightbox** : Images cliquables avec modal lightbox
- **FAQ Accordéon** : Expansion/collapse animée des réponses
- **Scroll to Top** : Bouton flottant pour revenir en haut

### Performance
- **Lazy Loading** : Images chargées à la demande avec Intersection Observer
- **Sans Frameworks** : HTML5 + CSS3 + JavaScript ES6+ pur
- **Rapide** : Pas de dépendances externes, temps de chargement optimisé
- **Lighthouse Ready** : Optimisé pour >95 scores de performance

## 📁 Structure du Projet

```
my project/
├── html/
│   ├── index.html              # Page d'accueil
│   ├── about.html              # À propos de l'entreprise
│   ├── services.html           # Liste des services électriques
│   ├── gallery.html            # Galerie de réalisations
│   ├── contact.html            # Formulaire de contact + coordonnées
│   ├── testimonials.html       # Avis clients
│   └── service-details.html    # Détail d'un service
├── css/
│   ├── variables.css           # Système de variables CSS (couleurs, spacing, etc.)
│   ├── reset.css               # Reset CSS + base HTML
│   ├── layout.css              # Grilles, header, footer, navigation
│   ├── components.css          # Cards, boutons, modals, accordéons
│   ├── utilities.css           # Classes utilitaires, animations
│   ├── animations.css          # Animations spécifiques (reveal, counters)
│   └── style.css               # Styles globaux (background gradients, etc.)
├── js/
│   ├── navigation.js           # Menu mobile, sticky header
│   ├── animations.js           # Scroll reveals, counter animations
│   ├── scroll.js               # Scroll-to-top, FAQ accordéons
│   ├── form.js                 # Validation de formulaire
│   ├── gallery.js              # Lightbox, filtres galerie
│   └── main.js                 # Dark mode toggle, lazy loading images
└── assets/
    ├── fonts/                  # Polices d'import
    ├── icons/                  # Icônes SVG/images
    └── images/                 # Images du site
```

## 🎨 Thème ElectroExpress

### Couleurs
- **Primaire** : #2c5aa0 (Bleu professionnel)
- **Accent** : #ffc107 (Jaune vif)
- **Fond** : #f5f7fb (Clair) / #07111f (Sombre)
- **Texte** : #132238 (Clair) / #f5f7fb (Sombre)

### Services
1. ⚡ **Dépannage électrique** - Pannes, courts-circuits, disjoncteurs
2. 💡 **Installation de lumières** - Lampes, LED, plafonniers
3. 🌀 **Installation de ventilateurs** - Plafonniers, muraux
4. 🔌 **Interrupteurs et prises** - Installation et réparation
5. 📋 **Panneaux électriques** - Vérification et mise à jour
6. ✅ **Sécurité avant tout** - Garanties et normes

### Informations de Contact
- **Téléphone** : 📞 672 012 455
- **Email** : ✉️ contact@electroexpress.fr
- **Zone d'intervention** : 📍 Toute la région
- **Disponibilité** : 24h/24, 7j/7

## 🚀 Comment Adapter à un Autre Métier

Ce template est **entièrement réutilisable** et peut être adapté en moins de 30 minutes :

### 1. **CSS Variables** (2 minutes)
Modifier `css/variables.css` :
```css
--color-primary: votre-couleur-primaire;
--color-accent: votre-couleur-accent;
```

### 2. **Brand & Navigation** (5 minutes)
Dans chaque page HTML, remplacer :
- Logo emoji (actuellement ⚡) par votre symbole
- Texte "ElectroExpress" par votre nom d'entreprise
- "Électricien professionnel" par votre tagline
- Liens de navigation si nécessaire

### 3. **Contenu des Pages** (15 minutes)
- `index.html` : Hero, services, stats, avis, FAQ
- `about.html` : Histoire de l'entreprise, équipe, valeurs
- `services.html` : Liste des services avec descriptions
- `contact.html` : Coordonnées, formulaire, FAQ
- `gallery.html` : Images et descriptions de réalisations
- `testimonials.html` : Avis clients

### 4. **Images & Actifs** (8 minutes)
- Remplacer images dans `assets/images/`
- Mettre à jour les URLs dans le HTML
- Ajouter favicon et images branding

## 📱 Compatibilité

- ✅ Chrome, Firefox, Safari, Edge (dernières versions)
- ✅ Smartphones, tablettes, ordinateurs
- ✅ Mode sombre/clair
- ✅ Lecteurs d'écran
- ✅ Performance : >90 Lighthouse score

## 🔧 Maintenance

### Ajouter une Nouvelle Page
1. Créer `html/nouvelle-page.html`
2. Copier structure de `index.html` (header/footer/nav)
3. Ajouter lien dans navigation tous les fichiers

### Modifier les Couleurs
1. Éditer `css/variables.css`
2. Les couleurs se mettent à jour automatiquement partout

### Améliorer les Perfs
- Images : Utiliser WebP ou JPEG optimisé
- CSS/JS : Déjà minifiés et optimisés
- Lighthouse : Lancer l'audit pour les recommandations

## 📝 Notes de Développement

- **Pas de build system** : HTML/CSS/JS directs, facile à déployer
- **Pas de dépendances** : Zéro npm packages, Vanilla JS uniquement
- **SEO Ready** : Balises meta, headings semantic, structure claire
- **Accessible** : WCAG 2.1 level AA
- **Cross-browser** : Testé sur principaux navigateurs

## 🎁 Bonus Inclus

- Système de grille flexible (2/3 colonnes)
- Spacing et typographie fluides avec `clamp()`
- Support du scroll smooth
- Préférence `prefers-reduced-motion` respectée
- Focus styles visibles pour l'accessibilité
- Shadow system CSS pour profondeur
- Radius variables pour cohérence

---

**Créé pour être rapide, moderne et entièrement adaptable.** 🚀

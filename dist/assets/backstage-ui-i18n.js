/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING GUIDE (100-LEVEL COURSE EDITION)
 * ============================================================================
 * File: /assets/backstage-ui-i18n.js
 * Property: RaggieSoft Backstage (https://backstage.raggiesoft.com)
 *
 * WHAT THIS FILE DOES (PLAIN-ENGLISH OVERVIEW):
 *   Translates all RaggieSoft Backstage application UI chrome — navigation
 *   links, collection dropdowns, search controls, tab bars, Reading Appearance
 *   Studio drawer, Quick View & Favorites dialogs, Story Arc badges/buttons,
 *   and footer links/disclaimers — across all 9 RaggieSoft consumer languages:
 *     1. `en-us`       — English (US)
 *     2. `x-valdauran` — Valdauràn (`translate="no"` + `notranslate` active)
 *     3. `fr-ca`       — Français (Canada)
 *     4. `en-gb`       — English (UK)
 *     5. `en-ca`       — English (Canada)
 *     6. `de`          — Deutsch
 *     7. `fr`          — Français
 *     8. `cs`          — Čeština
 *     9. `la`          — Latina (Romana)
 *
 *   CRITICAL EDITORIAL BOUNDARY (WHY AUTHORED DOSSIER PROSE STAYS UNTOUCHED):
 *     Just like `books-ui-i18n.js` and `music`'s `i18n.svelte.js`, this module
 *     NEVER modifies authored behind-the-scenes story dossiers or in-universe
 *     correspondence inside `.bs-article-prose` or `#bs-preview-body`. Every
 *     text node and attribute stores its original `en-us` baseline (`__rsBsOrig`)
 *     on first visit so switching between any of the 9 languages is 100%
 *     reversible with zero page reload!
 * ============================================================================
 */
(function () {
  'use strict';

  var SUPPORTED = {
    'en-us': 'en-US',
    'x-valdauran': 'x-valdauran',
    'fr-ca': 'fr-CA',
    'en-gb': 'en-GB',
    'en-ca': 'en-CA',
    'de': 'de',
    'fr': 'fr',
    'cs': 'cs',
    'la': 'la'
  };

  function normalizeLocale(raw) {
    if (!raw || typeof raw !== 'string') return 'en-us';
    var cleaned = raw.trim().toLowerCase().replace(/_/g, '-');
    if (SUPPORTED[cleaned]) return cleaned;
    if (cleaned === 'valdauran') return 'x-valdauran';
    if (cleaned === 'en') return 'en-us';
    return 'en-us';
  }

  function detectActiveLocale() {
    try {
      if (window.RaggieSoftI18n && typeof window.RaggieSoftI18n.getLocale === 'function') {
        return normalizeLocale(window.RaggieSoftI18n.getLocale());
      }
    } catch (e) {}
    try {
      var m = (document.cookie || '').match(/(?:^|;\s*)rs_valdaura_locale=([^;]+)/);
      if (m && m[1]) return normalizeLocale(decodeURIComponent(m[1]));
    } catch (e2) {}
    try {
      var ls = localStorage.getItem('rs_valdaura_locale');
      if (ls) return normalizeLocale(ls);
    } catch (e3) {}
    return 'en-us';
  }

  function syncDocumentLangMeta(locale) {
    var root = document.documentElement;
    if (!root) return;
    var bcp = SUPPORTED[locale] || 'en-US';
    root.setAttribute('lang', bcp);
    root.setAttribute('data-site-locale', locale);
    var existingMeta = document.querySelector('meta[name="google"][data-rs-valdauran-notranslate]');
    if (locale === 'x-valdauran') {
      root.setAttribute('translate', 'no');
      root.classList.add('notranslate');
      if (!existingMeta && document.head) {
        var meta = document.createElement('meta');
        meta.setAttribute('name', 'google');
        meta.setAttribute('content', 'notranslate');
        meta.setAttribute('data-rs-valdauran-notranslate', '1');
        document.head.appendChild(meta);
      }
    } else {
      if (root.getAttribute('translate') === 'no') root.removeAttribute('translate');
      root.classList.remove('notranslate');
      if (existingMeta && existingMeta.parentNode) {
        existingMeta.parentNode.removeChild(existingMeta);
      }
    }
  }

  // Exact static UI phrase table across the 8 non-US locales (`en-us` restores `__rsBsOrig` verbatim).
  var PHRASES = {
    'x-valdauran': {
      'Skip to Backstage main content': 'Saltar al contengut principau de Backstage',
      'Hub': ' Portau',
      'Browse': 'Explorar',
      'More': 'Mai',
      'Install App': 'Installar l’Aplicacion',
      'Appearance': 'Aparéncia',
      'Install RaggieSoft Backstage to your home screen or desktop': 'Installar RaggieSoft Backstage su vòstre ecran d’acuèlh o burèu',
      'Customize lighting, visual style, and color palette': 'Personalizar la luminositat, l’estil visuau e la paleta de colors',
      'Open RaggieSoft menu': 'Dobrir lo menut RaggieSoft',
      'Close RaggieSoft menu': 'Tampar lo menut RaggieSoft',
      'Backstage collections': 'Colleccions Backstage',
      'Backstage Archive Path': 'Camin d’Archiva Backstage',
      'Story Arcs & Reading Playlists': 'Arcs Narratius & Listas de Lectura',
      'Director’s Cut Reading Playlists': 'Listas de Lectura Edicion del Realizator',
      'Follow a Story Arc Across Books & Backstage': 'Seguir un Arc Narratiu tras los Libres e Backstage',
      'Open Story Arcs in Book Reader ↗': 'Dobrir los Arcs Narratius dins lo Lector de Libres ↗',
      'Select any Story Arc to inspect its full stop-by-stop timeline or start reading immediately.': 'Causissètz quin Arc Narratiu que siá per veire sa cronologia completa o començar a legir immediatament.',
      'Start in Reader ↗': 'Començar dins lo Lector ↗',
      'Start Story Arc in Book Reader ↗': 'Començar l’Arc Narratiu dins lo Lector de Libres ↗',
      'Behind-the-Scenes Bonus Scene': 'Scèna Bonus entre Colissas',
      'Book Chapter': 'Capítol de Libre',
      'Read Bonus Scene': 'Legir la Scèna Bonus',
      'Read in Story Arc ↗': 'Legir dins l’Arc Narratiu ↗',
      'Open Dossier': 'Dobrir lo Dossièr',
      'Quick View': ' Vista Rapida',
      'On This Page': 'Su Cista Pagina',
      'Story Companion': 'Companhon d’Istòria',
      'Save to Favorites': 'Gardar als Favorits',
      'Saved in Favorites': 'Gardat als Favorits',
      'Favorites & Offline Backup': 'Favorits & Còpia Fòra Linha',
      'Full Story Arc Playlist': 'Lista Completa de l’Arc Narratiu',
      'Next Chapter in Arc ↗': 'Capítol Seguent dins l’Arc ↗',
      'Scan to continue reading on your phone or tablet.': 'Escanejat per contunhar la lectura su vòstre telefonet o tauleta.',
      'Scan with your camera to continue reading this dossier on your phone or tablet.': 'Escanejat amb vòstra camèra per contunhar de legir cist dossièr su vòstre telefonet o tauleta.',
      'Copy Link:': 'Copiar lo Ligam :',
      'Copy direct link to this dossier': 'Copiar lo ligam dirècte vèrs cist dossièr',
      'Copy link to this dossier': 'Copiar lo ligam vèrs cist dossièr',
      'Link copied!': 'Ligam copiat !',
      'Copied!': 'Copiat !',
      'Read on Phone': 'Legir sul Telefonet',
      'Story Date & Time': 'Data & Ora del Recit',
      'Setting': 'Lòc',
      'Archival Source': 'Fònt d’Archiva',
      'Addressed To': 'Adreçat A',
      'More in This Behind-the-Scenes Collection': 'Mai dins Cista Colleccion entre Colissas',
      'RaggieSoft Backstage: Behind the Scenes & In-Universe Bonus Features': 'RaggieSoft Backstage : Entre Colissas & Contenguts Bonus dins l’Univèrs',
      'Search All Dossiers, Campus Guides & Correspondence': 'Cercar Tots los Dossièrs, Guidas de Campus & Correspondéncias',
      'Popular topics:': 'Tèmas populars :',
      'Switch to Companion RaggieSoft Experiences': 'Passar a las Experiéncias Companhas RaggieSoft',
      'Jump straight from these behind-the-scenes dossiers into the full novels or their companion Engine Room Records albums.': 'Passatz dirèctament de cists dossièrs entre colissas als romans complets o a lors albums Engine Room Records.',
      'Open Book Reader': 'Dobrir lo Lector de Libres',
      'Rachel Novel': 'Roman Rachel',
      'Full Library': 'Bibliotèca Completa',
      'Open The Listening Room': 'Dobrir la Sala d’Escota',
      'Radio': 'Ràdio',
      'Story Playlists': 'Listas Narrativas',
      'Scenes & Worlds Across RaggieSoft Backstage': 'Scènas & Monds tras RaggieSoft Backstage',
      'Archive at a Glance': 'L’Archiva d’un Còp d’Uèlh',
      'Total Bonus Records': 'Totau dels Dossièrs Bonus',
      'Live': 'En Linha',
      'Worldbuilding & Music': 'Univèrs & Musica',
      'Explore Backstage Collections': 'Explorar las Colleccions Backstage',
      'Switch between story collections, the sortable Archival Ledger, or the interactive Folder Explorer.': 'Cambiatz entre las colleccions narrativas, lo Registre d’Archiva o l’Explorador de Dorsièrs.',
      'Archival Ledger': 'Registre d’Archiva',
      'Folder Tree': 'Arbre dels Dorsièrs',
      'All Records': 'Tots los Dossièrs',
      'Reading Appearance Studio': 'Estudi d’Aparéncia de Lectura',
      'Tailor lighting, visual style, and editorial color tones for comfortable reading day or night. Your choices stay saved on this device.': 'Ajustatz la luminositat, l’estil visuau e las colors per una lectura confortabla de jorn coma de nuèch. Vòstras causidas demòran gardadas su cist aparelh.',
      'Lighting': 'Luminositat',
      'Match Device': 'Seguir l’Aparelh',
      '(Auto)': '(Auto)',
      'Light': 'Clar',
      'Dark': 'Escur',
      'Visual Style': 'Estil Visuau',
      'Default — Crisp Archival': 'Predefinit — Archiva Neta',
      'Awesome — Expressive Playbill': ' Expressiu — Programa d’Estrena',
      'Glossy — Screening Room': 'Lustrat — Sala de Projeccion',
      'Mellow — Warm Reading Lamp': 'Doç — Lampa Cauda de Lectura',
      'Premium — Editorial Press': 'Editorial — Premsa Classica',
      'Color Palette': 'Paleta de Colors',
      'Default — Slate & Crimson': 'Predefinit — Lausa & Carmesin',
      'Elegant — Ivory & Charcoal': 'Elegant — Evòri & Carbon',
      'Natural — Botanical Stone': 'Naturau — Pèira Botanica',
      'Vogue — Theatrical Noir': 'Teatrau — Negre d’Estrena',
      'All RaggieSoft Settings…': 'Totas las Preferéncias RaggieSoft…',
      'Reset to Defaults': 'Restablir per Defaut',
      'Done': 'Acabat',
      'Close': 'Tampar',
      'Got It': 'Comprés',
      'Install RaggieSoft Backstage': 'Installar RaggieSoft Backstage',
      'Backstage Quick View': 'Vista Rapida Backstage',
      'Open Full Dossier Page': 'Dobrir la Pagina Completa del Dossièr',
      'Saved Favorites, Offline Archive & Backup': 'Favorits Gardats, Archiva Fòra Linha & Còpia',
      'Saved Favorite Dossiers': 'Dossièrs Favorits Gardats',
      'Offline Reading & Portable Backup': 'Lectura Fòra Linha & Còpia Portabla',
      'Save Archive Offline': 'Gardar l’Archiva Fòra Linha',
      'Export Backup': 'Exportar la Còpia',
      'Restore Backup...': 'Restaurar una Còpia...',
      'Open RaggieSoft Book Reader ↗': 'Dobrir lo Lector de Libres RaggieSoft ↗',
      'Open Story Crossroads ↗': 'Dobrir Story Crossroads ↗',
      'Open Cedar Run ↗': 'Dobrir Cedar Run ↗',
      'Open The Listening Room ↗': 'Dobrir la Sala d’Escota ↗',
      'Open The Uncharted Waystation ↗': 'Dobrir The Uncharted Waystation ↗',
      'RaggieSoft Book Reader': 'Lector de Libres RaggieSoft',
      'The Listening Room': 'La Sala d’Escota',
      'The Waystation': 'La Halta (Waystation)',
      'RaggieSoft Hub': 'Portau RaggieSoft',
      'Privacy Policy': 'Politica de Confidencialitat',
      'Terms of Service': 'Condicions d’Utilizacion',
      'AI & Creative Process | RaggieSoft Governance': 'IA & Procès Creatiu | Governança RaggieSoft',
      'Page Not Found': 'Pagina Pas Trobada',
      'We Could Not Find That Backstage Record': 'Avèm Pas Pogut Trobar Cist Dossièr Backstage'
    },
    'fr-ca': {
      'Skip to Backstage main content': 'Passer au contenu principal de Backstage',
      'Hub': 'Portail',
      'Browse': 'Parcourir',
      'More': 'Plus',
      'Install App': 'Installer l’appli',
      'Appearance': 'Apparence',
      'Install RaggieSoft Backstage to your home screen or desktop': 'Installer RaggieSoft Backstage sur votre écran d’accueil ou votre bureau',
      'Customize lighting, visual style, and color palette': 'Personnaliser l’éclairage, le style visuel et la palette de couleurs',
      'Open RaggieSoft menu': 'Ouvrir le menu RaggieSoft',
      'Close RaggieSoft menu': 'Fermer le menu RaggieSoft',
      'Backstage collections': 'Collections Backstage',
      'Backstage Archive Path': 'Chemin de l’archive Backstage',
      'Story Arcs & Reading Playlists': 'Arcs narratifs et listes de lecture',
      'Director’s Cut Reading Playlists': 'Listes de lecture version intégrale',
      'Follow a Story Arc Across Books & Backstage': 'Suivre un arc narratif à travers les livres et Backstage',
      'Open Story Arcs in Book Reader ↗': 'Ouvrir les arcs narratifs dans le Lecteur de livres ↗',
      'Select any Story Arc to inspect its full stop-by-stop timeline or start reading immediately.': 'Choisissez un arc narratif pour explorer sa chronologie complète ou commencer votre lecture dès maintenant.',
      'Start in Reader ↗': 'Commencer dans le lecteur ↗',
      'Start Story Arc in Book Reader ↗': 'Commencer l’arc narratif dans le Lecteur de livres ↗',
      'Behind-the-Scenes Bonus Scene': 'Scène bonus en coulisses',
      'Book Chapter': 'Chapitre de livre',
      'Read Bonus Scene': 'Lire la scène bonus',
      'Read in Story Arc ↗': 'Lire dans l’arc narratif ↗',
      'Open Dossier': 'Ouvrir le dossier',
      'Quick View': 'Aperçu rapide',
      'On This Page': 'Sur cette page',
      'Story Companion': 'Compagnon de lecture',
      'Save to Favorites': 'Ajouter aux favoris',
      'Saved in Favorites': 'Enregistré dans les favoris',
      'Favorites & Offline Backup': 'Favoris et sauvegarde hors ligne',
      'Full Story Arc Playlist': 'Liste complète de l’arc narratif',
      'Next Chapter in Arc ↗': 'Chapitre suivant de l’arc ↗',
      'Scan to continue reading on your phone or tablet.': 'Balayez pour poursuivre la lecture sur votre téléphone ou votre tablette.',
      'Scan with your camera to continue reading this dossier on your phone or tablet.': 'Balayez avec votre appareil photo pour poursuivre ce dossier sur votre téléphone ou votre tablette.',
      'Copy Link:': 'Copier le lien :',
      'Copy direct link to this dossier': 'Copier le lien direct vers ce dossier',
      'Copy link to this dossier': 'Copier le lien vers ce dossier',
      'Link copied!': 'Lien copié !',
      'Copied!': 'Copié !',
      'Read on Phone': 'Lire sur téléphone',
      'Story Date & Time': 'Date et heure du récit',
      'Setting': 'Lieu',
      'Archival Source': 'Source d’archive',
      'Addressed To': 'Adressé à',
      'More in This Behind-the-Scenes Collection': 'Plus dans cette collection en coulisses',
      'RaggieSoft Backstage: Behind the Scenes & In-Universe Bonus Features': 'RaggieSoft Backstage : En coulisses et suppléments dans l’univers',
      'Search All Dossiers, Campus Guides & Correspondence': 'Rechercher parmi tous les dossiers, guides de campus et correspondances',
      'Popular topics:': 'Sujets populaires :',
      'Switch to Companion RaggieSoft Experiences': 'Passer aux expériences compagnes RaggieSoft',
      'Jump straight from these behind-the-scenes dossiers into the full novels or their companion Engine Room Records albums.': 'Passez directement de ces dossiers en coulisses aux romans complets ou à leurs albums compagnons Engine Room Records.',
      'Open Book Reader': 'Ouvrir le Lecteur de livres',
      'Rachel Novel': 'Roman Rachel',
      'Full Library': 'Bibliothèque complète',
      'Open The Listening Room': 'Ouvrir La Salle d’écoute',
      'Radio': 'Radio',
      'Story Playlists': 'Listes narratives',
      'Scenes & Worlds Across RaggieSoft Backstage': 'Scènes et univers à travers RaggieSoft Backstage',
      'Archive at a Glance': 'L’archive en un coup d’œil',
      'Total Bonus Records': 'Total des dossiers bonus',
      'Live': 'En direct',
      'Worldbuilding & Music': 'Univers et musique',
      'Explore Backstage Collections': 'Explorer les collections Backstage',
      'Switch between story collections, the sortable Archival Ledger, or the interactive Folder Explorer.': 'Basculez entre les collections narratives, le registre d’archive triable ou l’explorateur de dossiers.',
      'Archival Ledger': 'Registre d’archive',
      'Folder Tree': 'Arborescence',
      'All Records': 'Tous les dossiers',
      'Reading Appearance Studio': 'Studio d’apparence de lecture',
      'Tailor lighting, visual style, and editorial color tones for comfortable reading day or night. Your choices stay saved on this device.': 'Ajustez l’éclairage, le style visuel et les teintes éditoriales pour une lecture confortable de jour comme de nuit. Vos choix restent enregistrés sur cet appareil.',
      'Lighting': 'Éclairage',
      'Match Device': 'Selon l’appareil',
      '(Auto)': '(Auto)',
      'Light': 'Clair',
      'Dark': 'Sombre',
      'Visual Style': 'Style visuel',
      'Default — Crisp Archival': 'Par défaut — Archive nette',
      'Awesome — Expressive Playbill': 'Expressif — Programme de soirée',
      'Glossy — Screening Room': 'Lustré — Salle de projection',
      'Mellow — Warm Reading Lamp': 'Doux — Lampe de lecture chaude',
      'Premium — Editorial Press': 'Éditorial — Presse classique',
      'Color Palette': 'Palette de couleurs',
      'Default — Slate & Crimson': 'Par défaut — Ardoise et cramoisi',
      'Elegant — Ivory & Charcoal': 'Élégant — Ivoire et fusain',
      'Natural — Botanical Stone': 'Naturel — Pierre botanique',
      'Vogue — Theatrical Noir': 'Théâtral — Noir de scène',
      'All RaggieSoft Settings…': 'Tous les paramètres RaggieSoft…',
      'Reset to Defaults': 'Réinitialiser',
      'Done': 'Terminé',
      'Close': 'Fermer',
      'Got It': 'Compris',
      'Install RaggieSoft Backstage': 'Installer RaggieSoft Backstage',
      'Backstage Quick View': 'Aperçu rapide Backstage',
      'Open Full Dossier Page': 'Ouvrir la page complète du dossier',
      'Saved Favorites, Offline Archive & Backup': 'Favoris enregistrés, archive hors ligne et sauvegarde',
      'Saved Favorite Dossiers': 'Dossiers favoris enregistrés',
      'Offline Reading & Portable Backup': 'Lecture hors ligne et sauvegarde portable',
      'Save Archive Offline': 'Enregistrer l’archive hors ligne',
      'Export Backup': 'Exporter la sauvegarde',
      'Restore Backup...': 'Restaurer une sauvegarde...',
      'Open RaggieSoft Book Reader ↗': 'Ouvrir le Lecteur de livres RaggieSoft ↗',
      'Open Story Crossroads ↗': 'Ouvrir Story Crossroads ↗',
      'Open Cedar Run ↗': 'Ouvrir Cedar Run ↗',
      'Open The Listening Room ↗': 'Ouvrir La Salle d’écoute ↗',
      'Open The Uncharted Waystation ↗': 'Ouvrir The Uncharted Waystation ↗',
      'RaggieSoft Book Reader': 'Lecteur de livres RaggieSoft',
      'The Listening Room': 'La Salle d’écoute',
      'The Waystation': 'Le Relais (Waystation)',
      'RaggieSoft Hub': 'Portail RaggieSoft',
      'Privacy Policy': 'Politique de confidentialité',
      'Terms of Service': 'Conditions d’utilisation',
      'AI & Creative Process | RaggieSoft Governance': 'IA et démarche créative | Gouvernance RaggieSoft',
      'Page Not Found': 'Page introuvable',
      'We Could Not Find That Backstage Record': 'Ce dossier Backstage est introuvable'
    },
    'en-gb': {
      'Customize lighting, visual style, and color palette': 'Customise lighting, visual style, and colour palette',
      'Tailor lighting, visual style, and editorial color tones for comfortable reading day or night. Your choices stay saved on this device.': 'Tailor lighting, visual style, and editorial colour tones for comfortable reading day or night. Your choices stay saved on this device.',
      'Color Palette': 'Colour Palette',
      'Save to Favorites': 'Save to Favourites',
      'Saved in Favorites': 'Saved in Favourites',
      'Favorites & Offline Backup': 'Favourites & Offline Backup',
      'Saved Favorites, Offline Archive & Backup': 'Saved Favourites, Offline Archive & Backup',
      'Saved Favorite Dossiers': 'Saved Favourite Dossiers'
    },
    'en-ca': {
      'Customize lighting, visual style, and color palette': 'Customize lighting, visual style, and colour palette',
      'Tailor lighting, visual style, and editorial color tones for comfortable reading day or night. Your choices stay saved on this device.': 'Tailor lighting, visual style, and editorial colour tones for comfortable reading day or night. Your choices stay saved on this device.',
      'Color Palette': 'Colour Palette',
      'Save to Favorites': 'Save to Favourites',
      'Saved in Favorites': 'Saved in Favourites',
      'Favorites & Offline Backup': 'Favourites & Offline Backup',
      'Saved Favorites, Offline Archive & Backup': 'Saved Favourites, Offline Archive & Backup',
      'Saved Favorite Dossiers': 'Saved Favourite Dossiers'
    },
    'de': {
      'Skip to Backstage main content': 'Zum Hauptinhalt von Backstage springen',
      'Hub': 'Übersicht',
      'Browse': 'Stöbern',
      'More': 'Mehr',
      'Install App': 'App installieren',
      'Appearance': 'Darstellung',
      'Install RaggieSoft Backstage to your home screen or desktop': 'RaggieSoft Backstage auf dem Startbildschirm oder Schreibtisch installieren',
      'Customize lighting, visual style, and color palette': 'Helligkeit, visuellen Stil und Farbpalette anpassen',
      'Open RaggieSoft menu': 'RaggieSoft-Menü öffnen',
      'Close RaggieSoft menu': 'RaggieSoft-Menü schließen',
      'Backstage collections': 'Backstage-Sammlungen',
      'Backstage Archive Path': 'Backstage-Archivpfad',
      'Story Arcs & Reading Playlists': 'Handlungsbögen & Leselisten',
      'Director’s Cut Reading Playlists': 'Director’s-Cut-Leselisten',
      'Follow a Story Arc Across Books & Backstage': 'Einem Handlungsbogen über Bücher und Backstage folgen',
      'Open Story Arcs in Book Reader ↗': 'Handlungsbögen im Buchleser öffnen ↗',
      'Select any Story Arc to inspect its full stop-by-stop timeline or start reading immediately.': 'Wählen Sie einen Handlungsbogen, um die vollständige Chronologie anzusehen oder sofort weiterzulesen.',
      'Start in Reader ↗': 'Im Buchleser starten ↗',
      'Start Story Arc in Book Reader ↗': 'Handlungsbogen im Buchleser starten ↗',
      'Behind-the-Scenes Bonus Scene': 'Hinter-den-Kulissen-Bonusszene',
      'Book Chapter': 'Buchkapitel',
      'Read Bonus Scene': 'Bonusszene lesen',
      'Read in Story Arc ↗': 'Im Handlungsbogen lesen ↗',
      'Open Dossier': 'Dossier öffnen',
      'Quick View': 'Schnellansicht',
      'On This Page': 'Auf dieser Seite',
      'Story Companion': 'Geschichten-Begleiter',
      'Save to Favorites': 'Zu Favoriten speichern',
      'Saved in Favorites': 'In Favoriten gespeichert',
      'Favorites & Offline Backup': 'Favoriten & Offline-Sicherung',
      'Full Story Arc Playlist': 'Vollständige Handlungsbogen-Liste',
      'Next Chapter in Arc ↗': 'Nächstes Kapitel im Bogen ↗',
      'Scan to continue reading on your phone or tablet.': 'Scannen, um auf Smartphone oder Tablet weiterzulesen.',
      'Scan with your camera to continue reading this dossier on your phone or tablet.': 'Mit der Kamera scannen, um dieses Dossier auf Smartphone oder Tablet weiterzulesen.',
      'Copy Link:': 'Link kopieren:',
      'Copy direct link to this dossier': 'Direktlink zu diesem Dossier kopieren',
      'Copy link to this dossier': 'Link zu diesem Dossier kopieren',
      'Link copied!': 'Link kopiert!',
      'Copied!': 'Kopiert!',
      'Read on Phone': 'Auf dem Smartphone lesen',
      'Story Date & Time': 'Datum & Uhrzeit der Handlung',
      'Setting': 'Schauplatz',
      'Archival Source': 'Archivquelle',
      'Addressed To': 'Adressiert an',
      'More in This Behind-the-Scenes Collection': 'Mehr in dieser Hinter-den-Kulissen-Sammlung',
      'RaggieSoft Backstage: Behind the Scenes & In-Universe Bonus Features': 'RaggieSoft Backstage: Hinter den Kulissen & Bonusinhalte aus den Geschichtenwelten',
      'Search All Dossiers, Campus Guides & Correspondence': 'Alle Dossiers, Campus-Führer & Korrespondenzen durchsuchen',
      'Popular topics:': 'Beliebte Themen:',
      'Switch to Companion RaggieSoft Experiences': 'Zu begleitenden RaggieSoft-Anwendungen wechseln',
      'Jump straight from these behind-the-scenes dossiers into the full novels or their companion Engine Room Records albums.': 'Wechseln Sie direkt von diesen Hintergrund-Dossiers zu den vollständigen Romanen oder den begleitenden Alben von Engine Room Records.',
      'Open Book Reader': 'Buchleser öffnen',
      'Rachel Novel': 'Roman Rachel',
      'Full Library': 'Gesamte Bibliothek',
      'Open The Listening Room': 'Hörraum öffnen',
      'Radio': 'Radio',
      'Story Playlists': 'Geschichten-Wiedergabelisten',
      'Scenes & Worlds Across RaggieSoft Backstage': 'Szenen & Welten in RaggieSoft Backstage',
      'Archive at a Glance': 'Das Archiv auf einen Blick',
      'Total Bonus Records': 'Bonus-Einträge gesamt',
      'Live': 'Aktuell',
      'Worldbuilding & Music': 'Weltenbau & Musik',
      'Explore Backstage Collections': 'Backstage-Sammlungen entdecken',
      'Switch between story collections, the sortable Archival Ledger, or the interactive Folder Explorer.': 'Wechseln Sie zwischen Geschichten-Sammlungen, dem sortierbaren Archivverzeichnis oder dem Ordnerbaum.',
      'Archival Ledger': 'Archivverzeichnis',
      'Folder Tree': 'Ordnerbaum',
      'All Records': 'Alle Einträge',
      'Reading Appearance Studio': 'Lese-Darstellungsstudio',
      'Tailor lighting, visual style, and editorial color tones for comfortable reading day or night. Your choices stay saved on this device.': 'Passen Sie Beleuchtung, visuellen Stil und Farbtöne für entspanntes Lesen bei Tag und Nacht an. Ihre Auswahl bleibt auf diesem Gerät gespeichert.',
      'Lighting': 'Beleuchtung',
      'Match Device': 'Gerät folgen',
      '(Auto)': '(Auto)',
      'Light': 'Hell',
      'Dark': 'Dunkel',
      'Visual Style': 'Visueller Stil',
      'Default — Crisp Archival': 'Standard — Klares Archiv',
      'Awesome — Expressive Playbill': 'Ausdrucksvoll — Programmheft',
      'Glossy — Screening Room': 'Glänzend — Vorführraum',
      'Mellow — Warm Reading Lamp': 'Sanft — Warme Leselampe',
      'Premium — Editorial Press': 'Klassisch — Buchdruck',
      'Color Palette': 'Farbpalette',
      'Default — Slate & Crimson': 'Standard — Schiefer & Karmin',
      'Elegant — Ivory & Charcoal': 'Elegant — Elfenbein & Anthrazit',
      'Natural — Botanical Stone': 'Natürlich — Naturstein',
      'Vogue — Theatrical Noir': 'Theatralisch — Bühnen-Noir',
      'All RaggieSoft Settings…': 'Alle RaggieSoft-Einstellungen…',
      'Reset to Defaults': 'Zurücksetzen',
      'Done': 'Fertig',
      'Close': 'Schließen',
      'Got It': 'Verstanden',
      'Install RaggieSoft Backstage': 'RaggieSoft Backstage installieren',
      'Backstage Quick View': 'Backstage-Schnellansicht',
      'Open Full Dossier Page': 'Vollständige Dossier-Seite öffnen',
      'Saved Favorites, Offline Archive & Backup': 'Gespeicherte Favoriten, Offline-Archiv & Sicherung',
      'Saved Favorite Dossiers': 'Gespeicherte Favoriten-Dossiers',
      'Offline Reading & Portable Backup': 'Offline-Lesen & tragbare Sicherung',
      'Save Archive Offline': 'Archiv offline speichern',
      'Export Backup': 'Sicherung exportieren',
      'Restore Backup...': 'Sicherung wiederherstellen...',
      'Open RaggieSoft Book Reader ↗': 'RaggieSoft Buchleser öffnen ↗',
      'Open Story Crossroads ↗': 'Story Crossroads öffnen ↗',
      'Open Cedar Run ↗': 'Cedar Run öffnen ↗',
      'Open The Listening Room ↗': 'Hörraum öffnen ↗',
      'Open The Uncharted Waystation ↗': 'The Uncharted Waystation öffnen ↗',
      'RaggieSoft Book Reader': 'RaggieSoft Buchleser',
      'The Listening Room': 'Der Hörraum',
      'The Waystation': 'Die Wegstation',
      'RaggieSoft Hub': 'RaggieSoft-Portal',
      'Privacy Policy': 'Datenschutz',
      'Terms of Service': 'Nutzungsbedingungen',
      'AI & Creative Process | RaggieSoft Governance': 'KI & Kreativprozess | RaggieSoft-Richtlinien',
      'Page Not Found': 'Seite nicht gefunden',
      'We Could Not Find That Backstage Record': 'Dieser Backstage-Eintrag wurde nicht gefunden'
    },
    'fr': {
      'Skip to Backstage main content': 'Aller au contenu principal de Backstage',
      'Hub': 'Portail',
      'Browse': 'Parcourir',
      'More': 'Plus',
      'Install App': 'Installer l’application',
      'Appearance': 'Apparence',
      'Install RaggieSoft Backstage to your home screen or desktop': 'Installer RaggieSoft Backstage sur votre écran d’accueil ou votre bureau',
      'Customize lighting, visual style, and color palette': 'Personnaliser l’éclairage, le style visuel et la palette de couleurs',
      'Open RaggieSoft menu': 'Ouvrir le menu RaggieSoft',
      'Close RaggieSoft menu': 'Fermer le menu RaggieSoft',
      'Backstage collections': 'Collections Backstage',
      'Backstage Archive Path': 'Chemin de l’archive Backstage',
      'Story Arcs & Reading Playlists': 'Arcs narratifs et listes de lecture',
      'Director’s Cut Reading Playlists': 'Listes de lecture version intégrale',
      'Follow a Story Arc Across Books & Backstage': 'Suivre un arc narratif à travers les livres et Backstage',
      'Open Story Arcs in Book Reader ↗': 'Ouvrir les arcs narratifs dans le Lecteur de livres ↗',
      'Select any Story Arc to inspect its full stop-by-stop timeline or start reading immediately.': 'Choisissez un arc narratif pour explorer sa chronologie complète ou commencer votre lecture immédiatement.',
      'Start in Reader ↗': 'Commencer dans le lecteur ↗',
      'Start Story Arc in Book Reader ↗': 'Commencer l’arc narratif dans le Lecteur de livres ↗',
      'Behind-the-Scenes Bonus Scene': 'Scène bonus en coulisses',
      'Book Chapter': 'Chapitre de livre',
      'Read Bonus Scene': 'Lire la scène bonus',
      'Read in Story Arc ↗': 'Lire dans l’arc narratif ↗',
      'Open Dossier': 'Ouvrir le dossier',
      'Quick View': 'Aperçu rapide',
      'On This Page': 'Sur cette page',
      'Story Companion': 'Compagnon de lecture',
      'Save to Favorites': 'Ajouter aux favoris',
      'Saved in Favorites': 'Enregistré dans les favoris',
      'Favorites & Offline Backup': 'Favoris et sauvegarde hors ligne',
      'Full Story Arc Playlist': 'Liste complète de l’arc narratif',
      'Next Chapter in Arc ↗': 'Chapitre suivant de l’arc ↗',
      'Scan to continue reading on your phone or tablet.': 'Scannez pour poursuivre la lecture sur votre téléphone ou votre tablette.',
      'Scan with your camera to continue reading this dossier on your phone or tablet.': 'Scannez avec votre appareil photo pour poursuivre ce dossier sur votre téléphone ou votre tablette.',
      'Copy Link:': 'Copier le lien :',
      'Copy direct link to this dossier': 'Copier le lien direct vers ce dossier',
      'Copy link to this dossier': 'Copier le lien vers ce dossier',
      'Link copied!': 'Lien copié !',
      'Copied!': 'Copié !',
      'Read on Phone': 'Lire sur téléphone',
      'Story Date & Time': 'Date et heure du récit',
      'Setting': 'Lieu',
      'Archival Source': 'Source d’archive',
      'Addressed To': 'Adressé à',
      'More in This Behind-the-Scenes Collection': 'Plus dans cette collection en coulisses',
      'RaggieSoft Backstage: Behind the Scenes & In-Universe Bonus Features': 'RaggieSoft Backstage : En coulisses et bonus dans l’univers',
      'Search All Dossiers, Campus Guides & Correspondence': 'Rechercher parmi tous les dossiers, guides de campus et correspondances',
      'Popular topics:': 'Sujets populaires :',
      'Switch to Companion RaggieSoft Experiences': 'Passer aux expériences compagnes RaggieSoft',
      'Jump straight from these behind-the-scenes dossiers into the full novels or their companion Engine Room Records albums.': 'Passez directement de ces dossiers en coulisses aux romans complets ou à leurs albums compagnons Engine Room Records.',
      'Open Book Reader': 'Ouvrir le Lecteur de livres',
      'Rachel Novel': 'Roman Rachel',
      'Full Library': 'Bibliothèque complète',
      'Open The Listening Room': 'Ouvrir La Salle d’écoute',
      'Radio': 'Radio',
      'Story Playlists': 'Listes narratives',
      'Scenes & Worlds Across RaggieSoft Backstage': 'Scènes et univers à travers RaggieSoft Backstage',
      'Archive at a Glance': 'L’archive en un coup d’œil',
      'Total Bonus Records': 'Total des dossiers bonus',
      'Live': 'En direct',
      'Worldbuilding & Music': 'Univers et musique',
      'Explore Backstage Collections': 'Explorer les collections Backstage',
      'Switch between story collections, the sortable Archival Ledger, or the interactive Folder Explorer.': 'Basculez entre les collections narratives, le registre d’archive triable ou l’explorateur de dossiers.',
      'Archival Ledger': 'Registre d’archive',
      'Folder Tree': 'Arborescence',
      'All Records': 'Tous les dossiers',
      'Reading Appearance Studio': 'Studio d’apparence de lecture',
      'Tailor lighting, visual style, and editorial color tones for comfortable reading day or night. Your choices stay saved on this device.': 'Ajustez l’éclairage, le style visuel et les teintes éditoriales pour une lecture confortable de jour comme de nuit. Vos choix restent enregistrés sur cet appareil.',
      'Lighting': 'Éclairage',
      'Match Device': 'Selon l’appareil',
      '(Auto)': '(Auto)',
      'Light': 'Clair',
      'Dark': 'Sombre',
      'Visual Style': 'Style visuel',
      'Default — Crisp Archival': 'Par défaut — Archive nette',
      'Awesome — Expressive Playbill': 'Expressif — Programme de soirée',
      'Glossy — Screening Room': 'Lustré — Salle de projection',
      'Mellow — Warm Reading Lamp': 'Doux — Lampe de lecture chaude',
      'Premium — Editorial Press': 'Éditorial — Presse classique',
      'Color Palette': 'Palette de couleurs',
      'Default — Slate & Crimson': 'Par défaut — Ardoise et cramoisi',
      'Elegant — Ivory & Charcoal': 'Élégant — Ivoire et fusain',
      'Natural — Botanical Stone': 'Naturel — Pierre botanique',
      'Vogue — Theatrical Noir': 'Théâtral — Noir de scène',
      'All RaggieSoft Settings…': 'Tous les réglages RaggieSoft…',
      'Reset to Defaults': 'Réinitialiser',
      'Done': 'Terminé',
      'Close': 'Fermer',
      'Got It': 'Compris',
      'Install RaggieSoft Backstage': 'Installer RaggieSoft Backstage',
      'Backstage Quick View': 'Aperçu rapide Backstage',
      'Open Full Dossier Page': 'Ouvrir la page complète du dossier',
      'Saved Favorites, Offline Archive & Backup': 'Favoris enregistrés, archive hors ligne et sauvegarde',
      'Saved Favorite Dossiers': 'Dossiers favoris enregistrés',
      'Offline Reading & Portable Backup': 'Lecture hors ligne et sauvegarde portable',
      'Save Archive Offline': 'Enregistrer l’archive hors ligne',
      'Export Backup': 'Exporter la sauvegarde',
      'Restore Backup...': 'Restaurer une sauvegarde...',
      'Open RaggieSoft Book Reader ↗': 'Ouvrir le Lecteur de livres RaggieSoft ↗',
      'Open Story Crossroads ↗': 'Ouvrir Story Crossroads ↗',
      'Open Cedar Run ↗': 'Ouvrir Cedar Run ↗',
      'Open The Listening Room ↗': 'Ouvrir La Salle d’écoute ↗',
      'Open The Uncharted Waystation ↗': 'Ouvrir The Uncharted Waystation ↗',
      'RaggieSoft Book Reader': 'Lecteur de livres RaggieSoft',
      'The Listening Room': 'La Salle d’écoute',
      'The Waystation': 'Le Relais (Waystation)',
      'RaggieSoft Hub': 'Portail RaggieSoft',
      'Privacy Policy': 'Politique de confidentialité',
      'Terms of Service': 'Conditions d’utilisation',
      'AI & Creative Process | RaggieSoft Governance': 'IA et démarche créative | Gouvernance RaggieSoft',
      'Page Not Found': 'Page introuvable',
      'We Could Not Find That Backstage Record': 'Ce dossier Backstage est introuvable'
    },
    'cs': {
      'Skip to Backstage main content': 'Přeskočit na hlavní obsah Backstage',
      'Hub': 'Přehled',
      'Browse': 'Procházet',
      'More': 'Více',
      'Install App': 'Nainstalovat aplikaci',
      'Appearance': 'Vzhled',
      'Install RaggieSoft Backstage to your home screen or desktop': 'Nainstalovat RaggieSoft Backstage na domovskou obrazovku nebo plochu',
      'Customize lighting, visual style, and color palette': 'Přizpůsobit osvětlení, vizuální styl a barevnou paletu',
      'Open RaggieSoft menu': 'Otevřít nabídku RaggieSoft',
      'Close RaggieSoft menu': 'Zavřít nabídku RaggieSoft',
      'Backstage collections': 'Sbírky Backstage',
      'Backstage Archive Path': 'Cesta archivu Backstage',
      'Story Arcs & Reading Playlists': 'Příběhové oblouky a čtenářské seznamy',
      'Director’s Cut Reading Playlists': 'Čtenářské seznamy v režisérském sestřihu',
      'Follow a Story Arc Across Books & Backstage': 'Sledujte příběhový oblouk napříč knihami a Backstage',
      'Open Story Arcs in Book Reader ↗': 'Otevřít příběhové oblouky ve Čtečce knih ↗',
      'Select any Story Arc to inspect its full stop-by-stop timeline or start reading immediately.': 'Vyberte libovolný příběhový oblouk pro zobrazení celé chronologie nebo ihned začněte číst.',
      'Start in Reader ↗': 'Začít ve čtečce ↗',
      'Start Story Arc in Book Reader ↗': 'Spustit příběhový oblouk ve Čtečce knih ↗',
      'Behind-the-Scenes Bonus Scene': 'Bonusová scéna ze zákulisí',
      'Book Chapter': 'Kapitola knihy',
      'Read Bonus Scene': 'Číst bonusovou scénu',
      'Read in Story Arc ↗': 'Číst v příběhovém oblouku ↗',
      'Open Dossier': 'Otevřít spis',
      'Quick View': 'Rychlý náhled',
      'On This Page': 'Na této stránce',
      'Story Companion': 'Průvodce příběhem',
      'Save to Favorites': 'Uložit do oblíbených',
      'Saved in Favorites': 'Uloženo v oblíbených',
      'Favorites & Offline Backup': 'Oblíbené a offline záloha',
      'Full Story Arc Playlist': 'Celý seznam příběhového oblouku',
      'Next Chapter in Arc ↗': 'Další kapitola v oblouku ↗',
      'Scan to continue reading on your phone or tablet.': 'Naskenujte pro pokračování ve čtení na telefonu či tabletu.',
      'Scan with your camera to continue reading this dossier on your phone or tablet.': 'Naskenujte fotoaparátem a pokračujte ve čtení tohoto spisu na telefonu či tabletu.',
      'Copy Link:': 'Kopírovat odkaz:',
      'Copy direct link to this dossier': 'Zkopírovat přímý odkaz na tento spis',
      'Copy link to this dossier': 'Zkopírovat odkaz na tento spis',
      'Link copied!': 'Odkaz zkopírován!',
      'Copied!': 'Zkopírováno!',
      'Read on Phone': 'Číst na telefonu',
      'Story Date & Time': 'Datum a čas děje',
      'Setting': 'Místo děje',
      'Archival Source': 'Archivní zdroj',
      'Addressed To': 'Adresováno',
      'More in This Behind-the-Scenes Collection': 'Další v této zákulisní sbírce',
      'RaggieSoft Backstage: Behind the Scenes & In-Universe Bonus Features': 'RaggieSoft Backstage: Zákulisí a bonusové materiály z příběhových světů',
      'Search All Dossiers, Campus Guides & Correspondence': 'Hledat ve všech spisech, průvodcích kampusem a korespondenci',
      'Popular topics:': 'Oblíbená témata:',
      'Switch to Companion RaggieSoft Experiences': 'Přejít do doprovodných aplikací RaggieSoft',
      'Jump straight from these behind-the-scenes dossiers into the full novels or their companion Engine Room Records albums.': 'Přejděte přímo z těchto zákulisních spisů do celých románů nebo doprovodných alb Engine Room Records.',
      'Open Book Reader': 'Otevřít Čtečku knih',
      'Rachel Novel': 'Román Rachel',
      'Full Library': 'Celá knihovna',
      'Open The Listening Room': 'Otevřít Poslechovou místnost',
      'Radio': 'Rádio',
      'Story Playlists': 'Příběhové seznamy',
      'Scenes & Worlds Across RaggieSoft Backstage': 'Scény a světy napříč RaggieSoft Backstage',
      'Archive at a Glance': 'Archiv v kostce',
      'Total Bonus Records': 'Bonusových záznamů celkem',
      'Live': 'Živě',
      'Worldbuilding & Music': 'Svět a hudba',
      'Explore Backstage Collections': 'Prozkoumat sbírky Backstage',
      'Switch between story collections, the sortable Archival Ledger, or the interactive Folder Explorer.': 'Přepínejte mezi příběhovými sbírkami, řaditelnou archivní knihou nebo stromem složek.',
      'Archival Ledger': 'Archivní kniha',
      'Folder Tree': 'Strom složek',
      'All Records': 'Všechny záznamy',
      'Reading Appearance Studio': 'Studio vzhledu čtení',
      'Tailor lighting, visual style, and editorial color tones for comfortable reading day or night. Your choices stay saved on this device.': 'Upravte osvětlení, vizuální styl a barevné tóny pro pohodlné čtení ve dne i v noci. Vaše volby zůstanou uloženy v tomto zařízení.',
      'Lighting': 'Osvětlení',
      'Match Device': 'Podle zařízení',
      '(Auto)': '(Auto)',
      'Light': 'Světlý',
      'Dark': 'Tmavý',
      'Visual Style': 'Vizuální styl',
      'Default — Crisp Archival': 'Výchozí — Čistý archiv',
      'Awesome — Expressive Playbill': 'Výrazný — Divadelní program',
      'Glossy — Screening Room': 'Lesklý — Promítací sál',
      'Mellow — Warm Reading Lamp': 'Jemný — Teplá lampička',
      'Premium — Editorial Press': 'Knižní — Klasický tisk',
      'Color Palette': 'Barevná paleta',
      'Default — Slate & Crimson': 'Výchozí — Břidlice a karmín',
      'Elegant — Ivory & Charcoal': 'Elegantní — Slonovina a uhel',
      'Natural — Botanical Stone': 'Přírodní — Kámen a zeleň',
      'Vogue — Theatrical Noir': 'Divadelní — Scénický noir',
      'All RaggieSoft Settings…': 'Všechna nastavení RaggieSoft…',
      'Reset to Defaults': 'Obnovit výchozí',
      'Done': 'Hotovo',
      'Close': 'Zavřít',
      'Got It': 'Rozumím',
      'Install RaggieSoft Backstage': 'Nainstalovat RaggieSoft Backstage',
      'Backstage Quick View': 'Rychlý náhled Backstage',
      'Open Full Dossier Page': 'Otevřít celou stránku spisu',
      'Saved Favorites, Offline Archive & Backup': 'Uložené oblíbené, offline archiv a záloha',
      'Saved Favorite Dossiers': 'Uložené oblíbené spisy',
      'Offline Reading & Portable Backup': 'Offline čtení a přenosná záloha',
      'Save Archive Offline': 'Uložit archiv offline',
      'Export Backup': 'Exportovat zálohu',
      'Restore Backup...': 'Obnovit zálohu...',
      'Open RaggieSoft Book Reader ↗': 'Otevřít Čtečku knih RaggieSoft ↗',
      'Open Story Crossroads ↗': 'Otevřít Story Crossroads ↗',
      'Open Cedar Run ↗': 'Otevřít Cedar Run ↗',
      'Open The Listening Room ↗': 'Otevřít Poslechovou místnost ↗',
      'Open The Uncharted Waystation ↗': 'Otevřít The Uncharted Waystation ↗',
      'RaggieSoft Book Reader': 'Čtečka knih RaggieSoft',
      'The Listening Room': 'Poslechová místnost',
      'The Waystation': 'Rozcestník (Waystation)',
      'RaggieSoft Hub': 'Portál RaggieSoft',
      'Privacy Policy': 'Zásady ochrany soukromí',
      'Terms of Service': 'Podmínky užití',
      'AI & Creative Process | RaggieSoft Governance': 'AI a tvůrčí proces | Správa RaggieSoft',
      'Page Not Found': 'Stránka nenalezena',
      'We Could Not Find That Backstage Record': 'Tento záznam Backstage se nepodařilo najít'
    },
    'la': {
      'Skip to Backstage main content': 'Transi ad materiam principalem Backstage',
      'Hub': ' Vestibulum',
      'Browse': 'Lustrare',
      'More': 'Plura',
      'Install App': ' Instrue Programma',
      'Appearance': 'Species',
      'Install RaggieSoft Backstage to your home screen or desktop': 'Instrue RaggieSoft Backstage in tabula domestica vel mensa',
      'Customize lighting, visual style, and color palette': 'Aptare lucem, genus visus et colores',
      'Open RaggieSoft menu': 'Aperi indicem RaggieSoft',
      'Close RaggieSoft menu': 'Claude indicem RaggieSoft',
      'Backstage collections': 'Collectiones Backstage',
      'Backstage Archive Path': 'Iter Tabularii Backstage',
      'Story Arcs & Reading Playlists': 'Arcus Fabularum et Indices Lectionis',
      'Director’s Cut Reading Playlists': 'Indices Lectionis Integri',
      'Follow a Story Arc Across Books & Backstage': 'Sequere Arcum Fabulae per Libros et Backstage',
      'Open Story Arcs in Book Reader ↗': 'Aperi Arcus Fabularum in Lectore Librorum ↗',
      'Select any Story Arc to inspect its full stop-by-stop timeline or start reading immediately.': 'Elige quemlibet Arcum Fabulae ut ordinem temporis inspicias aut statim legere incipias.',
      'Start in Reader ↗': 'Incipe in Lectore ↗',
      'Start Story Arc in Book Reader ↗': 'Incipe Arcum in Lectore Librorum ↗',
      'Behind-the-Scenes Bonus Scene': 'Scaena Addita Post Aulaea',
      'Book Chapter': 'Caput Libri',
      'Read Bonus Scene': 'Lege Scaenam Additam',
      'Read in Story Arc ↗': 'Lege in Arcu Fabulae ↗',
      'Open Dossier': 'Aperi Fasciculum',
      'Quick View': 'Conspectus Celer',
      'On This Page': 'In Hac Pagina',
      'Story Companion': 'Comes Narrationis',
      'Save to Favorites': 'Serva inter Dilecta',
      'Saved in Favorites': 'Servatum inter Dilecta',
      'Favorites & Offline Backup': 'Dilecta et Exemplar Sine Rete',
      'Full Story Arc Playlist': 'Index Integer Arcus Fabulae',
      'Next Chapter in Arc ↗': 'Caput Sequens in Arcu ↗',
      'Scan to continue reading on your phone or tablet.': ' Inspice signo quadrato ut in telephono vel tabula pergas legere.',
      'Scan with your camera to continue reading this dossier on your phone or tablet.': 'Inspice camera ut hunc fasciculum in telephono vel tabula pergas legere.',
      'Copy Link:': 'Exscribe Nexum:',
      'Copy direct link to this dossier': 'Exscribe nexum rectum ad hunc fasciculum',
      'Copy link to this dossier': 'Exscribe nexum ad hunc fasciculum',
      'Link copied!': 'Nexus exscriptus!',
      'Copied!': 'Exscriptum!',
      'Read on Phone': 'Lege in Telephono',
      'Story Date & Time': 'Dies et Hora Fabulae',
      'Setting': 'Locus',
      'Archival Source': 'Fons Tabularii',
      'Addressed To': 'Missum Ad',
      'More in This Behind-the-Scenes Collection': 'Plura in Hac Collectione Post Aulaea',
      'RaggieSoft Backstage: Behind the Scenes & In-Universe Bonus Features': 'RaggieSoft Backstage: Post Aulaea et Additamenta Intra Mundum Fabularum',
      'Search All Dossiers, Campus Guides & Correspondence': 'Quaere per Omnes Fasciculos, Indices Academiae et Epistulas',
      'Popular topics:': 'Argumenta frequentia:',
      'Switch to Companion RaggieSoft Experiences': 'Transi ad Opera Comitantia RaggieSoft',
      'Jump straight from these behind-the-scenes dossiers into the full novels or their companion Engine Room Records albums.': 'Transi recta ex his fasciculis post aulaea ad libros integros vel alba musica Engine Room Records.',
      'Open Book Reader': 'Aperi Lectorem Librorum',
      'Rachel Novel': 'Liber Rachel',
      'Full Library': 'Bibliotheca Integra',
      'Open The Listening Room': 'Aperi Conclave Auditionis',
      'Radio': 'Radiophonia',
      'Story Playlists': 'Indices Fabularum',
      'Scenes & Worlds Across RaggieSoft Backstage': 'Scaenae et Mundi per RaggieSoft Backstage',
      'Archive at a Glance': 'Conspectus Tabularii',
      'Total Bonus Records': 'Summa Fasciculorum',
      'Live': ' Vivum',
      'Worldbuilding & Music': 'Structura Mundi et Musica',
      'Explore Backstage Collections': 'Explora Collectiones Backstage',
      'Switch between story collections, the sortable Archival Ledger, or the interactive Folder Explorer.': 'Muta inter collectiones fabularum, Codicem Tabularii ordinabilem aut Arborem Capsarum.',
      'Archival Ledger': 'Codex Tabularii',
      'Folder Tree': 'Arbor Capsarum',
      'All Records': 'Omnes Fasciculi',
      'Reading Appearance Studio': 'Officina Speciei Lectionis',
      'Tailor lighting, visual style, and editorial color tones for comfortable reading day or night. Your choices stay saved on this device.': 'Apta lucem, genus visus et colores ad commodam lectionem interdiu noctuque. Optata tua in hoc instrumento servantur.',
      'Lighting': 'Lux',
      'Match Device': 'Sequere Instrumentum',
      '(Auto)': '(Auto)',
      'Light': 'Clara',
      'Dark': 'Obscura',
      'Visual Style': 'Genus Visus',
      'Default — Crisp Archival': 'Solitum — Tabularium Nitidum',
      'Awesome — Expressive Playbill': 'Expressum — Libellus Scaenicus',
      'Glossy — Screening Room': 'Nitidum — Cubiculum Spectaculi',
      'Mellow — Warm Reading Lamp': 'Lene — Lucerna Calida',
      'Premium — Editorial Press': 'Eximium — Prelum Classicum',
      'Color Palette': ' Tabula Colorum',
      'Default — Slate & Crimson': 'Solitum — Ardesia et Coccum',
      'Elegant — Ivory & Charcoal': 'Elegans — Ebur et Carbo',
      'Natural — Botanical Stone': 'Naturale — Lapis Herbarius',
      'Vogue — Theatrical Noir': 'Scaenicum — Atrum Theatrale',
      'All RaggieSoft Settings…': 'Omnes Optiones RaggieSoft…',
      'Reset to Defaults': 'Restitue Pristina',
      'Done': 'Factum',
      'Close': 'Claude',
      'Got It': 'Intellectum',
      'Install RaggieSoft Backstage': 'Instrue RaggieSoft Backstage',
      'Backstage Quick View': 'Conspectus Celer Backstage',
      'Open Full Dossier Page': 'Aperi Paginam Integram Fasciculi',
      'Saved Favorites, Offline Archive & Backup': 'Dilecta Servata, Tabularium Sine Rete et Exemplar',
      'Saved Favorite Dossiers': 'Fasciculi Dilecti Servati',
      'Offline Reading & Portable Backup': 'Lectio Sine Rete et Exemplar Portabile',
      'Save Archive Offline': 'Serva Tabularium Sine Rete',
      'Export Backup': ' Educ Exemplar',
      'Restore Backup...': 'Restitue Exemplar...',
      'Open RaggieSoft Book Reader ↗': 'Aperi Lectorem Librorum RaggieSoft ↗',
      'Open Story Crossroads ↗': 'Aperi Story Crossroads ↗',
      'Open Cedar Run ↗': 'Aperi Cedar Run ↗',
      'Open The Listening Room ↗': 'Aperi Conclave Auditionis ↗',
      'Open The Uncharted Waystation ↗': 'Aperi The Uncharted Waystation ↗',
      'RaggieSoft Book Reader': 'Lector Librorum RaggieSoft',
      'The Listening Room': 'Conclave Auditionis',
      'The Waystation': 'Statio Viae (Waystation)',
      'RaggieSoft Hub': 'Vestibulum RaggieSoft',
      'Privacy Policy': 'Ratio Secreti',
      'Terms of Service': 'Leges Usus',
      'AI & Creative Process | RaggieSoft Governance': 'IA et Ars Creandi | Regimen RaggieSoft',
      'Page Not Found': 'Pagina Non Inventa',
      'We Could Not Find That Backstage Record': 'Ille Fasciculus Backstage Inveniri Non Potuit'
    }
  };

  // Dynamic counter patterns (e.g. "Story Arcs (12)", "Showing all 43 records", "View Story Arc (18)", "10 Dossiers")
  var DYNAMIC_WORDS = {
    'x-valdauran': {
      storyArcs: 'Arcs Narratius',
      universal: 'Universau',
      worldbuilding: 'Univèrs',
      records: 'Dossièrs',
      dossiers: 'Dossièrs',
      files: 'Fichièrs',
      guides: 'Guidas',
      chapters: 'Capítols',
      bonus: 'Bonus',
      stops: 'Etapas',
      showingAll: 'Afichatge dels {n} dossièrs',
      showingFiltered: 'Afichatge de {a} sus {b} dossièrs',
      viewArc: 'Veire l’Arc Narratiu ({n})',
      allRecords: 'Tots los {n} Dossièrs Backstage',
      allArcs: 'Tots los {n} Arcs Narratius',
      officialArchive: 'Archiva Companha Oficiala ({n} Dossièrs)',
      stopOf: 'Arc Narratiu • Etapa {a} de {b}'
    },
    'fr-ca': {
      storyArcs: 'Arcs narratifs',
      universal: 'Universel',
      worldbuilding: 'Univers',
      records: 'dossiers',
      dossiers: 'dossiers',
      files: 'fichiers',
      guides: 'guides',
      chapters: 'chapitres',
      bonus: 'bonus',
      stops: 'étapes',
      showingAll: 'Affichage des {n} dossiers',
      showingFiltered: 'Affichage de {a} sur {b} dossiers',
      viewArc: 'Voir l’arc narratif ({n})',
      allRecords: 'Les {n} dossiers Backstage',
      allArcs: 'Les {n} arcs narratifs',
      officialArchive: 'Archive compagne officielle ({n} dossiers)',
      stopOf: 'Arc narratif • Étape {a} sur {b}'
    },
    'de': {
      storyArcs: 'Handlungsbögen',
      universal: 'Universell',
      worldbuilding: 'Weltenbau',
      records: 'Einträge',
      dossiers: 'Dossiers',
      files: 'Akten',
      guides: 'Führer',
      chapters: 'Kapitel',
      bonus: 'Bonus',
      stops: 'Stationen',
      showingAll: 'Alle {n} Einträge angezeigt',
      showingFiltered: '{a} von {b} Einträgen angezeigt',
      viewArc: 'Handlungsbogen ansehen ({n})',
      allRecords: 'Alle {n} Backstage-Einträge',
      allArcs: 'Alle {n} Handlungsbögen',
      officialArchive: 'Offizielles Begleitarchiv ({n} Einträge)',
      stopOf: 'Handlungsbogen • Station {a} von {b}'
    },
    'fr': {
      storyArcs: 'Arcs narratifs',
      universal: 'Universel',
      worldbuilding: 'Univers',
      records: 'dossiers',
      dossiers: 'dossiers',
      files: 'fichiers',
      guides: 'guides',
      chapters: 'chapitres',
      bonus: 'bonus',
      stops: 'étapes',
      showingAll: 'Affichage des {n} dossiers',
      showingFiltered: 'Affichage de {a} sur {b} dossiers',
      viewArc: 'Voir l’arc narratif ({n})',
      allRecords: 'Les {n} dossiers Backstage',
      allArcs: 'Les {n} arcs narratifs',
      officialArchive: 'Archive compagne officielle ({n} dossiers)',
      stopOf: 'Arc narratif • Étape {a} sur {b}'
    },
    'cs': {
      storyArcs: 'Příběhové oblouky',
      universal: 'Univerzální',
      worldbuilding: 'Svět',
      records: 'záznamů',
      dossiers: 'spisů',
      files: 'složek',
      guides: 'průvodců',
      chapters: 'kapitol',
      bonus: 'bonus',
      stops: 'zastávek',
      showingAll: 'Zobrazeno všech {n} záznamů',
      showingFiltered: 'Zobrazeno {a} z {b} záznamů',
      viewArc: 'Zobrazit příběhový oblouk ({n})',
      allRecords: 'Všech {n} záznamů Backstage',
      allArcs: 'Všech {n} příběhových oblouků',
      officialArchive: 'Oficiální doprovodný archiv ({n} záznamů)',
      stopOf: 'Příběhový oblouk • Zastávka {a} z {b}'
    },
    'la': {
      storyArcs: 'Arcus Fabularum',
      universal: 'Universalia',
      worldbuilding: 'Mundi',
      records: 'Fasciculi',
      dossiers: 'Fasciculi',
      files: 'Acta',
      guides: 'Indices',
      chapters: 'Capita',
      bonus: 'Addita',
      stops: 'Mansiones',
      showingAll: 'Ostenduntur omnes {n} fasciculi',
      showingFiltered: 'Ostenduntur {a} ex {b} fasciculis',
      viewArc: 'Inspice Arcum Fabulae ({n})',
      allRecords: 'Omnes {n} Fasciculi Backstage',
      allArcs: 'Omnes {n} Arcus Fabularum',
      officialArchive: 'Tabularium Comitans ({n} Fasciculi)',
      stopOf: 'Arcus Fabulae • Mansio {a} ex {b}'
    }
  };

  var SEARCH_PLACEHOLDER = {
    'x-valdauran': 'Ensajatz « Bear and Bug », « Ashley Raybourn », « Dirksen Room 511 » o « HB 663 »…',
    'fr-ca': 'Essayez « Bear and Bug », « Ashley Raybourn », « Dirksen Room 511 » ou « HB 663 »…',
    'de': 'Suchen Sie z. B. nach „Bear and Bug“, „Ashley Raybourn“, „Dirksen Room 511“ oder „HB 663“…',
    'fr': 'Essayez « Bear and Bug », « Ashley Raybourn », « Dirksen Room 511 » ou « HB 663 »…',
    'cs': 'Zkuste např. „Bear and Bug“, „Ashley Raybourn“, „Dirksen Room 511“ nebo „HB 663“…',
    'la': 'Quaere exempli gratia « Bear and Bug », « Ashley Raybourn », « Dirksen Room 511 » vel « HB 663 »…'
  };

  function translateTextString(orig, locale) {
    if (!orig || locale === 'en-us') return orig;
    var trimmed = orig.replace(/^[\s\u00A0]+|[\s\u00A0]+$/g, '');
    if (!trimmed) return orig;

    var leadMatch = orig.match(/^[\s\u00A0]*/);
    var trailMatch = orig.match(/[\s\u00A0]*$/);
    var lead = leadMatch ? leadMatch[0] : '';
    var trail = trailMatch ? trailMatch[0] : '';

    var dict = PHRASES[locale];
    if (dict && Object.prototype.hasOwnProperty.call(dict, trimmed)) {
      return lead + dict[trimmed].trim() + trail;
    }

    var dyn = DYNAMIC_WORDS[locale];
    if (!dyn) return orig;

    var m;
    m = trimmed.match(/^Story Arcs \((\d+)\)$/);
    if (m) return lead + dyn.storyArcs + ' (' + m[1] + ')' + trail;

    m = trimmed.match(/^Universal \((\d+)\)$/);
    if (m) return lead + dyn.universal + ' (' + m[1] + ')' + trail;

    m = trimmed.match(/^Worldbuilding \((\d+)\)$/);
    if (m) return lead + dyn.worldbuilding + ' (' + m[1] + ')' + trail;

    m = trimmed.match(/^Showing all (\d+) records$/i);
    if (m) return lead + dyn.showingAll.replace('{n}', m[1]) + trail;

    m = trimmed.match(/^Showing (\d+) of (\d+) records$/i);
    if (m) return lead + dyn.showingFiltered.replace('{a}', m[1]).replace('{b}', m[2]) + trail;

    m = trimmed.match(/^View Story Arc \((\d+)\)$/);
    if (m) return lead + dyn.viewArc.replace('{n}', m[1]) + trail;

    m = trimmed.match(/^All (\d+) Backstage Records$/);
    if (m) return lead + dyn.allRecords.replace('{n}', m[1]) + trail;

    m = trimmed.match(/^All (\d+) Story Arc(?:s| Playlists)$/);
    if (m) return lead + dyn.allArcs.replace('{n}', m[1]) + trail;

    m = trimmed.match(/^Official Companion Archive \((\d+) Live Records\)$/);
    if (m) return lead + dyn.officialArchive.replace('{n}', m[1]) + trail;

    m = trimmed.match(/^Story Arc • Stop (\d+) of (\d+)$/);
    if (m) return lead + dyn.stopOf.replace('{a}', m[1]).replace('{b}', m[2]) + trail;

    m = trimmed.match(/^(\d+) Dossiers$/);
    if (m) return lead + m[1] + ' ' + dyn.dossiers + trail;

    m = trimmed.match(/^(\d+) Files$/);
    if (m) return lead + m[1] + ' ' + dyn.files + trail;

    m = trimmed.match(/^(\d+) Guides$/);
    if (m) return lead + m[1] + ' ' + dyn.guides + trail;

    m = trimmed.match(/^(\d+) Chapters(?:\s*\+\s*(\d+) Bonus)?\s*•\s*(.+)$/);
    if (m) {
      var bonusPart = m[2] ? ' + ' + m[2] + ' ' + dyn.bonus : '';
      return lead + m[1] + ' ' + dyn.chapters + bonusPart + ' • ' + m[3] + trail;
    }

    return orig;
  }

  function isExcludedElement(el) {
    if (!el || el.nodeType !== 1) return false;
    var tag = el.tagName;
    if (
      tag === 'SCRIPT' ||
      tag === 'STYLE' ||
      tag === 'CODE' ||
      tag === 'PRE' ||
      tag === 'RS-UI-SHELL' ||
      tag === 'RS-SETTINGS-PANEL'
    ) {
      return true;
    }
    if (
      el.classList &&
      (el.classList.contains('bs-article-prose') ||
        el.classList.contains('rs-network-bar') ||
        el.classList.contains('rs-holiday-bar') ||
        el.classList.contains('rs-memoriam-bar') ||
        el.classList.contains('visually-hidden'))
    ) {
      return true;
    }
    if (el.id === 'bs-preview-body') return true;
    return false;
  }

  var ATTR_NAMES = [
    'label',
    'aria-label',
    'copy-label',
    'success-label',
    'data-open-label',
    'data-close-label'
  ];

  var isApplying = false;

  function applyBackstageLocalization(rawLocale) {
    var locale = normalizeLocale(rawLocale || detectActiveLocale());
    if (isApplying) return;
    isApplying = true;
    try {
      syncDocumentLangMeta(locale);
      if (!document.body) return;

      // 1. Translate reversible text nodes outside authored dossier prose
      var walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode: function (node) {
            var p = node.parentElement;
            while (p && p !== document.body) {
              if (isExcludedElement(p)) return NodeFilter.FILTER_REJECT;
              p = p.parentElement;
            }
            return NodeFilter.FILTER_ACCEPT;
          }
        }
      );

      var textNode;
      while ((textNode = walker.nextNode())) {
        var currentVal = textNode.nodeValue || '';
        if (!currentVal.trim()) continue;
        if (typeof textNode.__rsBsOrig !== 'string' || textNode.__rsBsLastOut !== currentVal) {
          // If dynamic JS (such as live search count or favorite toggle) wrote a new English string, update baseline
          if (typeof textNode.__rsBsOrig !== 'string' || locale === 'en-us') {
            textNode.__rsBsOrig = currentVal;
          } else if (
            textNode.__rsBsLastOut &&
            currentVal !== textNode.__rsBsLastOut &&
            /^Showing \d+/i.test(currentVal.trim())
          ) {
            textNode.__rsBsOrig = currentVal;
          }
        }
        var nextText =
          locale === 'en-us'
            ? textNode.__rsBsOrig
            : translateTextString(textNode.__rsBsOrig, locale);
        if (nextText !== currentVal) {
          textNode.nodeValue = nextText;
        }
        textNode.__rsBsLastOut = nextText;
      }

      // 2. Translate Web Awesome component & ARIA attributes
      var allEls = document.body.querySelectorAll(
        'wa-drawer, wa-dialog, wa-radio-group, wa-breadcrumb, wa-copy-button, wa-input, nav, button, [data-rs-mobile-toggle]'
      );
      for (var i = 0; i < allEls.length; i++) {
        var el = allEls[i];
        if (
          el.closest(
            '.bs-article-prose, #bs-preview-body, rs-ui-shell, rs-settings-panel, .rs-network-bar'
          )
        ) {
          continue;
        }
        if (!el.__rsBsOrigAttrs) el.__rsBsOrigAttrs = {};
        for (var a = 0; a < ATTR_NAMES.length; a++) {
          var attr = ATTR_NAMES[a];
          if (!el.hasAttribute(attr)) continue;
          if (typeof el.__rsBsOrigAttrs[attr] !== 'string') {
            el.__rsBsOrigAttrs[attr] = el.getAttribute(attr) || '';
          }
          var origAttr = el.__rsBsOrigAttrs[attr];
          var nextAttr =
            locale === 'en-us' ? origAttr : translateTextString(origAttr, locale);
          if (el.getAttribute(attr) !== nextAttr) {
            el.setAttribute(attr, nextAttr);
          }
        }
        if (el.id === 'backstage-search' && el.hasAttribute('placeholder')) {
          if (typeof el.__rsBsOrigAttrs.placeholder !== 'string') {
            el.__rsBsOrigAttrs.placeholder = el.getAttribute('placeholder') || '';
          }
          var nextPh =
            locale === 'en-us'
              ? el.__rsBsOrigAttrs.placeholder
              : SEARCH_PLACEHOLDER[locale] || el.__rsBsOrigAttrs.placeholder;
          if (el.getAttribute('placeholder') !== nextPh) {
            el.setAttribute('placeholder', nextPh);
          }
        }
      }
    } finally {
      isApplying = false;
    }
  }

  var observerTimer = null;
  function scheduleApply() {
    if (isApplying) return;
    if (observerTimer) clearTimeout(observerTimer);
    observerTimer = setTimeout(function () {
      observerTimer = null;
      applyBackstageLocalization();
    }, 60);
  }

  function boot() {
    applyBackstageLocalization();
    if (typeof MutationObserver !== 'undefined' && document.body) {
      var obs = new MutationObserver(function (mutations) {
        if (isApplying) return;
        for (var i = 0; i < mutations.length; i++) {
          var t = mutations[i].target;
          var el = t && t.nodeType === 1 ? t : t && t.parentElement;
          if (
            el &&
            !el.closest(
              '.bs-article-prose, #bs-preview-body, rs-ui-shell, rs-settings-panel, .rs-network-bar'
            )
          ) {
            scheduleApply();
            break;
          }
        }
      });
      obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.addEventListener('rs:locale-change', function (ev) {
    var nextCode = ev && ev.detail && ev.detail.locale ? ev.detail.locale : detectActiveLocale();
    applyBackstageLocalization(nextCode);
  });
})();

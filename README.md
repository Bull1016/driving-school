# Drivega - Site Web d'Auto-École

Drivega est un modèle de site web moderne pour une auto-école, conçu pour présenter des services de formation à la conduite, des cours et des informations utiles aux futurs conducteurs. Le projet est multilingue (Français/Anglais) et s'adapte automatiquement à la langue du navigateur de l'utilisateur.

## Table des Matières

- [Fonctionnalités](#fonctionnalités)
- [Technologies Utilisées](#technologies-utilisées)
- [Installation Locale](#installation-locale)
  - [Linux (Ubuntu/Debian)](#linux-ubuntudebian)
  - [Windows](#windows)
- [Structure du Projet](#structure-du-projet)
- [Auteur](#auteur)

## Fonctionnalités

- **Multilingue** : Support du Français et de l'Anglais avec détection automatique.
- **Design Responsif** : Entièrement compatible avec les mobiles et tablettes.
- **Gestion des Variables** : Centralisation des informations (services, tarifs, avis) dans `variables/informations.php`.
- **Sections Complètes** : Services, À propos, Cours de conduite, Témoignages, FAQ, et Formulaire de contact.

## Technologies Utilisées

- **PHP** (Core logic)
- **Bootstrap** (Layout & UI)
- **jQuery** (Interactions & Plugins)
- **i18n** (Internationalisation via fichiers de langue)

## Installation Locale

### Linux (Ubuntu/Debian)

#### Option 1 : Serveur intégré PHP (Rapide)

1. Ouvrez un terminal dans le dossier du projet.
2. Lancez le serveur :
   ```bash
   php -S localhost:8000
   ```
3. Accédez à `http://localhost:8000` dans votre navigateur.

#### Option 2 : Apache (LAMP)

1. Installez Apache et PHP :
   ```bash
   sudo apt update
   sudo apt install apache2 php libapache2-mod-php
   ```
2. Placez le projet dans `/var/www/html/driving-school`.
3. Donnez les permissions nécessaires :
   ```bash
   sudo chown -R www-data:www-data /var/www/html/driving-school
   ```
4. Accédez à `http://localhost/driving-school`.

### Windows

#### Option 1 : XAMPP

1. Téléchargez et installez [XAMPP](https://www.apachefriends.org/).
2. Copiez le dossier du projet dans le répertoire `C:\xampp\htdocs\driving-school`.
3. Lancez le module **Apache** depuis le panneau de contrôle XAMPP.
4. Accédez à `http://localhost/driving-school` dans votre navigateur.

#### Option 2 : Serveur intégré PHP

1. Assurez-vous que PHP est installé et ajouté à votre variable d'environnement `PATH`.
2. Ouvrez PowerShell ou CMD dans le dossier du projet.
3. Lancez le serveur :
   ```cmd
   php -S localhost:8000
   ```
4. Accédez à `http://localhost:8000`.

## Structure du Projet

- `index.php` : Point d'entrée principal du site.
- `i18n.php` : Logique de gestion de la langue.
- `lang/` : Fichiers de traduction (`fr.php`, `en.php`).
- `partials/` : Composants réutilisables (header, footer, sections).
- `variables/` : Fichiers de données (informations de contact, liste des cours).
- `assets/` : Ressources statiques (CSS, JS, Images).

## Auteur

Développé avec ❤️ pour les auto-écoles.

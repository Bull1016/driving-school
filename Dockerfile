# =============================================================================
# Dockerfile - Driving School (PHP/Apache)
# Déploiement sur Render via Docker
#
# Image de base : php:8.3-apache (image officielle Docker Hub)
# Ref: https://hub.docker.com/_/php
# Ref: https://docs.render.com/docker
# =============================================================================

FROM php:8.3-apache

# ---------------------------------------------------------------------------
# 1. Utiliser la configuration PHP de production
# ---------------------------------------------------------------------------
RUN mv "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini"

# ---------------------------------------------------------------------------
# 2. Activer le module Apache mod_rewrite (utile pour les URL propres)
# ---------------------------------------------------------------------------
RUN a2enmod rewrite

# ---------------------------------------------------------------------------
# 3. Configurer Apache pour écouter sur le port $PORT (requis par Render)
#    Render injecte la variable d'environnement PORT (par défaut 10000).
#    On utilise sed au démarrage pour remplacer le port dans la config Apache.
# ---------------------------------------------------------------------------
RUN sed -i 's/80/${PORT}/g' /etc/apache2/sites-available/000-default.conf /etc/apache2/ports.conf

# ---------------------------------------------------------------------------
# 4. Configurer le ServerName pour supprimer le warning Apache
# ---------------------------------------------------------------------------
RUN echo "ServerName localhost" >> /etc/apache2/apache2.conf

# ---------------------------------------------------------------------------
# 5. Installer Composer depuis l'image officielle
#    Ref: https://hub.docker.com/_/composer
# ---------------------------------------------------------------------------
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# ---------------------------------------------------------------------------
# 6. Copier les fichiers de dépendances et installer (sans les dépendances dev)
# ---------------------------------------------------------------------------
WORKDIR /var/www/html

COPY composer.json composer.lock ./
RUN composer install --no-dev --no-interaction --no-progress --optimize-autoloader

# ---------------------------------------------------------------------------
# 7. Copier le reste du code source de l'application
# ---------------------------------------------------------------------------
COPY . .

# ---------------------------------------------------------------------------
# 8. Ajuster les permissions pour Apache (www-data)
# ---------------------------------------------------------------------------
RUN chown -R www-data:www-data /var/www/html

# ---------------------------------------------------------------------------
# 9. Exposer le port (informatif uniquement, Render utilise $PORT)
# ---------------------------------------------------------------------------
EXPOSE 10000

# ---------------------------------------------------------------------------
# 10. Démarrer Apache en premier plan
# ---------------------------------------------------------------------------
CMD ["apache2-foreground"]

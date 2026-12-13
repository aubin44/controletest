# Contrôle visuel d'ouvrages – version de TEST

Dépôt de test de l'application de contrôle visuel d'ouvrages de protection (FR/DE).
La version stable est dans [aubin44/controleouvrage](https://github.com/aubin44/controleouvrage).

**Adresse de test :** https://aubin44.github.io/controletest/

Nouveautés testées ici :
- Carte « 🗺 Carte » à côté de l'identifiant : fond swisstopo (carte / photo aérienne), position GPS,
  ouvrages du cadastre des ouvrages de protection du canton de Fribourg
  (services `maps.fr.ch/ags/rest/services/OpenData/Ouvrages_de_protection_{ponctuels,lineaires,surfaciques}_contre_les_instabilites_de_terrain_et_avalanches/MapServer/0`).
- Toucher un ouvrage → « Utiliser cet ouvrage » remplit l'identifiant et ouvre le bon onglet.
- Tuiles et ouvrages déjà affichés disponibles hors connexion.

Sources : © swisstopo · Cadastre des ouvrages de protection © Etat de Fribourg.

<div align="center">

# WebRageUI

### Une interface de menu FiveM moderne, personnalisable et basée sur React.

**Lib zStudio by Reborn**

![FiveM](https://img.shields.io/badge/FiveM-NUI-F40552?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Lua](https://img.shields.io/badge/Lua-FiveM-2C2D72?style=for-the-badge&logo=lua&logoColor=white)

[Présentation](#-présentation) • [Installation](#-installation) • [Build](#-compiler-linterface) • [FiveM](#-intégration-fivem) • [Exemples](#-créer-un-menu-depuis-un-autre-script) • [Documentation](#-référence-nui)

</div>

---

## ✨ Présentation

**WebRageUI** est une interface NUI permettant d'afficher des menus dans FiveM avec un rendu moderne, sans masquer le jeu par un fond opaque plein écran.

L'interface sépare la présentation du menu de sa logique métier. Elle peut ainsi servir de base à un menu personnel, un garage, un métier, une boutique RP, un menu d'administration ou toute autre ressource FiveM.

---

## 📸 Aperçu

<div align="center">
    <img src="https://r2.fivemanage.com/mgaG0hkUqj34QOco9pP1Y/Captured'cran2026-12-19192419.png" alt="Aperçu de WebRageUI" width="850">
</div>

---

### Fonctionnalités

| Fonction | Description |
| :--- | :--- |
| 🎨 Thème | Couleur d'accent, bannière personnalisable et fond transparent hors du menu. |
| 🔘 Boutons | Libellés, descriptions, icônes et texte à droite. |
| ☑️ Cases à cocher | Affichage d'un état activé ou désactivé. |
| 🔀 Listes | Affichage d'une valeur parmi plusieurs choix. |
| 🎚️ Sliders | Représentation graphique d'une valeur comprise dans un intervalle. |
| 📊 Progression | Barres de progression, par exemple pour l'expérience d'un joueur. |
| 📑 Séparateurs | Titres de sections et lignes de séparation. |
| ℹ️ Informations | Encarts latéraux contenant des paires libellé/valeur. |
| 🔤 Texte enrichi | Codes couleurs GTA et flèches intégrés aux textes. |
| ⌨️ Navigation | Sélection visuelle au clavier avec les flèches haut/bas. |
| 🧪 Développement | Démonstration intégrée pour tester l'interface dans un navigateur. |

> [!IMPORTANT]
> **Périmètre du projet fourni :** cette version est la partie web de la bibliothèque. Elle ne contient pas de `fxmanifest.lua`, de scripts Lua ni d'exports FiveM. Les éléments interactifs sont affichés, mais leur validation, le changement de valeur, la fermeture au clavier et les actions métier doivent être gérés côté FiveM. Une passerelle Lua complète à copier est proposée ci-dessous. Elle n'est pas déjà présente dans l'archive.

---

## 📦 Installation

### Prérequis

- Un serveur **FiveM** fonctionnel pour les tests en jeu.
- **Node.js** (version LTS 22 recommandée) et **npm** pour construire l'interface.
- Un éditeur de code, par exemple Visual Studio Code.
- Aucun framework RP obligatoire pour l'interface : elle peut être associée à ESX, QBCore ou à un script standalone via Lua.

### 1. Récupérer le projet

Téléchargez ou clonez le dépôt depuis GitHub, puis ouvrez le dossier contenant `package.json`.

Si vous utilisez l'archive fournie, extrayez son contenu dans un dossier `web/` : les fichiers `package.json`, `vite.config.ts` et `src/` doivent être directement dans celui-ci.

### 2. Installer les dépendances

```bash
cd web
npm ci
```

`npm ci` utilise les versions verrouillées dans `package-lock.json`. Si vous avez supprimé ce fichier ou modifié les dépendances, utilisez plutôt `npm install`.

### 3. Lancer l'interface en développement

```bash
npm run dev
```

Ouvrez l'adresse indiquée par Vite dans le terminal (généralement `http://localhost:5173`). Cliquez ensuite sur **Open MenuUI Demo**, en bas à droite, pour afficher le menu de démonstration ; **Close Menu** permet de le fermer.

Les flèches haut et bas modifient la sélection visuelle dans la démo. Les actions RP ne sont pas exécutées dans le navigateur.

---

## 🛠️ Compiler l'interface

Depuis le dossier `web/` :

```bash
npm run build
```

La commande exécute la vérification TypeScript (`tsc -b`) puis la compilation Vite (`vite build`). Les fichiers utilisables par FiveM sont générés dans :

```text
web/dist/
├── index.html
└── assets/
    ├── *.js
    ├── *.css
    ├── *.woff2
    └── *.ttf
```

Pour vérifier le résultat de la compilation dans un navigateur :

```bash
npm run preview
```

> [!TIP]
> Le fichier `vite.config.ts` définit déjà `base: './'`, `outDir: 'dist'` et `assetsDir: 'assets'`. Conservez ces paramètres pour le chargement des ressources de la NUI. Ne renommez pas manuellement les fichiers générés dans `dist/assets/`.

Chaque modification dans `src/` nécessite un nouveau `npm run build`, puis un redémarrage de la ressource FiveM pour charger la nouvelle interface. L'archive fournit un dossier `dist/` précompilé ; reconstruisez-le pour être certain qu'il correspond au code source actuel.

### Commandes disponibles

| Commande | Utilisation |
| :--- | :--- |
| `npm ci` | Installer les dépendances à partir du fichier de verrouillage. |
| `npm run dev` | Démarrer le serveur de développement. |
| `npm run build` | Vérifier le TypeScript et générer la version de production. |
| `npm run preview` | Prévisualiser la version compilée. |

---

## 🎮 Intégration FiveM

### Architecture conseillée

Pour partager la même interface entre plusieurs scripts, créez une ressource dédiée appelée `r_lib` (nom proposé dans ce guide). Les documents ci-dessous utilisent ce nom ; si vous le changez, adaptez les dépendances et les appels `exports`.

```text
resources/
└── [libs]/
    └── r_lib/
        ├── fxmanifest.lua       # À créer
        ├── config.lua           # À créer
        ├── client.lua           # À créer
        └── web/                 # Contenu de l'archive fournie
            ├── src/
            │   ├── components/MenuUI/
            │   ├── utils/nuiEvents.ts
            │   ├── DevLauncher.tsx
            │   └── App.tsx
            ├── package.json
            ├── package-lock.json
            ├── vite.config.ts
            └── dist/
                ├── index.html
                └── assets/
```

```mermaid
flowchart LR
    A[Script métier FiveM] -->|exports OpenMenu| B[Passerelle Lua r_lib]
    B -->|SendNUIMessage| C[Interface React]
    D[Clavier du joueur] --> B
    B -->|Événement client local| A
```

### 1. Créer le manifest de la bibliothèque

**`r_lib/fxmanifest.lua`**

```lua
fx_version 'cerulean'
game 'gta5'

name 'r_lib'
description 'Passerelle FiveM pour WebRageUI'
version '1.0.0'

client_scripts {
    'config.lua',
    'client.lua'
}

ui_page 'web/dist/index.html'

files {
    'web/dist/index.html',
    'web/dist/assets/**/*'
}
```

Le manifest déclare l'interface de production et tous ses fichiers compilés, y compris les polices Gilroy et les icônes Font Awesome. Les dépendances npm et les sources TypeScript n'ont pas besoin d'être envoyées aux joueurs.

### 2. Créer le fichier de configuration

**`r_lib/config.lua`**

```lua
Config = {}

Config.Banner = ''
Config.ThemeColor = {
    r = 0,
    g = 96,
    b = 206,
    hex = '#0060ce'
}

Config.Controls = {
    Up = 172,
    Down = 173,
    Left = 174,
    Right = 175,
    Accept = 176,
    Back = 177
}
```

Remplacez `Config.Banner` par l'URL HTTPS directe de votre bannière pour l'utiliser par défaut. Une chaîne vide masque la bannière. Chaque script peut aussi fournir sa propre propriété `banner` ou `themeColor` lors de l'ouverture du menu.

### 3. Ajouter le contrôleur Lua

**`r_lib/client.lua`**

Ce contrôleur est un **exemple d'adaptation à créer** : il expose une API partagée, rend Lua responsable de la sélection, gère les lignes non sélectionnables et transmet les actions au script qui a ouvert le menu.

```lua
local active = nil

local function selectable(item)
    return item and item.enabled ~= false
        and item.type ~= 'separator' and item.type ~= 'line'
end

local function render()
    if not active then return end

    active.payload.selectedIndex = active.position - 1
    SendNUIMessage({
        action = 'jouifmenu:update',
        data = active.payload
    })
end

local function closeMenu()
    active = nil
    SendNUIMessage({ action = 'jouifmenu:close', data = {} })
end

local function openMenu(payload, actionEvent)
    if type(payload) ~= 'table' or type(payload.items) ~= 'table' then
        return false
    end

    if actionEvent ~= nil and type(actionEvent) ~= 'string' then
        return false
    end

    payload.id = payload.id or 'menu'
    payload.title = payload.title or 'Menu'
    payload.subtitle = payload.subtitle or ''
    if payload.banner == nil then payload.banner = Config.Banner end
    payload.themeColor = payload.themeColor or Config.ThemeColor

    -- On confie la fenêtre défilante au composant React.
    payload.windowOffset = nil
    payload.visibleCount = nil
    payload.totalCount = nil

    local first, requested
    for i, item in ipairs(payload.items) do
        item.absIndex = i - 1
        if selectable(item) then
            first = first or i
            if payload.selectedIndex == item.absIndex then
                requested = i
            end
        end

        if item.type == 'list' then
            item.list = item.list or {}
            if #item.list > 0 then
                item.index = math.max(1, math.min(#item.list, item.index or 1))
                item.currentValue = item.list[item.index]
            else
                item.index = 1
                item.currentValue = ''
            end
        end
    end

    if not first then return false end

    active = {
        owner = GetInvokingResource(),
        payload = payload,
        position = requested or first,
        actionEvent = actionEvent
    }

    SendNUIMessage({ action = 'jouifmenu:open', data = {} })
    render()
    return true
end

local function moveSelection(direction)
    local items = active.payload.items
    local position = active.position

    for _ = 1, #items do
        position = ((position - 1 + direction) % #items) + 1
        if selectable(items[position]) then
            active.position = position
            render()
            return
        end
    end
end

local function emit(kind, item)
    if not active or not active.actionEvent then return end

    TriggerEvent(active.actionEvent, {
        menuId = active.payload.id,
        action = item.action,
        type = item.type,
        kind = kind,
        state = item.state,
        index = item.index,
        currentValue = item.currentValue,
        value = item.value,
        absIndex = item.absIndex
    })
end

local function activate()
    local item = active.payload.items[active.position]
    if item.type == 'button' then
        emit('select', item)
    elseif item.type == 'checkbox' then
        item.state = not item.state
        render()
        emit('change', item)
    end
end

local function changeValue(direction)
    local item = active.payload.items[active.position]

    if item.type == 'list' and item.list and #item.list > 0 then
        item.index = ((item.index - 1 + direction) % #item.list) + 1
        item.currentValue = item.list[item.index]
    elseif item.type == 'slider' then
        local min = item.min or 0
        local max = math.max(min, item.max or 100)
        local step = math.max(1, item.step or 1)
        item.value = math.max(min, math.min(max, (item.value or min) + direction * step))
    else
        return
    end

    render()
    emit('change', item)
end

exports('OpenMenu', openMenu)
exports('CloseMenu', closeMenu)
exports('IsMenuOpen', function()
    return active ~= nil
end)

CreateThread(function()
    local keys = Config.Controls

    while true do
        if not active then
            Wait(100)
        else
            Wait(0)

            if active then
                for _, control in pairs(keys) do
                    DisableControlAction(0, control, true)
                end

                if IsDisabledControlJustPressed(0, keys.Back) then
                    closeMenu()
                elseif IsDisabledControlJustPressed(0, keys.Up) then
                    moveSelection(-1)
                elseif IsDisabledControlJustPressed(0, keys.Down) then
                    moveSelection(1)
                elseif IsDisabledControlJustPressed(0, keys.Left) then
                    changeValue(-1)
                elseif IsDisabledControlJustPressed(0, keys.Right) then
                    changeValue(1)
                elseif IsDisabledControlJustPressed(0, keys.Accept) then
                    activate()
                end
            end
        end
    end
end)

AddEventHandler('onClientResourceStop', function(resourceName)
    if resourceName == GetCurrentResourceName()
        or (active and resourceName == active.owner) then
        closeMenu()
    end
end)
```

> [!NOTE]
> Ce contrôleur fonctionne sans établir le focus NUI (`SetNuiFocus(true, true)`). Les commandes de navigation sont capturées côté jeu, ce qui évite d'avoir deux sélections concurrentes entre React et Lua. L'interface fournie a `pointer-events: none` : elle n'est pas conçue pour être cliquée à la souris.

### 4. Démarrer la ressource

Ajoutez dans le fichier `server.cfg`, avant les scripts qui dépendent de la bibliothèque :

```cfg
ensure r_lib
ensure fw_example
```

`fw_example` correspond à la ressource d'exemple créée dans la section suivante. Si vous ne l'installez pas, retirez sa ligne.

Après recompilation de l'interface ou modification de la passerelle, redémarrez `r_lib` depuis la console serveur :

```text
restart r_lib
```

---

## 🧩 Créer un menu depuis un autre script

Créez une ressource indépendante `fw_example`. Elle utilisera la bibliothèque sans dupliquer l'interface React et sans déclarer une seconde page NUI.

```text
resources/
└── [scripts]/
    └── fw_example/
        ├── fxmanifest.lua
        └── client.lua
```

### Le manifest du script

**`fw_example/fxmanifest.lua`**

```lua
fx_version 'cerulean'
game 'gta5'

dependency 'r_lib'
client_script 'client.lua'
```

### Exemple complet : menu personnel

**`fw_example/client.lua`**

```lua
local radioEnabled = false
local languages = { 'Français', 'English', 'Español' }
local languageIndex = 1
local volume = 50

local function openPersonalMenu()
    exports['r_lib']:OpenMenu({
        id = 'personal_menu',
        title = '~w~Menu ~y~Personnel',
        selectedIndex = 0,
        items = {
            {
                type = 'button',
                label = 'Mes informations',
                description = 'Afficher votre identifiant.',
                leftBadge = 'fa-solid fa-user',
                rightLabel = '→',
                action = 'information'
            },
            { type = 'line' },
            { type = 'separator', label = '~y~Préférences' },
            {
                type = 'checkbox',
                label = 'Radio',
                description = 'Modifier la préférence radio de la démo.',
                state = radioEnabled,
                action = 'radio'
            },
            {
                type = 'list',
                label = 'Langue',
                list = languages,
                index = languageIndex,
                action = 'language'
            },
            {
                type = 'slider',
                label = 'Volume',
                min = 0,
                max = 100,
                value = volume,
                step = 5,
                action = 'volume'
            },
            {
                type = 'progress',
                label = 'Expérience (démo)',
                description = '450 / 1000 XP',
                min = 0,
                max = 1000,
                value = 450
            },
            {
                type = 'button',
                label = 'Option indisponible',
                enabled = false
            },
            {
                type = 'button',
                label = '~r~Fermer le menu',
                action = 'close'
            }
        },
        infoBlocks = {
            {
                title = 'Profil joueur',
                rows = {
                    { label = 'Nom', value = GetPlayerName(PlayerId()) or 'Joueur' },
                    { label = 'ID', value = tostring(GetPlayerServerId(PlayerId())) }
                }
            }
        }
    }, 'fw_example:menuAction')
end

AddEventHandler('fw_example:menuAction', function(data)
    if data.menuId ~= 'personal_menu' then return end

    if data.action == 'information' then
        print(('Votre ID serveur : %s'):format(GetPlayerServerId(PlayerId())))
    elseif data.action == 'radio' then
        radioEnabled = data.state
        print(('Radio : %s'):format(tostring(radioEnabled)))
    elseif data.action == 'language' then
        languageIndex = data.index
        print(('Langue : %s'):format(data.currentValue))
    elseif data.action == 'volume' then
        volume = data.value
        print(('Volume : %s'):format(volume))
    elseif data.action == 'close' then
        exports['r_lib']:CloseMenu()
    end
end)

RegisterCommand('personalmenu', openPersonalMenu, false)
RegisterKeyMapping('personalmenu', 'Ouvrir le menu personnel', 'keyboard', 'F5')
```

Une fois les deux ressources démarrées, utilisez `/personalmenu` ou **F5** en jeu.

| Contrôle par défaut | Action |
| :--- | :--- |
| ↑ / ↓ | Naviguer entre les éléments sélectionnables. |
| ← / → | Changer le choix d'une liste ou la valeur d'un slider. |
| Entrée | Valider un bouton ou basculer une case à cocher. |
| Retour arrière | Fermer le menu. |
| F5 | Ouvrir le menu personnel de cet exemple. |

La touche d'acceptation et de retour correspond aux contrôles GTA `176` et `177` ; les touches peuvent varier selon les paramètres du joueur. Les contrôles de navigation sont configurables dans `r_lib/config.lua` et la touche d'ouverture via `RegisterKeyMapping`. Les paramètres de la démonstration sont conservés dans le script client pendant son exécution uniquement : `radioEnabled`, `languageIndex` et `volume` ne pilotent pas automatiquement une ressource audio, une traduction du jeu ou une base de données. Le bouton d'informations écrit une ligne dans la console client F8.

### API proposée par la passerelle Lua

| Export | Description |
| :--- | :--- |
| `exports['r_lib']:OpenMenu(payload, actionEvent)` | Ouvre ou remplace le menu actuellement affiché ; retourne `true` si une ligne sélectionnable existe. |
| `exports['r_lib']:CloseMenu()` | Ferme le menu actif. |
| `exports['r_lib']:IsMenuOpen()` | Retourne un booléen indiquant si un menu est ouvert. |

`actionEvent` est le nom facultatif d'un événement **client local** écouté par votre ressource. Le contrôleur le déclenche lors d'une action valide avec les données suivantes : `menuId`, `action`, `type`, `kind`, `state`, `index`, `currentValue`, `value` et `absIndex` selon le type de ligne.

Ces exports appartiennent au contrôleur proposé dans ce guide, pas au projet web d'origine. Le contrôleur ne possède qu'un menu actif à la fois. Pour créer un sous-menu, appelez `OpenMenu` avec une nouvelle définition et gérez le retour au menu précédent dans votre script.

---

## 📖 Référence NUI

Si votre ressource possède déjà une logique de menu Lua, vous pouvez vous passer du contrôleur proposé et utiliser directement le protocole de communication existant. Les messages doivent être envoyés depuis la ressource qui déclare `ui_page` dans son manifest.

### Événements pris en charge par React

| Action NUI | Données | Comportement |
| :--- | :--- | :--- |
| `jouifmenu:open` | `{}` | Rend le menu visible si un payload a été défini. |
| `jouifmenu:update` | Objet complet du menu | Actualise les données, la sélection et affiche le menu. |
| `jouifmenu:close` | `{}` | Masque l'interface et réinitialise ses données. |

```lua
SendNUIMessage({
    action = 'jouifmenu:update',
    data = {
        id = 'test',
        title = 'Mon menu',
        subtitle = '',
        selectedIndex = 0,
        items = {
            {
                type = 'button',
                label = 'Premier bouton',
                description = 'Une description affichée en dessous.',
                absIndex = 0,
                rightLabel = '→'
            }
        }
    }
})
```

> `jouifmenu:update` remplace le payload complet ; ce n'est pas une fusion partielle. Pour modifier un élément, envoyez à nouveau le menu avec les autres champs conservés.

### Structure du menu

| Champ | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Identifiant du menu. |
| `title` | `string` | Titre affiché en haut. |
| `subtitle` | `string` | Champ défini dans le type TypeScript, actuellement non affiché. |
| `selectedIndex` | `number` | Identifiant numérique `absIndex` de la ligne sélectionnée (exemple : `0`). |
| `items` | `MenuItem[]` | Tableau des éléments à afficher. |
| `banner` | `string` | URL de bannière facultative. |
| `themeColor` | `object` | Couleur facultative `{ r, g, b, hex? }`. |
| `infoBlocks` | `array` | Encarts d'informations à droite. |
| `windowOffset` | `number` | Position de la fenêtre lorsqu'elle est pilotée par le script appelant. |
| `totalCount` | `number` | Total explicite pour les indicateurs de défilement et le compteur. |
| `visibleCount` | `number` | Champ déclaré, mais non exploité par le composant actuel. |

Sans `windowOffset`, React calcule lui-même une fenêtre d'au maximum **10 éléments**, autour de la sélection. Si vous fournissez `windowOffset`, envoyez uniquement les éléments de la fenêtre à afficher et gérez le déplacement de cette fenêtre côté Lua. Le guide utilise le premier mode.

### Champs communs des éléments

| Champ | Type | Description |
| :--- | :--- | :--- |
| `type` | `string` | Type de ligne (voir le tableau suivant). |
| `label` | `string` | Texte principal. |
| `description` | `string` | Texte affiché sous le menu quand la ligne est sélectionnée. |
| `enabled` | `boolean` | `false` rend la ligne indisponible et non sélectionnable. |
| `absIndex` | `number` | Identifiant numérique unique ; doit correspondre à `selectedIndex` pour activer la ligne. |
| `leftBadge` | `string` | Classes Font Awesome de l'icône à gauche. |
| `rightBadge` | `string` | Classes Font Awesome de l'icône à droite. |
| `action` | `string` | Identifiant métier ajouté par notre exemple de contrôleur, non utilisé par React. |

### Types de lignes

| Type | Champs spécifiques | Comportement |
| :--- | :--- | :--- |
| `button` | `rightLabel` | Bouton standard avec texte optionnel à droite. |
| `checkbox` | `state` | Case activée (`true`) ou désactivée (`false`). |
| `list` | `list`, `index`, `currentValue` | Affiche `currentValue` entre deux flèches ; le contrôleur calcule la valeur à partir de `index`. |
| `slider` | `value`, `min`, `max` | Barre représentant une valeur ; notre contrôleur utilise aussi `step`. |
| `progress` | `value`, `min`, `max` | Barre de progression, sans modification via notre contrôleur. |
| `separator` | `label` | Titre de section non sélectionnable. |
| `line` | `color` | Ligne horizontale ; couleur RGBA facultative avec alpha de 0 à 255. |
| `info` | — | Type déclaré, mais pas de rendu spécialisé actuellement. Utiliser `infoBlocks` pour les encarts latéraux. |

Exemples à insérer dans `items` (les `absIndex` sont attribués automatiquement par la passerelle proposée ; avec le protocole NUI direct, ajoutez des identifiants uniques) :

```lua
{ type = 'button', label = 'Ouvrir', rightLabel = '→' },
{ type = 'checkbox', label = 'Activer', state = true },
{ type = 'list', label = 'Choix', list = { 'A', 'B', 'C' }, index = 2, currentValue = 'B' },
{ type = 'slider', label = 'Volume', value = 50, min = 0, max = 100, step = 5 },
{ type = 'progress', label = 'XP', value = 450, min = 0, max = 1000 },
{ type = 'separator', label = '~y~Informations' },
{ type = 'line', color = { r = 0, g = 96, b = 206, a = 255 } },
```

Les indices du tableau Lua débutent à `1` ; en revanche, les `absIndex` de l'exemple commencent à `0`. L'index de choix d'une liste reste basé sur `1` dans le contrôleur Lua.

### Communication NUI vers Lua

Le projet contient `fetchNui()` dans `src/utils/nuiEvents.ts`, mais le composant de menu ne l'appelle pas actuellement. Aucun callback NUI de validation, fermeture ou changement de valeur n'est donc fourni par défaut.

Si vous souhaitez ajouter une interaction NUI personnalisée, associez vos appels `fetchNui('nomDuCallback', data)` à des `RegisterNUICallback('nomDuCallback', ...)` dans la ressource propriétaire de la page. Faites toujours répondre le callback avec `cb(...)`.

---

## 🎨 Personnalisation

### Bannière et thème

Dans la passerelle, utilisez `Config.Banner` et `Config.ThemeColor` pour définir le style global. Vous pouvez également les surcharger pour un menu donné :

```lua
banner = 'https://exemple.fr/images/banniere.png',
themeColor = { r = 46, g = 204, b = 113, hex = '#2ecc71' }
```

Remplacez l'adresse d'exemple par une image réellement accessible aux joueurs. Pour une bannière locale, placez le fichier dans `web/public/` avant la compilation puis utilisez un chemin relatif à `dist/index.html` comme `./banner.png`, en ajoutant sa déclaration dans `files` du manifest.

Le CSS principal se trouve dans `src/components/MenuUI/MenuUI.css`. Le panneau mesure actuellement `450px` de largeur. La hauteur de la bannière, les positions, les arrondis, les fonds et les animations peuvent être ajustés dans ce fichier.

### Ajouter des icônes Font Awesome

Font Awesome Free est déjà installé et importé par `src/App.tsx`. Utilisez les classes CSS des icônes disponibles dans cette version :

```lua
leftBadge = 'fa-solid fa-user',
rightBadge = 'fa-solid fa-chevron-right'
```

Exemples : `fa-solid fa-car`, `fa-solid fa-gear`, `fa-solid fa-wallet`, `fa-solid fa-radio`, `fa-solid fa-house`.

### Codes couleurs GTA

| Code | Rendu |
| :--- | :--- |
| `~r~` | Rouge |
| `~g~` | Vert |
| `~b~` | Bleu |
| `~y~` | Jaune |
| `~o~` | Orange |
| `~p~` | Violet |
| `~c~`, `~m~`, `~f~` | Nuances de gris |
| `~u~` | Bleu-gris foncé |
| `~w~`, `~s~` | Rétablissement de la couleur héritée |
| `~n~` | Saut de ligne |
| `~h~` | Reconnu, sans effet gras spécifique dans cette version |

```lua
label = '~g~Disponible ~s~— Inventaire'
rightLabel = '~y~→'
```

Le composant `GtaText` remplace aussi le caractère `→` par un chevron Font Awesome. Les styles de texte sont définis dans `src/components/MenuUI/gtaColors.tsx`.

### Encarts latéraux

```lua
infoBlocks = {
    {
        title = '~y~Informations du véhicule',
        rows = {
            { label = 'Modèle', value = 'Sultan' },
            { label = 'État', value = '~g~Disponible' },
            { label = 'Plaque', value = 'AB123CD' }
        }
    }
}
```

Chaque encart contient un titre facultatif et des lignes `label` / `value`. Alimentez ces champs avec les données de votre script.

---

## 🧪 Tester avec la console F12

Lancez `npm run dev`, ouvrez le navigateur puis sa console de développement. Vous pouvez afficher un menu personnalisé sans démarrer FiveM en exécutant :

```javascript
window.postMessage({
  action: 'jouifmenu:update',
  data: {
    id: 'browser_test',
    title: '~w~Menu ~y~de test',
    subtitle: '',
    selectedIndex: 0,
    themeColor: { r: 0, g: 96, b: 206, hex: '#0060ce' },
    items: [
      { type: 'button', label: 'Inventaire', absIndex: 0, rightLabel: '→', description: 'Un exemple de description' },
      { type: 'checkbox', label: 'Radio', absIndex: 1, state: true },
      { type: 'progress', label: 'Progression', absIndex: 2, value: 60, min: 0, max: 100 }
    ]
  }
}, '*');
```

Pour fermer le menu de test :

```javascript
window.postMessage({ action: 'jouifmenu:close', data: {} }, '*');
```

> Ces commandes simulent uniquement les messages NUI. Le contrôleur Lua et les actions de jeu ne sont pas exécutés dans le navigateur.

---

## 🔒 Bonnes pratiques FiveM

- Centralisez la logique de navigation côté Lua et n'envoyez les mises à jour NUI que lorsque le contenu ou la sélection change.
- Pour les actions sensibles (argent, inventaire, véhicules, administration), faites les vérifications d'autorisation, de prix, de quantité et de propriété côté serveur.
- Ne faites jamais confiance à une valeur ou un identifiant provenant du client. L'état visuel `enabled = false` ne constitue pas un contrôle d'accès serveur.
- Utilisez des événements spécifiques à votre ressource et gardez les actions métier séparées de l'interface.
- Adaptez les appels serveur à votre environnement (standalone, ESX, QBCore, etc.). Le menu ne fournit ni base de données ni système de permissions.
- N'ajoutez pas de secrets, de clés API ni d'identifiants serveur dans `src/` ou dans le bundle NUI distribué aux joueurs.

---

## 🗃️ Structure de la partie web

| Fichier / dossier | Rôle |
| :--- | :--- |
| `src/App.tsx` | Point de composition du menu et de la démo navigateur. |
| `src/main.tsx` | Initialisation de React. |
| `src/index.css` | Styles globaux et arrière-plan transparent. |
| `src/components/MenuUI/MenuUI.tsx` | Rendu des éléments, événements et sélection visuelle. |
| `src/components/MenuUI/MenuUI.css` | Design du menu et des encarts latéraux. |
| `src/components/MenuUI/gtaColors.tsx` | Interprétation du texte GTA et des chevrons. |
| `src/utils/nuiEvents.ts` | Écoute des messages NUI et fonction utilitaire `fetchNui`. |
| `src/DevLauncher.tsx` | Démonstration disponible dans un navigateur classique. |
| `src/fonts/` | Polices embarquées. |
| `vite.config.ts` | Configuration de la compilation. |
| `dist/` | Résultat compilé à déployer dans FiveM. |

---

## 🛟 Dépannage

| Problème | Solution |
| :--- | :--- |
| `npm` n'est pas reconnu | Installer Node.js et rouvrir le terminal. |
| Erreur lors de `npm ci` | Vérifier Node.js, le réseau et la présence de `package-lock.json`. |
| Page blanche dans le navigateur | Utiliser `npm run dev`, cliquer sur **Open MenuUI Demo**. Ne pas ouvrir directement `dist/index.html` en `file://`. |
| Interface absente en jeu | Vérifier `ui_page`, le dossier `web/dist/`, la ressource démarrée et les messages `jouifmenu:update`. |
| Icônes / polices absentes | Recompiler et vérifier que `web/dist/assets/**/*` est bien déclaré dans `files`. |
| Menu visible mais aucune action ne fonctionne | La partie React seule n'exécute pas de logique de jeu ; installer la passerelle et le script d'exemple ou votre propre contrôleur. |
| Sélection incohérente | Vérifier que les `absIndex` sont uniques et que `selectedIndex` correspond à un élément actif. |
| Navigation bloquée en jeu | Vérifier les conflits de contrôles entre ressources et éviter le focus NUI avec la passerelle proposée. |
| Les modifications ne s'affichent pas | Relancer `npm run build` puis redémarrer la ressource. |
| Bannière absente | Vérifier l'URL directe, son accessibilité et la déclaration du fichier s'il est local. |

---

## 👥 Crédits et contribution

- Interface : **WebRageUI — zStudio by Reborn** (nom et attribution présents dans le projet fourni).
- Technologies : React, TypeScript, Vite et Font Awesome Free.

Toute amélioration peut être proposée par issue ou pull request sur le dépôt GitHub. Décrivez le comportement souhaité ou le bug, fournissez les étapes de reproduction et vérifiez que `npm run build` fonctionne avant de soumettre vos modifications.

Aucune licence du projet n'est incluse dans l'archive examinée. Si vous gérez le dépôt, choisissez une licence adaptée à vos droits de distribution et vérifiez notamment les conditions de redistribution des polices Gilroy embarquées avant de publier le code. L'attribution seule ne vaut pas autorisation de redistribution.

---

<div align="center">

**WebRageUI** · Une interface réutilisable pour vos scripts FiveM.

</div>

import { useState } from 'react';

export function DevLauncher() {
  const [open, setOpen] = useState(false);

  const sendDemo = () => {
    window.postMessage({ action: 'jouifmenu:open', data: {} }, '*');
    setTimeout(() => {
      window.postMessage({
        action: 'jouifmenu:update',
        data: {
          id: 'm1',
          banner: 'https://r2.fivemanage.com/mgaG0hkUqj34QOco9pP1Y/image(19)(1).png',
          title: '~w~Actions ~y~Disponibles',
          subtitle: 'Menu Personnel',
          themeColor: { r: 0, g: 96, b: 206, hex: '#0060ce' },
          selectedIndex: 2,
          windowOffset: 0,
          visibleCount: 14,
          totalCount: 14,
          items: [
            { type: 'button', label: 'Inventaire', description: 'Ouvrir votre inventaire personnel.', enabled: true, rightLabel: '→', leftBadge: 'fa-solid fa-backpack', absIndex: 0 },
            { type: 'button', label: 'Portefeuille', description: 'Gérer vos finances et factures.', enabled: true, rightLabel: '~g~$15 000', rightBadge: 'fa-solid fa-arrow-right', absIndex: 1 },
            { type: 'button', label: 'Préférences', description: 'Accéder aux préférences du serveur.', enabled: true, rightLabel: '→', absIndex: 2 },
            { type: 'line' },
            { type: 'line' },
            { type: 'separator', label: '~y~── Paramètres ──' },
            { type: 'checkbox', label: 'Activer la radio', description: 'Active la diffusion radio sur votre personnage.', state: true, enabled: true, leftBadge: 'fa-solid fa-radio', absIndex: 3 },
            { type: 'checkbox', label: 'Mode discret', description: 'Masque votre pseudo sur la carte et le HUD.', state: false, enabled: true, absIndex: 4 },
            { type: 'checkbox', label: 'Option désactivée', description: "Cette option n'est pas disponible.", state: false, enabled: false, absIndex: 5 },
            { type: 'list', label: 'Style de menu', description: "Choisir l'apparence graphique du menu.", list: ['Older', 'Modern', 'React'], index: 3, currentValue: 'React', enabled: true, absIndex: 6 },
            { type: 'list', label: 'Langue', description: "Choisir la langue de l'interface.", list: ['Français', 'English', 'Español', 'Deutsch'], index: 1, currentValue: 'Français', enabled: true, absIndex: 7 },
            { type: 'slider', label: 'Volume radio', description: 'Ajuste le volume de la radio personnelle (0–100).', value: 65, min: 0, max: 100, enabled: true, absIndex: 8 },
            { type: 'slider', label: 'Luminosité HUD', description: 'Ajuste la luminosité du HUD (10–100).', value: 80, min: 10, max: 100, enabled: true, absIndex: 9 },
            { type: 'progress', label: 'XP Niveau 12', description: '450 / 1000 XP avant le prochain niveau.', value: 450, min: 0, max: 1000, enabled: true, absIndex: 10 },
            { type: 'progress', label: 'Réputation Gang', description: 'Réputation accumulée dans votre gang.', value: 3200, min: 0, max: 5000, enabled: true, absIndex: 11 },
            { type: 'line' },
            { type: 'button', label: 'Fonction désactivée', description: 'Indisponible pour le moment.', enabled: false, absIndex: 12 },
          ],
          infoBlocks: [
            { title: '~w~Profil Joueur', rows: [{ label: 'Pseudo', value: '~y~Reborn' }, { label: 'ID', value: 'DEV-001' }, { label: 'Cash', value: '~g~$15 000' }, { label: 'Banque', value: '~g~$120 000' }, { label: 'Job', value: 'Policier' }, { label: 'Niveau', value: '~y~12' }] },
            { title: '~w~Serveur', rows: [{ label: 'Joueurs', value: '~b~42~w~ / 64' }, { label: 'Ping', value: '~g~18ms' }, { label: 'Uptime', value: '6h 32min' }] },
          ],
        },
      }, '*');
    }, 100);
    setOpen(true);
  };

  const closeMenu = () => {
    window.postMessage({ action: 'jouifmenu:close', data: {} }, '*');
    setOpen(false);
  };

  return (
    <div style={{ position: 'fixed', bottom: 16, right: 16, zIndex: 99999, display: 'flex', gap: 8 }}>
      {!open ? (
        <button onClick={sendDemo} style={{ padding: '10px 20px', background: '#0060ce', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 700, fontSize: 14 }}>
          Open MenuUI Demo
        </button>
      ) : (
        <button onClick={closeMenu} style={{ padding: '10px 20px', background: '#e74c3c', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 700, fontSize: 14 }}>
          Close Menu
        </button>
      )}
    </div>
  );
}

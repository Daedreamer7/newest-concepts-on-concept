export type Perk = {
  name: string;
  desc: string;
  href: string;
};

export const perks: Perk[] = [
  { name: 'The Peggy Protocol', desc: 'Our AI builds faster than your nephew with ChatGPT.', href: '/services/ai-lab' },
  { name: 'The Keyholder Terminal', desc: 'Full access only for the boss. That\'s you.', href: '/services/data-systems' },
  { name: 'The Vault', desc: 'Client portals so smooth you\'ll want to log in just to flex.', href: '/services/operations' },
  { name: 'The Gentry Suite', desc: 'Cabinets. Units. Multifamily flips. Built. Tracked. Shipped.', href: '/services/launch-kits' },
  { name: 'The Brainstorm Bar', desc: 'Sit down, drop the idea, walk out with a blueprint.', href: '/book' },
  { name: 'The Code Forge', desc: 'We build it. You own it. 100% custom. No drag-n-drop BS.', href: '/services/websites' },
];

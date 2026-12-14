export type LinkItem = {
  title: string
  url: string
  kind?: string
  appletUrl?: string
}
export type Topic = { title: string; description: string; icon: string; links: LinkItem[] }

export const sections: Record<string, Topic[]> = {
  vaardigheden: [
    { title: 'Rekenen met formules', description: 'Rekenvaardigheden die je bij natuurkunde en scheikunde gebruikt.', icon: 'ƒ', links: [] },
    { title: 'Formules omwerken', description: 'Leer een formule herschrijven zodat je een andere grootheid kunt berekenen.', icon: '↔', links: [] },
    { title: 'Eenheden omrekenen', description: 'Oefen met eenheden en voorvoegsels.', icon: '⇄', links: [] },
    { title: 'Grafieken lezen', description: 'Haal informatie uit grafieken en verbanden.', icon: '⌁', links: [] },
    { title: 'Onderzoeksvaardigheden', description: 'Van onderzoeksvraag tot conclusie.', icon: '⌕', links: [] }
  ],
  natuurkunde: [
    
{
  title: 'Elektriciteit',
  description: 'Stroom, spanning, weerstand en schakelingen.',
  icon: 'ϟ',
  links: [
    {
      title: 'Elektriciteit formuletrainer',
      url: 'https://claude.ai/public/artifacts/e43c1da6-b5aa-4cfc-a5a6-59fe824ab3f4',
      kind: 'Oefenen'
    },
    {
      title: 'Rekenen aan schakelingen',
      url: 'https://claude.ai/public/artifacts/ded9fb19-d45e-4c08-8858-58ade8d23e5e',
      kind: 'Interactief oefenen'
    },
    {
      title: 'Logisch redeneren – elektriciteit',
      url: 'https://claude.ai/public/artifacts/b5fbd8b1-c2c3-482b-9843-63737e4ca74b',
      kind: 'Oefenen'
    },
    {
      title: 'Vervangingsweerstand berekenen',
      url: 'https://denisekal.github.io/vervangingsweerstand/',
      kind: 'Rekenhulp'
    }
  ]
},

{
  title: 'Licht',
  description: 'Lichtstralen, lenzen, spiegels, het oog en brillen.',
  icon: '✧',
  links: [
    {
      title: 'Beelden construeren bij een bolle lens',
      url: '',
      kind: 'Interactieve applet',
      appletUrl: 'https://denisekal.github.io/kal-legt-uit/'
    },
    {
      title: 'Vlakke spiegel oefenen',
      url: '',
      kind: 'Interactieve applet',
      appletUrl: 'https://denisekal.github.io/Vlakke-spiegel/'
    },
{
  title: 'Licht formuletrainer',
  url: '',
  kind: 'Interactieve formuletrainer',
  appletUrl: 'https://denisekal.github.io/formuletrainerlicht/'
},
  ]
},
    { title: 'Radioactiviteit', description: 'Straling, halveringstijd en toepassingen.', icon: '☢', links: [] },
    { title: 'Heelal', description: 'Planeten, sterren en het ontstaan van het heelal.', icon: '✦', links: [] },
    { title: 'Beweging', description: 'Snelheid, afstand, tijd en beweging in grafieken.', icon: '➜', links: [] }
  ],
  scheikunde: [
    { title: 'Chemische reacties', description: 'Stoffen, reacties en reactievergelijkingen.', icon: '⚗', links: [] },
    { title: 'Chemische bindingen', description: 'Atomen, moleculen en bindingen.', icon: '⌬', links: [] },
    { title: 'Massa en energie', description: 'Behoud van massa en energie bij reacties.', icon: '◈', links: [{
  title: 'Elemententrainer',
  url: 'https://denisekal.github.io/elemental-master/',
  kind: 'applet'
}] }
  ]
}

export const sectionNames: Record<string, string> = {
  vaardigheden: 'Vaardigheden', natuurkunde: 'Natuurkunde', scheikunde: 'Scheikunde'
}

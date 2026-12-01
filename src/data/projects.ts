export interface Project {
  name: string
  kind: string
  description: string[]
  repo?: string
  website?: string
  releases?: string
}

export const projects: Project[] = [
  {
    name: 'Space Invaders',
    kind: 'Emulator',
    description: [
      'For my second emulator in 2013 I decided to implement the Intel 8080 CPU, which was used by Space Invaders',
      'OpenGL is used to draw the graphics',
      'For now it only works in macOS',
    ],
    repo: 'https://github.com/hugo19941994/SpaceInvaders-Emu',
  },
  {
    name: 'CHIP-8',
    kind: 'Emulator',
    description: [
      'A simple but usable CHIP-8 emulator',
      'SDL is used to draw the graphics',
      'Compiles in Windows and Linux with GTK 3',
    ],
    repo: 'https://github.com/hugo19941994/CHIP8-Emu',
  },
  {
    name: 'ovpn.io',
    kind: 'VPN service',
    description: ['Some classmates needed a VPN to bypass a firewall, so I decided to build a service for them.'],
    website: 'https://vpn.hugofs.com',
  },
  {
    name: 'CV-Parser',
    kind: 'University project',
    description: [
      'Third year university assignment',
      'Website platform to manage and search CV',
      'Written in python with NLTK, IBM Alchemy and regex rules to parse and extract useful information from CVs',
      'The search engine is powered by Elasticsearch',
      'Website built with Spring in Java',
    ],
    repo: 'https://github.com/hugo19941994/CV-Parser',
    website: 'https://cv-parser.hugofs.com',
  },
  {
    name: 'InfracCoche',
    kind: 'University research',
    description: ['Android app to detect infractions while driving', 'Uses OpenCV and k-NN to recognize traffic signs'],
    repo: 'https://github.com/hugo19941994/InfracCoche',
    releases: 'https://github.com/hugo19941994/InfracCoche/releases',
  },
  {
    name: 'Viaje Fácil',
    kind: 'University project',
    description: ['First year university assignment', 'Software to manage flights'],
    repo: 'https://github.com/hugo19941994/ViajeFacil',
    website: 'https://hugo19941994.github.io/ViajeFacil/',
    releases: 'https://github.com/hugo19941994/ViajeFacil/releases',
  },
]

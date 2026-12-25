// The "tas" page: me outside of work. Rewrite any of this in your own words.

export type Plant = { name: string; latin?: string; image: string };

// Illustrations live in public/tas/plants/.
export const plants: Plant[] = [
  { name: 'Monstera', latin: 'Monstera deliciosa', image: '/tas/plants/monstera.webp' },
  { name: 'Peace lily', latin: 'Spathiphyllum', image: '/tas/plants/peace-lily.webp' },
  { name: 'Maidenhair fern', latin: 'Adiantum', image: '/tas/plants/maidenhair-fern.webp' },
  { name: 'Calathea', latin: 'Goeppertia makoyana', image: '/tas/plants/calathea.webp' },
  { name: 'Black Gem haworthia', latin: 'Haworthia', image: '/tas/plants/haworthia.webp' },
];

// credit: needed for photos that aren't mine (shown under the full-size photo).
export type Photo = { src: string; alt: string; credit?: { text: string; href: string } };

// Each row can show up to 7 photos as a little scrapbook (files live in public/tas/photos/). Swap or remove freely.
export const interests: { label: string; text: string; photos?: Photo[] }[] = [
  {
    label: 'Outdoors',
    text: 'Whether it’s the garden, a park in the warmer months or somewhere new when travelling, I enjoy being outside. It usually ends in a lot of sky photos. I’m also into rollerblading.',
    photos: [
      { src: '/tas/photos/garden-flowers.webp', alt: 'Orange marigolds in a garden bed' },
      { src: '/tas/photos/red-canyon.webp', alt: 'The sun above a narrow gap between red canyon walls' },
      { src: '/tas/photos/road-sunset.webp', alt: 'An open road at sunset, seen through a car windscreen' },
      { src: '/tas/photos/river-leaves.webp', alt: 'A river rushing between thick green leaves' },
      { src: '/tas/photos/rocky-bay.webp', alt: 'A rocky bay with clear blue water and a ship on the horizon' },
      { src: '/tas/photos/orange-clouds.webp', alt: 'Thick orange clouds lit up at sunset' },
      { src: '/tas/photos/night-sky.webp', alt: 'A deep blue night sky with one bright point above the treeline' },
    ],
  },
  {
    label: 'Board games',
    text: 'Board games are a big love of mine, and my current favourites are Ticket to Ride and Skull.',
    photos: [
      { src: '/tas/photos/board-game-cafe.webp', alt: 'A colourful board game on a wooden table, next to an iced coffee and a hot drink' },
      {
        src: '/tas/photos/ticket-to-ride-box.webp',
        alt: 'The box cover of Ticket to Ride',
        credit: { text: 'Box art © Days of Wonder (image not mine)', href: 'https://www.daysofwonder.com/ticket-to-ride/' },
      },
      {
        src: '/tas/photos/skull-game.webp',
        alt: 'The skull and rose coasters from the game Skull, spread out on a wooden table',
        credit: { text: 'Photo: officialgamerules.org · Skull © Space Cowboys', href: 'https://officialgamerules.org' },
      },
    ],
  },
  {
    label: 'Calligraphy',
    text: 'I like blackletter calligraphy and other lettering styles such as graffiti, on whatever surface is around: paper, a whiteboard, the sand, even a bare floor.',
    photos: [
      { src: '/tas/photos/blackletter-geometric.webp', alt: 'The word "Geometric" in blackletter calligraphy on grid paper' },
      { src: '/tas/photos/tas-is-so-board.webp', alt: 'Graffiti lettering on a whiteboard reading "TAS is so board"' },
      { src: '/tas/photos/maths-graffiti.webp', alt: 'Graffiti-style "MATHS" surrounded by equations' },
      { src: '/tas/photos/blackletter-sand.webp', alt: 'Blackletter lettering drawn in the sand by the sea, next to a lemon-print rubber ring' },
      { src: '/tas/photos/blackletter-home.webp', alt: 'The word "home" in large blackletter on a bare floor' },
      { src: '/tas/photos/orchid-sketch.webp', alt: 'A pencil graffiti sketch of the word "ORCHID"' },
      { src: '/tas/photos/boo-ghost.webp', alt: 'A "BOO!" ghost drawing with cobwebs in a notebook' },
    ],
  },
];

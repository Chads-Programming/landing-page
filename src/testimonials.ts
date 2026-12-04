export interface Testimonial {
  text: string
  author: string
  role: string
  image: string
  /** Landed their first dev job through the community. */
  firstJob?: boolean
}

const testimonials: Testimonial[] = [
  {
    text: 'The collaborative projects helped me build a strong portfolio. This community is a game-changer for developers.',
    author: 'Daniele Sileoni',
    role: 'Freelance developer',
    image: 'https://avatars.githubusercontent.com/u/108042581?v=4',
  },
  {
    text: 'This community has been instrumental in my growth as a developer. The support and knowledge sharing is incredible.',
    author: 'Arturo Artaza',
    role: 'Full stack developer',
    image: 'https://avatars.githubusercontent.com/u/71021164?v=4',
  },
  {
    text: `Joining to this community, I have connected with amazing friends who guided me, helped improve my projects, and made me a better programmer. I wouldn't be where I am without them!`,
    author: 'Ian Espinillo',
    role: 'Software engineering student',
    image: '/ian.jpg',
  },
  {
    text: 'I found my first dev job through connections made in this community. The mentorship program is fantastic!',
    author: 'Pablo Bartolomé Gallardo',
    firstJob: true,
    role: 'Software Developer',
    image: 'https://avatars.githubusercontent.com/u/121761009?v=4',
  },
  {
    text: 'Thanks to chads programming, I built a network, gained confidence, and landed my first programming job through a connection. Community is everything!',
    author: 'Agustín Piriz',
    firstJob: true,
    role: 'Frontend developer',
    image: 'https://avatars.githubusercontent.com/u/56652199?v=4',
  },
  {
    text: 'Thanks to the community, I met top professionals who taught me everything I needed to ace my interviews. Their guidance helped me land my first serious programming job!',
    author: 'Marcial Fantini',
    firstJob: true,
    role: 'Software developer',
    image: '/marchu-dev.webp',
  },
]

export default testimonials

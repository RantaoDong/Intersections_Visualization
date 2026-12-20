import type concepts from './concepts.json'

export type Id = keyof typeof concepts
type Relation = {
  ids: [Id, Id]
  weight: number
  status: 'Discussion' | 'Open question'
  keywords: string
  explanation: string
  sources?: string[]
}

const relations: Relation[] = [
  {
    ids: ['ace', 'kink'],
    weight: 0.84,
    status: 'Discussion',
    keywords: 'Sensation & trust',
    explanation:
      'Kink can involve play, trust or sensation without sexual attraction.',
  },
  {
    ids: ['queer', 'feminism'],
    weight: 0.92,
    status: 'Discussion',
    keywords: 'Gender norms',
    explanation:
      'Both traditions question who gets to define acceptable gender roles.',
  },
  {
    ids: ['cs', 'art'],
    weight: 0.9,
    status: 'Discussion',
    keywords: 'Generative art',
    explanation:
      'Artists can write rules in code and let chance shape the resulting work.',
  },
  {
    ids: ['queer', 'identity'],
    weight: 0.79,
    status: 'Discussion',
    keywords: 'Self-definition',
    explanation:
      'Queer can name a shared identity while leaving room for individual meanings.',
  },
  {
    ids: ['queer', 'language'],
    weight: 0.63,
    status: 'Discussion',
    keywords: 'Reclamation',
    explanation:
      'Some speakers reclaim “queer” as a term of solidarity. Others still find it hurtful.',
  },
  {
    ids: ['queer', 'cinema'],
    weight: 0.48,
    status: 'Open question',
    keywords: 'Subtext',
    explanation:
      'How might a glance suggest a relationship that the script leaves unnamed?',
  },
  {
    ids: ['ace', 'intimacy'],
    weight: 0.89,
    status: 'Discussion',
    keywords: 'Closeness',
    explanation:
      'Emotional closeness and sexual attraction can be separate experiences.',
  },
  {
    ids: ['ace', 'desire'],
    weight: 0.69,
    status: 'Open question',
    keywords: 'Attraction',
    explanation:
      'Which forms of longing do we overlook when desire means only sex?',
  },
  {
    ids: ['kink', 'consent'],
    weight: 0.96,
    status: 'Discussion',
    keywords: 'Negotiation',
    explanation:
      'Partners can agree on boundaries and signals to pause or stop play.',
  },
  {
    ids: ['kink', 'power'],
    weight: 0.77,
    status: 'Discussion',
    keywords: 'Power exchange',
    explanation:
      'In consensual role play, people can negotiate who directs an activity.',
  },
  {
    ids: ['feminism', 'power'],
    weight: 0.88,
    status: 'Discussion',
    keywords: 'Agency',
    explanation:
      'Feminist analysis asks how gender shapes access to resources and decisions.',
  },
  {
    ids: ['adhd', 'neuro'],
    weight: 0.94,
    status: 'Discussion',
    keywords: 'Cognitive diversity',
    explanation:
      'A neurodiversity perspective considers ADHD in the context of human variation.',
  },
  {
    ids: ['adhd', 'creativity'],
    weight: 0.43,
    status: 'Open question',
    keywords: 'Attention',
    explanation:
      'How might shifting attention help or interrupt a creative process?',
  },
  {
    ids: ['cs', 'tech'],
    weight: 0.85,
    status: 'Discussion',
    keywords: 'Algorithms',
    explanation: 'A routing algorithm turns a map into directions on a phone.',
  },
  {
    ids: ['photo', 'perception'],
    weight: 0.72,
    status: 'Open question',
    keywords: 'Framing',
    explanation: 'How does cropping a photograph change what we notice first?',
  },
  {
    ids: ['cinema', 'photo'],
    weight: 0.81,
    status: 'Discussion',
    keywords: 'Light & time',
    explanation:
      'Both media use exposure time to freeze movement or let it blur.',
  },
  {
    ids: ['art', 'body'],
    weight: 0.59,
    status: 'Discussion',
    keywords: 'Performance',
    explanation:
      'In performance art, movement and physical presence can be the medium.',
  },
  {
    ids: ['art', 'creativity'],
    weight: 0.82,
    status: 'Open question',
    keywords: 'Constraints',
    explanation:
      'What becomes possible when an artist chooses just one material?',
  },
  {
    ids: ['art', 'perception'],
    weight: 0.7,
    status: 'Open question',
    keywords: 'Seeing',
    explanation:
      'How does a nearby color change the way a patch of gray appears?',
  },
  {
    ids: ['art', 'tech'],
    weight: 0.4,
    status: 'Open question',
    keywords: 'Tools',
    explanation:
      'Where do the defaults of a digital tool show up in the finished work?',
  },
]

export function findRelation(a: Id, b: Id) {
  return relations.find(({ ids }) => ids.includes(a) && ids.includes(b))
}

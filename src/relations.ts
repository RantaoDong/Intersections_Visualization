import type concepts from './concepts.json'

export type Id = keyof typeof concepts
type Relation = {
  ids: [Id, Id]
  weight: number
  lens: 'Assumptions' | 'Politics' | 'Forms'
  keywords: string
  explanation: string
  significance: string
  example: string
  sources?: string[]
}

const relations: Relation[] = [
  {
    ids: ['ace', 'kink'],
    weight: 0.96,
    lens: 'Assumptions',
    keywords: 'Sensation & trust',
    explanation:
      'An ace person might seek the pressure of rope without feeling sexual attraction.',
    significance:
      'Naming that difference helps partners negotiate touch and consent.',
    example: 'Nonsexual rope play',
  },
  {
    ids: ['queer', 'feminism'],
    weight: 0.94,
    lens: 'Politics',
    keywords: 'Coalition & dissent',
    explanation:
      'Lesbian feminists challenged the idea that women’s lives naturally revolve around men.',
    significance:
      'Their organizing raised a lasting question about who gets to speak for women.',
    example: 'Lesbian feminist organizing',
  },
  {
    ids: ['queer', 'cinema'],
    weight: 0.92,
    lens: 'Forms',
    keywords: 'Queer horror',
    explanation:
      'A film can invite us to identify with the monster that a town wants to destroy.',
    significance:
      'The fear shifts from being different to what the town does to outsiders.',
    example: 'Queer readings of monster films',
  },
  {
    ids: ['cs', 'art'],
    weight: 0.95,
    lens: 'Forms',
    keywords: 'Generative art',
    explanation:
      'An artist writes rules for a drawing that changes each time the code runs.',
    significance:
      'The artist can compose a range of possibilities in a single work.',
    example: 'Creative coding',
  },
  {
    ids: ['cs', 'neuro'],
    weight: 0.88,
    lens: 'Forms',
    keywords: 'Inclusive design',
    explanation:
      'Neurodivergent collaborators can design tools that let readers hide motion or filter noise.',
    significance: 'Readers decide which signals deserve their attention.',
    example: 'Customizable reading modes',
  },
  {
    ids: ['disability', 'care'],
    weight: 0.91,
    lens: 'Politics',
    keywords: 'Who decides?',
    explanation:
      'A disabled person can direct their own care while relying on others for daily tasks.',
    significance:
      'Control over a schedule can mean the freedom to work, date or travel.',
    example: 'Self-directed personal assistance',
  },
  {
    ids: ['disability', 'cinema'],
    weight: 0.81,
    lens: 'Forms',
    keywords: 'Sound in words',
    explanation:
      'Captions can give an unseen sound a place, a rhythm and a voice on screen.',
    significance:
      'Deaf audiences can encounter suspense at the same moment as hearing viewers.',
    example: 'Creative captioning',
  },
  {
    ids: ['disability', 'art'],
    weight: 0.84,
    lens: 'Forms',
    keywords: 'Touch & description',
    explanation:
      'An artist can compose a spoken description as a second voice inside a performance.',
    significance: 'Access becomes part of the work that everyone encounters.',
    example: 'Integrated audio description',
  },
  {
    ids: ['disability', 'education'],
    weight: 0.78,
    lens: 'Politics',
    keywords: 'Time & access',
    explanation:
      'A timed exam may test writing speed alongside knowledge of a subject.',
    significance:
      'Separating the two gives more students a way to show what they know.',
    example: 'Flexible assessment',
  },
  {
    ids: ['disability', 'neuro'],
    weight: 0.89,
    lens: 'Assumptions',
    keywords: 'Difference & support',
    explanation:
      'Someone can value being autistic and still need substantial daily support.',
    significance:
      'Pride in an identity should never cost someone access to care.',
    example: 'Autistic self-advocacy',
  },
  {
    ids: ['disability', 'ecology'],
    weight: 0.68,
    lens: 'Politics',
    keywords: 'Climate access',
    explanation:
      'An evacuation plan that assumes everyone can drive leaves some residents stranded.',
    significance: 'Disabled residents can identify gaps before an emergency.',
    example: 'Accessible disaster planning',
  },
  {
    ids: ['disability', 'cs'],
    weight: 0.8,
    lens: 'Forms',
    keywords: 'Interfaces by ear',
    explanation:
      'A screen reader turns a page of visual headings into a list a listener can navigate.',
    significance:
      'How a programmer marks up a title changes who can skim a page.',
    example: 'Semantic web design',
  },
  {
    ids: ['neuro', 'education'],
    weight: 0.9,
    lens: 'Assumptions',
    keywords: 'Listening in motion',
    explanation:
      'A student who looks away or moves during a lesson may be listening closely.',
    significance:
      'Requiring stillness can take attention away from the lesson.',
    example: 'Movement-friendly classrooms',
  },
  {
    ids: ['neuro', 'cinema'],
    weight: 0.63,
    lens: 'Forms',
    keywords: 'Sensory access',
    explanation:
      'A cinema can soften sudden sounds and leave the lights low during a screening.',
    significance:
      'Changing the room can open up a shared experience to more viewers.',
    example: 'Relaxed screenings',
  },
  {
    ids: ['queer', 'care'],
    weight: 0.85,
    lens: 'Politics',
    keywords: 'Chosen family',
    explanation:
      'Friends and ex-partners may share the work of caring for a sick loved one.',
    significance:
      'Hospital rules about kinship can exclude the people closest to a patient.',
    example: 'Chosen-family care networks',
  },
  {
    ids: ['queer', 'photo'],
    weight: 0.83,
    lens: 'Politics',
    keywords: 'Visibility & risk',
    explanation:
      'A Pride photograph can preserve a public history and expose someone who is not out.',
    significance:
      'Who controls the archive matters long after the shutter closes.',
    example: 'Community-led archives',
  },
  {
    ids: ['queer', 'gender'],
    weight: 0.77,
    lens: 'Assumptions',
    keywords: 'Dress & desire',
    explanation:
      'A person’s clothing can play with gender without telling us whom they desire.',
    significance:
      'Reading attraction from appearance can erase how people describe themselves.',
    example: 'Gender play in drag',
  },
  {
    ids: ['queer', 'ecology'],
    weight: 0.64,
    lens: 'Politics',
    keywords: 'Appeals to nature',
    explanation:
      'Queer ecology asks why people invoke animal behavior to police human relationships.',
    significance:
      'What other species do cannot settle how people ought to live.',
    example: 'Queer ecology',
  },
  {
    ids: ['ace', 'cinema'],
    weight: 0.74,
    lens: 'Assumptions',
    keywords: 'Beyond the kiss',
    explanation:
      'A film can follow an ace character building a life with a friend.',
    significance:
      'What changes when the story treats their commitment as its happy ending?',
    example: 'Queerplatonic storytelling',
  },
  {
    ids: ['ace', 'queer'],
    weight: 0.8,
    lens: 'Politics',
    keywords: 'Who belongs?',
    explanation: 'Some ace people claim a queer identity. Others do not.',
    significance:
      'Making attraction a test of belonging can shut ace people out of queer spaces.',
    example: 'Ace-inclusive organizing',
  },
  {
    ids: ['ace', 'education'],
    weight: 0.71,
    lens: 'Assumptions',
    keywords: 'Room for refusal',
    explanation:
      'A lesson on attraction can leave space for students who never experience it.',
    significance:
      'Students need ways to describe themselves without being told to wait or change.',
    example: 'Ace-inclusive sex education',
  },
  {
    ids: ['kink', 'feminism'],
    weight: 0.79,
    lens: 'Politics',
    keywords: 'Roles & agency',
    explanation:
      'Feminists have debated whether chosen submission repeats or unsettles gender hierarchies.',
    significance:
      'A role alone tells us little about who sets the terms of a scene.',
    example: 'Feminist debates on BDSM',
  },
  {
    ids: ['kink', 'care'],
    weight: 0.73,
    lens: 'Assumptions',
    keywords: 'Aftercare',
    explanation:
      'Partners might plan quiet time, water or a check-in after intense play.',
    significance:
      'Care can shape a scene even when tenderness is hard to see from outside.',
    example: 'Negotiated aftercare',
  },
  {
    ids: ['kink', 'gender'],
    weight: 0.58,
    lens: 'Assumptions',
    keywords: 'Roles in play',
    explanation:
      'Partners can trade places as the person giving or following instructions.',
    significance:
      'Trying both roles can unsettle expectations about who leads based on gender.',
    example: 'Switching',
  },
  {
    ids: ['feminism', 'ecology'],
    weight: 0.85,
    lens: 'Politics',
    keywords: 'Land & labor',
    explanation:
      'Ecofeminists ask who walks farther for water when a local river becomes polluted.',
    significance:
      'Counting unpaid work reveals a cost that a cleanup budget can miss.',
    example: 'Ecofeminism',
  },
  {
    ids: ['feminism', 'cinema'],
    weight: 0.82,
    lens: 'Politics',
    keywords: 'The gaze',
    explanation:
      'Feminist film critics ask whose eyes the camera invites us to look through.',
    significance:
      'A shift in viewpoint can turn the person being watched into the storyteller.',
    example: 'Feminist film criticism',
  },
  {
    ids: ['feminism', 'care'],
    weight: 0.92,
    lens: 'Politics',
    keywords: 'Invisible labor',
    explanation:
      'Cooking, cleaning and raising children sustain paid work yet often go unpaid.',
    significance:
      'Counting those hours changes the picture of who supports a household.',
    example: 'Wages for Housework',
  },
  {
    ids: ['feminism', 'gender'],
    weight: 0.78,
    lens: 'Politics',
    keywords: 'Equal for whom?',
    explanation:
      'A parental leave policy can assume that every primary caregiver is a mother.',
    significance:
      'That assumption shapes who can afford to stay home with a child.',
    example: 'Gender-neutral family leave',
  },
  {
    ids: ['photo', 'ecology'],
    weight: 0.72,
    lens: 'Forms',
    keywords: 'Witnessing change',
    explanation:
      'Photographers return to the same viewpoint over years to record a retreating glacier.',
    significance:
      'Side by side, the images make slow change visible at a glance.',
    example: 'Repeat photography',
  },
  {
    ids: ['photo', 'art'],
    weight: 0.66,
    lens: 'Forms',
    keywords: 'Cut & reassemble',
    explanation:
      'An artist can splice a news photograph into an advertisement.',
    significance:
      'The collision can expose what each image leaves outside its frame.',
    example: 'Photomontage',
  },
  {
    ids: ['photo', 'cs'],
    weight: 0.76,
    lens: 'Forms',
    keywords: 'Many exposures',
    explanation:
      'A phone can align and blend several exposures into one night photograph.',
    significance:
      'The finished image records a span of time that looks like a single instant.',
    example: 'Computational photography',
  },
  {
    ids: ['art', 'ecology'],
    weight: 0.79,
    lens: 'Forms',
    keywords: 'Living materials',
    explanation:
      'An artist can plant a garden that changes as local pollinators visit it.',
    significance:
      'Keeping the work alive gives its audience a role in tending a habitat.',
    example: 'Ecological art',
  },
  {
    ids: ['gender', 'cs'],
    weight: 0.7,
    lens: 'Politics',
    keywords: 'Required fields',
    explanation:
      'A database that accepts only two gender values forces some users to enter false data.',
    significance:
      'A design choice can quietly distort every report built from those records.',
    example: 'Inclusive data modeling',
  },
  {
    ids: ['care', 'education'],
    weight: 0.61,
    lens: 'Politics',
    keywords: 'Time to learn',
    explanation:
      'A student caring for a sibling may miss a class that meets at pickup time.',
    significance:
      'Flexible attendance can keep family responsibilities from ending a degree.',
    example: 'Support for student caregivers',
  },
]

export function findRelation(a: Id, b: Id) {
  return relations.find(({ ids }) => ids.includes(a) && ids.includes(b))
}

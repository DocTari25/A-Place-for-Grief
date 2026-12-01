import type {EducationTopic} from '../types/grief';

export const EDUCATION_TOPICS: EducationTopic[] = [
  {
    id: 'understanding',
    tabLabel: 'Understanding Loss, Grief and Bereavement',
    heading: 'Loss touches more than one part of life.',
    paragraphs: [
      {
        text: 'Grief is a response to loss; bereavement refers to the experience of having someone die. Grief can also accompany changes in health, relationships, home, work, safety, or an imagined future. Feelings, thoughts, bodily sensations, behavior, relationships, and beliefs may all shift.',
      },
    ],
    bullets: [
      {
        text: 'Sadness, relief, anger, numbness, gratitude, and uncertainty can coexist.',
      },
      {
        text: 'Culture, faith, history, circumstances of the loss, and access to support shape each experience.',
      },
      {
        text: 'There is no required order of emotions and no universal deadline for healing.',
      },
    ],
    note: 'A difficult day is not proof that you are “back at the beginning.” Seek assessment when distress is persistent, severe, or makes daily life hard to sustain.',
    exampleAndTakeaway:
      'Example: one person may feel tearful in public while another feels flat at work and weeps privately. Neither response alone tells us how much they loved.',
    startHere:
      'name one change you notice in your body, one in your daily routine, and one source of support. If symptoms are severe or unsafe, ask for professional help rather than waiting for a ‘stage’ to pass.',
  },
  {
    id: 'models',
    tabLabel: 'Models and Tasks of Grief',
    heading: 'Maps can guide without dictating a route.',
    paragraphs: [
      {
        text: 'Worden’s tasks of mourning describe possible work in grief: accepting the reality of a loss, processing its pain, adjusting to a changed world, and finding an enduring connection while continuing life. They are not a checklist or sequence everyone must follow.',
      },
      {
        text: 'Stroebe and Schut’s dual-process model describes movement between loss-oriented attention—remembering, longing, feeling—and restoration-oriented attention—new roles, practical tasks, and respite. Moving back and forth can be natural; neither side should be forced.',
      },
    ],
    note: 'Ask “What needs attention today?” rather than “What stage should I be in?”',
    exampleAndTakeaway:
      "Example: you might spend ten minutes looking at a photo, then turn to paying a bill. Worden's tasks and the dual-process model are descriptive frameworks, not tests or treatments.",
    startHere:
      'choose a short loss-focused window and a short restoration-focused task today; switch or stop if either becomes too much. Notice what each offers without scoring your progress.',
  },
  {
    id: 'approaches',
    tabLabel: 'Evidence-Informed Counseling Approaches',
    heading: 'Different kinds of help serve different needs.',
    paragraphs: [
      {
        lead: 'Studied clinical treatments:',
        text: 'Grief-focused cognitive behavioral therapy (CBT) and prolonged grief therapy are structured approaches a trained clinician may consider, particularly when grief remains intense and disabling. Assessment helps determine whether one is appropriate. Trauma-focused or other mental health treatment may be needed when trauma, depression, or another condition is prominent.',
      },
      {
        lead: 'Bereavement-focused support:',
        text: 'A trained bereavement counselor can offer education, supportive counseling, grief processing, coping plans, remembrance, communication tools, meaning and legacy work, and connection to community or spiritual resources when welcome. These are not diagnosis or psychotherapy, and they are not interchangeable with clinical treatment or a guarantee of recovery.',
      },
      {
        text: 'Alan Wolfelt’s companioning emphasizes listening and walking alongside a mourner rather than fixing them. A mourner-centered approach asks what this person needs in their own context.',
      },
    ],
    note: 'A qualified professional can help weigh options, preferences, culture, access, and safety.',
    exampleAndTakeaway:
      'Example: a trained bereavement counselor can offer supportive counseling, education, remembrance, coping planning, and practical reflection; a licensed clinician may assess whether structured grief-focused CBT, prolonged grief therapy, or trauma-informed treatment fits persistent impairment. Clinical assessment and treatment are distinct from supportive bereavement counseling.',
    startHere:
      'write down what is hardest, how long it has affected functioning, and what support you prefer. Discuss bereavement support with a trained bereavement counselor; if clinical assessment is indicated, ask a licensed provider how an approach fits your goals and cultural context.',
  },
  {
    id: 'coping',
    tabLabel: 'Coping and Daily Life',
    heading: 'Small options for an ordinary, difficult day.',
    paragraphs: [],
    bullets: [
      {
        lead: 'Regulate:',
        text: 'Feel your feet on the floor, name what you can see, or slow an exhale. Stop if an exercise makes you feel worse.',
      },
      {
        lead: 'Oscillate:',
        text: 'Spend time with a memory, then make room for a meal, errand, rest, or another restorative activity.',
      },
      {
        lead: 'Support basics:',
        text: 'Keep water, simple food, sleep opportunities, movement, and reminders within reach without demanding perfection.',
      },
      {
        lead: 'Connect:',
        text: 'Ask one safe person for something specific, such as a check-in or help with a task.',
      },
      {
        lead: 'Remember and reflect:',
        text: 'Try a ritual, photo, letter, journal entry, prayer, quiet reflection, or creative practice if it fits your values.',
      },
      {
        lead: 'Plan ahead:',
        text: 'For anniversaries or triggers, decide who to contact and which plans can be changed.',
      },
    ],
    note: 'Self-compassion counts. You may choose a different option—or none—on another day.',
    exampleAndTakeaway:
      'Example: when a reminder hits at work, feel your feet, lengthen your exhale if comfortable, name the feeling, and take a five-minute break. Later, choose one meal or manageable task. Grounding is optional, not a cure.',
    startHere:
      'set a water and meal reminder; pick one necessary task; send one specific request for help. If a date is approaching, identify a ritual and a person to call.',
  },
  {
    id: 'meaning',
    tabLabel: 'Meaning, Identity, Dignity and Legacy',
    heading: 'A connection can continue as life changes.',
    paragraphs: [
      {
        text: 'David Kessler’s meaning-making work invites people to consider how love, values, and purpose may live alongside loss; it does not require finding a reason for what happened. Identity questions such as “Who am I now?” deserve patience, not a rushed answer. A memory practice, chosen ritual, act of service, or recorded story may help some people honor a continuing bond.',
      },
      {
        text: 'Chochinov’s dignity therapy is a structured intervention developed primarily for people facing serious illness, often involving reflection and a legacy document. Its themes may inspire conversations about dignity and legacy, but it is not a universal grief treatment. C.S. Lewis’s writing about his own grief can offer reflective companionship; personal literature is not clinical evidence.',
      },
    ],
    note: 'Consider: “What do I want to carry forward?” It is equally valid not to know yet.',
    exampleAndTakeaway:
      'Example: recording a favorite saying or cooking a familiar meal can honor connection without requiring a lesson from loss. Meaning may be absent or changing, and that is allowed.',
    startHere:
      'write one value you want to protect and one story you may wish to keep. Share it only if you want. Dignity therapy is a clinician-delivered serious-illness intervention, not a general bereavement treatment; Lewis offers literature, not clinical evidence.',
  },
  {
    id: 'brain',
    tabLabel: 'The Grieving Brain and Attachment',
    heading: 'Attachment helps explain why absence can feel unreal.',
    paragraphs: [
      {
        text: 'Mary-Frances O’Connor’s work explores grief through attachment and learning: after someone important dies, the brain must gradually reconcile deeply learned expectations of their presence with the reality of their absence. This can help make sense of searching, yearning, and moments of disbelief. It does not mean every reaction has one simple neurological explanation.',
      },
      {
        text: 'Stress and disrupted sleep may also affect attention and memory. Use reminders, reduce unnecessary decisions, and seek medical advice for sudden, severe, worsening, or otherwise concerning cognitive or physical changes.',
      },
    ],
    exampleAndTakeaway:
      "Example: reaching for a phone to tell someone news can reflect a learned expectation of their presence, not a failure to accept reality. O'Connor's attachment research offers one lens, not a complete explanation of every experience.",
    startHere:
      'use a note or reminder for one task and reduce one avoidable decision. If confusion is sudden, severe, or worsening, seek medical assessment.',
  },
  {
    id: 'families',
    tabLabel: 'Supporting Children, Families and Communities',
    heading: 'Support starts with listening.',
    paragraphs: [
      {
        text: 'Children may revisit the same questions as their understanding develops; teens and adults may show grief differently from one another. Use clear, age-appropriate language, invite questions, maintain dependable routines where possible, and let young people choose whether and how to participate in remembrance.',
      },
      {
        text: 'Families and communities can offer concrete help: “I can bring dinner on Thursday” is often easier to answer than “Let me know if you need anything.” Ask what customs, faith practices, names, and relationships matter to the person. Respect a mourner’s privacy and avoid comparing losses or requiring a particular response.',
      },
    ],
    note: 'Seek a child or adolescent specialist when a young person’s distress or functioning changes substantially, or when safety is a concern.',
    exampleAndTakeaway:
      'Example: a child may play minutes after hearing sad news and ask the same question later; a teen may prefer a trusted adult outside the household. Caregivers, chosen family and community members may grieve differently.',
    startHere:
      'ask one open question, offer a truthful age-appropriate answer, preserve one routine, and offer one practical choice. Seek specialist help for major changes in functioning or safety concerns.',
  },
  {
    id: 'resources',
    tabLabel: 'Resources and Further Support',
    heading: 'Keep a few doors to support open.',
    paragraphs: [
      {
        lead: 'Further reading and frameworks:',
        text: 'J. William Worden’s tasks of mourning; Margaret Stroebe and Henk Schut’s dual-process model; David Kessler on meaning; Alan Wolfelt on companioning; Mary-Frances O’Connor on attachment, learning, and the grieving brain; Harvey Chochinov on dignity therapy in serious illness; and C.S. Lewis’s personal reflections on grief. These sources serve different purposes; literary reflection is not clinical research.',
      },
    ],
    bullets: [
      {
        lead: 'HOPE Bereavement Care & Legacy Consulting, Inc.:',
        text: '',
        link: {
          label: 'Visit the HOPE website',
          href: 'https://hopeblc.com/',
          external: true,
        },
      },
      {
        lead: 'Personal support:',
        text: 'A trained bereavement counselor can be a starting point for supportive grief counseling and education. A primary care clinician, licensed mental health provider, trusted spiritual leader, culturally responsive community resource, or peer group may also be helpful depending on your needs.',
      },
      {
        lead: 'Urgent support:',
        text: 'For immediate danger or inability to stay safe, call local emergency services or go to an emergency department. In the U.S. or Canada, call or text',
        link: {
          label: '988',
          href: 'tel:988',
          external: false,
        },
      },
    ],
    exampleAndTakeaway:
      'Example: if isolation is the main concern, ask about a peer group; if sleep or physical symptoms are severe, start with a medical provider; if traumatic reminders disrupt daily life, seek trauma-informed assessment.',
    startHere:
      "save one trusted person's number, identify a local professional or community resource, and write down your nearest urgent-care option. For immediate danger use emergency services; U.S. and Canada: 988. What the evidence can and cannot tell us: studied treatments help some people with specific needs, but research does not predict an individual's path or make every named framework a treatment.",
  },
];

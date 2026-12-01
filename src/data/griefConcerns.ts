import type {ConcernFilterGroup, GriefCategory, GriefConcern} from '../types/grief';

interface RawConcernTuple {
  title: string;
  summary: string;
  immediateCare: string;
  professionalGuidance: string;
  keywords: string;
}

interface RawCategory {
  category: string;
  filterGroup: Exclude<ConcernFilterGroup, 'all'>;
  items: RawConcernTuple[];
}

const RAW_CATEGORIES: RawCategory[] = [
  {
    category: 'Emotional concerns',
    filterGroup: 'emotions',
    items: [
      {
        title: 'Overwhelming sadness',
        summary: 'Crying, heaviness, longing, or waves that interrupt the day.',
        immediateCare:
          'Name what you miss with someone safe; allow short breaks, grounding, and manageable sources of care.',
        professionalGuidance:
          'Seek a counselor if sadness feels unmanageable or daily life is hard to sustain. Seek urgent help if you cannot stay safe.',
        keywords: 'crying heartbroken yearning',
      },
      {
        title: 'Numbness or disbelief',
        summary: 'Feeling detached, unreal, or surprised that you feel little.',
        immediateCare:
          'Let your response be what it is; try gentle sensory grounding and do not force emotion or detailed retelling.',
        professionalGuidance:
          'Speak with a professional if detachment persists, frightens you, or affects functioning or safety.',
        keywords: 'shock empty dissociation',
      },
      {
        title: 'Anger, guilt, or regret',
        summary: 'Resentment, self-blame, or repeated “if only” thoughts.',
        immediateCare:
          'Pause before difficult conversations; examine decisions in the context of what you knew then; consider an unsent letter.',
        professionalGuidance:
          'Get support if anger feels unsafe or guilt becomes intensely self-punishing. Seek urgent help for thoughts of self-harm.',
        keywords: 'rage shame remorse',
      },
    ],
  },
  {
    category: 'Cognitive concerns',
    filterGroup: 'body-mind',
    items: [
      {
        title: 'Brain fog and difficult decisions',
        summary: 'Forgetfulness, poor focus, or trouble following conversations.',
        immediateCare:
          'Use notes and reminders; make fewer decisions at once; ask someone to share practical tasks.',
        professionalGuidance:
          'Seek medical advice for sudden, severe, worsening, or concerning changes.',
        keywords: 'memory concentration confused',
      },
      {
        title: 'Anxiety and fear of more loss',
        summary: 'Racing thoughts, checking, or feeling constantly on alert.',
        immediateCare:
          'Ground in the present; identify what is within your control; discuss persistent reassurance-seeking with a professional.',
        professionalGuidance:
          'Seek professional care when anxiety or panic limits life; get medical care for new or concerning physical symptoms.',
        keywords: 'worry panic hypervigilance',
      },
    ],
  },
  {
    category: 'Physical concerns',
    filterGroup: 'body-mind',
    items: [
      {
        title: 'Sleep disruption and fatigue',
        summary: 'Trouble sleeping, vivid dreams, or exhaustion.',
        immediateCare:
          'Try a gentle wind-down routine and rest opportunities without pressure; ask for help with nighttime care or tasks.',
        professionalGuidance:
          'Contact a healthcare professional when sleep loss is persistent, severe, or affects health or safety.',
        keywords: 'insomnia nightmares tired',
      },
      {
        title: 'Appetite and body strain',
        summary: 'Changes in eating, tension, headaches, or stomach discomfort.',
        immediateCare:
          'Keep simple food and water available; choose accessible movement or rest and notice needs without judgment.',
        professionalGuidance:
          'Seek medical advice for persistent, severe, or new symptoms, or difficulty eating or drinking enough.',
        keywords: 'pain nausea body',
      },
    ],
  },
  {
    category: 'Behavioral and daily-life concerns',
    filterGroup: 'daily-life',
    items: [
      {
        title: 'Work, school, and everyday demands',
        summary: 'Deadlines and routines can feel out of step with loss.',
        immediateCare:
          'Set a short priority list; ask about adjustments or leave where available; plan for difficult moments.',
        professionalGuidance:
          'Seek professional support if daily functioning remains significantly impaired.',
        keywords: 'job study routine',
      },
      {
        title: 'Anniversaries and reminders',
        summary: 'Dates, places, sounds, or scents bring grief close again.',
        immediateCare:
          'Plan flexible rituals and support; use grounding when surprised; give yourself permission to change plans.',
        professionalGuidance:
          'Seek trauma-informed help if reminders bring severe distress or markedly disrupt life.',
        keywords: 'birthday holiday trigger',
      },
    ],
  },
  {
    category: 'Relational concerns',
    filterGroup: 'relationships',
    items: [
      {
        title: 'Isolation and withdrawal',
        summary: 'Solitude feels needed, yet connection may feel far away.',
        immediateCare:
          'Identify one safe person and make a specific, low-pressure request; balance company with time alone.',
        professionalGuidance:
          'Seek help if isolation deepens, especially alongside hopelessness or safety concerns.',
        keywords: 'lonely friends',
      },
      {
        title: 'Family tension and different grief styles',
        summary: 'People close to each other may need different things.',
        immediateCare:
          'Use “I” statements and brief check-ins; divide practical responsibilities; consider family counseling if useful.',
        professionalGuidance:
          'Seek outside support if conflict becomes coercive, threatening, or unsafe.',
        keywords: 'partner conflict communication',
      },
    ],
  },
  {
    category: 'Spiritual or existential concerns',
    filterGroup: 'meaning-loss',
    items: [
      {
        title: 'Faith, purpose, and unanswered questions',
        summary: 'Beliefs about fairness, meaning, or spirituality may change.',
        immediateCare:
          'Explore questions without requiring certainty; seek a trusted spiritual, secular, or community companion who respects your choices.',
        professionalGuidance:
          'Consider counseling when distress becomes overwhelming or persistently impairs life.',
        keywords: 'god religion meaning',
      },
    ],
  },
  {
    category: 'Cultural concerns',
    filterGroup: 'meaning-loss',
    items: [
      {
        title: 'Traditions and community expectations',
        summary: 'A mourning custom may comfort, constrain, or both.',
        immediateCare:
          'Choose practices that fit your values where possible; discuss adaptations with trusted people; seek culturally responsive support.',
        professionalGuidance:
          'Reach out for help if expectations leave you isolated, pressured, or unsafe.',
        keywords: 'culture funeral ritual',
      },
    ],
  },
  {
    category: 'Developmental concerns',
    filterGroup: 'relationships',
    items: [
      {
        title: 'Children and teens grieving',
        summary: 'Questions, play, clinginess, mood, or school changes may communicate grief.',
        immediateCare:
          'Use honest age-appropriate language, repeat answers patiently, and offer routines, choices, and remembrance.',
        professionalGuidance:
          'Seek a child grief specialist for persistent distress, major changes in functioning, or safety concerns.',
        keywords: 'child teenager school',
      },
      {
        title: 'Older adulthood and changing networks',
        summary: 'Several losses, health changes, or reduced day-to-day contact may overlap.',
        immediateCare:
          'Honor life stories and autonomy; make connection and practical help accessible.',
        professionalGuidance:
          'Seek health and social support when isolation or physical needs become concerning.',
        keywords: 'senior aging',
      },
    ],
  },
  {
    category: 'Traumatic loss',
    filterGroup: 'safety',
    items: [
      {
        title: 'Sudden or traumatic loss',
        summary:
          'Intrusive images, avoidance, heightened alertness, or feeling unsafe may accompany grief.',
        immediateCare:
          'Prioritize choice and stabilization; do not force retelling; consider trauma-informed grief care.',
        professionalGuidance:
          'Seek trauma-informed professional care for persistent trauma symptoms; seek urgent support if you cannot stay safe.',
        keywords: 'accident violence flashbacks suicide death',
      },
    ],
  },
  {
    category: 'Anticipatory, ambiguous, or disenfranchised loss',
    filterGroup: 'meaning-loss',
    items: [
      {
        title: 'Anticipatory grief',
        summary: 'You may mourn changes or a possible loss before it happens.',
        immediateCare:
          'Name what has already changed; make room for hope and fear; ask for caregiver or practical support.',
        professionalGuidance:
          'Seek counseling or caregiver support when the strain feels too heavy to manage alone.',
        keywords: 'before death illness caregiver',
      },
      {
        title: 'Ambiguous loss',
        summary:
          'Someone may be absent yet psychologically present, or present yet profoundly changed.',
        immediateCare:
          'Allow uncertainty without demanding closure; honor what matters now; create flexible rituals.',
        professionalGuidance:
          'Seek specialized support when uncertainty overwhelms daily life or safety.',
        keywords: 'missing estrangement dementia',
      },
      {
        title: 'Disenfranchised or non-death grief',
        summary: 'A loss may be minimized, hidden, or not recognized by others.',
        immediateCare:
          'Affirm that your loss matters; choose affirming people and private or shared remembrance on your terms.',
        professionalGuidance:
          'A culturally responsive counselor or peer group may help when your environment is dismissive or unsafe.',
        keywords: 'unrecognized pet miscarriage divorce job',
      },
    ],
  },
  {
    category: 'Prolonged or complicated grief',
    filterGroup: 'emotions',
    items: [
      {
        title: 'Grief that remains deeply disruptive',
        summary: 'Intense yearning or difficulty engaging in life may persist over time.',
        immediateCare:
          'Describe what feels blocked with a trained bereavement counselor; consider an assessment by a licensed clinician when impairment continues, without imposing a deadline.',
        professionalGuidance:
          'Persistent impairment deserves professional attention. A licensed clinician can assess prolonged grief and related conditions.',
        keywords: 'stuck complicated yearning',
      },
    ],
  },
  {
    category: 'Identity and meaning',
    filterGroup: 'meaning-loss',
    items: [
      {
        title: 'Who am I after this loss?',
        summary: 'Roles and a sense of self may feel unfamiliar.',
        immediateCare:
          'Name what remains important; explore values and chosen roles slowly; record stories or memories if welcome.',
        professionalGuidance:
          'Seek counseling if identity changes feel frightening, isolating, or persistently impairing.',
        keywords: 'identity widow role legacy',
      },
      {
        title: 'Remembering while living',
        summary: 'Joy may feel disloyal, or remembrance may feel difficult.',
        immediateCare:
          'Try a personal ritual, story, object, or act of service; allow sorrow and moments of joy to coexist.',
        professionalGuidance:
          'Seek help if avoiding reminders substantially limits life or remembering feels unbearable.',
        keywords: 'memory moving on',
      },
    ],
  },
  {
    category: 'Caregiver and family concerns',
    filterGroup: 'relationships',
    items: [
      {
        title: 'Caregiver exhaustion',
        summary: 'After caregiving, depletion and relief may accompany grief.',
        immediateCare:
          'Validate mixed feelings; prioritize recovery and practical help; explore life beyond the caregiving role at your pace.',
        professionalGuidance:
          'Seek healthcare or counseling support for serious exhaustion, depression, or impaired functioning.',
        keywords: 'burnout caring relief',
      },
      {
        title: 'Supporting someone who grieves',
        summary: 'It can be hard to know what to say or offer.',
        immediateCare:
          'Listen without comparison; offer specific help; keep checking in after the first weeks; follow their lead.',
        professionalGuidance:
          'If someone mentions suicide or immediate danger, help them reach crisis or emergency support now.',
        keywords: 'friend support loved one',
      },
    ],
  },
  {
    category: 'Safety and referral concerns',
    filterGroup: 'safety',
    items: [
      {
        title: 'Depression or severe impairment',
        summary:
          'Low mood, loss of interest, worthlessness, or difficulty meeting basic needs deserve attention.',
        immediateCare:
          'Speak openly with a qualified professional; ask a trusted person for help connecting with care.',
        professionalGuidance:
          'Seek professional assessment when symptoms persist or impair life; seek immediate help if you might harm yourself.',
        keywords: 'hopeless depressed',
      },
      {
        title: 'Alcohol or other substance-use risk',
        summary: 'Using more often or experiencing consequences may signal a need for support.',
        immediateCare:
          'Notice when urges arise; make a safer coping plan with a professional or trusted person; seek help without shame.',
        professionalGuidance:
          'Get medical advice for withdrawal or dependence; seek urgent care for overdose or immediate danger.',
        keywords: 'drinking drugs dependence',
      },
      {
        title: 'Thoughts of suicide or inability to stay safe',
        summary:
          'Thoughts of dying, making plans, or feeling unable to stay safe need immediate attention.',
        immediateCare:
          'Tell someone you trust now; stay with another person if possible and put distance between yourself and means of harm.',
        professionalGuidance:
          'Call your local emergency number or go to an emergency department. In the U.S. or Canada, call or text 988.',
        keywords: 'self harm suicidal crisis emergency',
      },
    ],
  },
];

const DEPTH_BY_TITLE: Record<string, [string, string, string]> = {
  'Overwhelming sadness': [
    'Longing can arrive in waves when an everyday cue recalls what has changed. Tears or no tears are both possible; traditions differ in how openly sorrow is expressed.',
    'Today: name and rate the feeling from 0–10; put both feet down and exhale slowly for one minute; drink water and eat something easy; text one safe person, ‘Could you check in tonight?’',
    'What do I most wish someone understood about this sadness?',
  ],
  'Numbness or disbelief': [
    'Shock and overload can make a loss feel unreal or emotions distant. This is not proof you did not care; persistent detachment, especially after trauma, merits assessment.',
    'Today: name five things you see; feel a chair supporting you; note one fact you know and one feeling you cannot yet name; choose one simple meal or rest period. Stop grounding if it increases distress.',
    'When does distance feel protective, and when does it feel frightening?',
  ],
  'Anger, guilt, or regret': [
    'Anger may point to unfairness or unmet needs; guilt can grow from hindsight, responsibility, or love. ‘If only’ thoughts are not proof you could have changed the outcome; some harms still need honest repair.',
    'Today: rate anger or guilt 0–10; pause before sending a charged message; write what you knew then versus what you know now; ask a trusted person to listen without fixing; choose one repair you can actually make, if appropriate.',
    'What responsibility is truly mine, and what am I carrying that was never mine?',
  ],
  'Brain fog and difficult decisions': [
    'Stress, poor sleep and changed routines can strain attention; this is not a diagnosis. Sudden confusion or neurological changes need medical evaluation rather than being attributed to grief.',
    'Today: write down three essentials; choose only one decision that cannot wait; set medication or appointment reminders; ask someone to double-check one important detail.',
    'Which decision could I postpone or share?',
  ],
  'Anxiety and fear of more loss': [
    'A shaken sense of safety may lead to checking, racing thoughts or body tension. Past trauma and current uncertainty can intensify this; chest pain or new physical symptoms need medical attention.',
    'Today: notice and rate fear; breathe in gently for four and out for six for a minute if comfortable; name one present fact; set one limited check-in time instead of repeated checking; contact a safe person.',
    'What am I trying to protect, and what helps without taking over my day?',
  ],
  'Sleep disruption and fatigue': [
    'Grief can disturb sleep through stress, dreams, caregiving habits or an altered home. Fatigue can affect concentration, driving and mood; not every sleep problem is caused by grief.',
    'Today: choose a realistic wind-down time; place water and an easy breakfast nearby; ask for help with one morning task; avoid driving if too drowsy; keep medications as prescribed and ask a clinician before changing them.',
    'What is keeping me awake, and what practical help would protect rest?',
  ],
  'Appetite and body strain': [
    'Stress may change hunger and digestion or bring headaches and muscle tension. Cultural food practices can be comforting; persistent or new symptoms deserve medical attention.',
    'Today: put water within reach; plan one low-effort food option; take a brief gentle walk or stretch if safe; note symptoms and any medicines for a medical conversation.',
    'What does my body need that I have been overlooking?',
  ],
  'Work, school, and everyday demands': [
    'Attention, energy and role expectations may shift after loss. Some workplaces and schools offer leave or adjustments; access differs, and privacy is your choice.',
    'Today: pick one essential task; draft a request for a deadline change or quiet break; schedule a meal and medication reminder; plan a five-minute reset between demands.',
    'What accommodation would make this week more manageable?',
  ],
  'Anniversaries and reminders': [
    'Dates, scents and places can reactivate longing or trauma responses even years later. A return of pain is not failure; reactions vary with ritual and culture.',
    'Today: mark an upcoming date; choose one optional remembrance ritual; ask someone to be available; prepare an exit or quieter alternative; use feet-on-floor grounding if surprised by a reminder.',
    'Which traditions comfort me, and which can I adapt?',
  ],
  'Isolation and withdrawal': [
    'Being alone can offer rest, but shame, exhaustion or fear of burdening others can shrink support. Chosen family and community may matter more than relatives.',
    'Today: choose one safe contact; send a specific request such as ‘Can you sit with me for 20 minutes?’; schedule a quiet period too; make a plan for another check-in tomorrow.',
    'What kind of company feels possible without requiring me to perform?',
  ],
  'Family tension and different grief styles': [
    'People may grieve through talking, action, silence or ritual. Disagreements about belongings, care or customs can amplify strain; difference is not necessarily lack of love.',
    'Today: choose one issue, not every conflict; say ‘I need…’ rather than assigning motives; agree on a short check-in; divide one practical task; step away if discussion becomes heated.',
    'Whose needs have not yet been heard, including mine?',
  ],
  'Faith, purpose, and unanswered questions': [
    'Loss may unsettle beliefs, deepen them, or make certainty impossible. Anger at God, spiritual distance or secular questions can all be part of meaning-making; no belief is required here.',
    'Today: write one honest question; choose prayer, silence, nature or another practice only if it helps; speak with a nonjudgmental spiritual or secular companion; allow an answer to remain open.',
    'What belief or value feels changed, and what still feels steady?',
  ],
  'Traditions and community expectations': [
    'Rituals can hold belonging, yet expectations around mourning, gender or expression may constrain. Migration, racism or exclusion can complicate access to customary care.',
    'Today: identify one tradition you want to keep and one you may adapt; ask a trusted cultural elder or peer for options if welcome; state one boundary; find an affirming person to witness your loss.',
    'Which customs feel like care rather than obligation?',
  ],
  'Children and teens grieving': [
    'Young people may grieve in bursts, through play, questions, irritability or withdrawal; understanding of death changes with age. Avoid assuming a quiet child is unaffected.',
    'Today: use clear words rather than euphemisms; invite one question without pressure; keep a familiar meal or bedtime routine; offer a choice about remembrance; tell a school contact what support is welcome.',
    'What does this young person understand, and what are they asking now?',
  ],
  'Older adulthood and changing networks': [
    'Multiple losses, health changes and reduced mobility can overlap. Do not assume loneliness or confusion is simply aging or grief; respect autonomy and cultural values around care.',
    'Today: arrange one accessible contact; check food, water and medication routines; offer transport or phone help with consent; invite a story without forcing reminiscence.',
    'What help supports independence rather than taking it away?',
  ],
  'Sudden or traumatic loss': [
    'Shock, intrusive images, avoidance or feeling unsafe can follow a sudden death, violence, accident or suicide loss. Blame and unanswered questions may be strong. Trauma symptoms are assessable; avoid forced retelling or graphic details.',
    'Today: move to a safer, calmer place; orient to the room if grounding helps; reduce exposure to graphic media; ask someone to stay or call; identify a trauma-informed clinician if symptoms disrupt life.',
    'What helps me feel safe enough to get through the next hour?',
  ],
  'Anticipatory grief': [
    'When illness or change threatens someone or a future, sorrow and hope can coexist. Caregiving tasks and uncertainty may leave little room for your own needs.',
    'Today: name one change already being mourned; ask for a specific caregiving break; schedule food and rest; if appropriate, ask the person what matters to them now without pressing for a legacy conversation.',
    'What am I losing already, and what support do I need while things are still unfolding?',
  ],
  'Ambiguous loss': [
    'A missing person, estrangement, dementia or unresolved relationship can leave presence and absence intertwined. Closure may not be available, and pressure to ‘move on’ can hurt.',
    'Today: name what is known and unknown; set a boundary around unhelpful speculation; choose a flexible ritual; ask someone to sit with uncertainty rather than solve it.',
    'How can I honor this bond without requiring certainty?',
  ],
  'Disenfranchised or non-death grief': [
    'Pet loss, pregnancy loss, divorce, identity changes, job loss and relationships others do not recognize may be minimized. Recognition matters; grief does not require social permission.',
    "Today: name the loss in your own words; choose one affirming person or community; make a private or shared remembrance; write a needs-based request such as ‘Please don't compare this loss.’",
    'What part of this loss has gone unseen?',
  ],
  'Grief that remains deeply disruptive': [
    'Long-lasting intense yearning, avoidance or inability to re-engage can call for assessment, but duration alone does not diagnose prolonged grief. Cultural mourning norms and other conditions matter.',
    'Today: note which parts of life feel blocked; schedule one grief-focused moment and one restoration-focused task; ask a qualified grief clinician for assessment; invite a trusted person to help arrange the appointment.',
    'What feels impossible to approach, and what support would make it safer?',
  ],
  'Who am I after this loss?': [
    'Roles, plans and belonging may change after death or non-death loss. Finding meaning does not require gratitude, a lesson or a new identity on demand.',
    'Today: write one role that changed and one value that remains; choose a small action aligned with that value; rest from identity questions when needed; tell someone what name or role feels right now.',
    'What part of me do I want to carry forward, even if it changes?',
  ],
  'Remembering while living': [
    'A continuing bond can coexist with new experiences; relief or joy is not betrayal. Remembrance can also feel too intense at times.',
    'Today: choose a five-minute memory practice if welcome; plan a simple restoration activity afterward; keep a photo or object nearby—or put it away temporarily; share one story with a willing listener.',
    'How would I like to remember without losing room to live?',
  ],
  'Caregiver exhaustion': [
    'Long caregiving can leave physical depletion, changed identity and mixed relief and sadness. These feelings do not measure love; neglected health needs may remain after the role ends.',
    'Today: eat and hydrate; review missed medical or medication needs; ask someone to cover one errand; choose rest before a nonurgent obligation; schedule a health check if exhaustion persists.',
    'What did caregiving require of me, and what care do I need now?',
  ],
  'Supporting someone who grieves': [
    'A grieving person may need different kinds of support over time. Listening and reliable practical help often matter more than finding perfect words; follow their cultural and personal preferences.',
    "Today: ask ‘Would company or practical help be better?’; offer one specific task; use their loved one's name if welcome; set a reminder to check in later without demanding a reply.",
    'What support has this person actually asked for?',
  ],
  'Depression or severe impairment': [
    'Grief can involve low mood, but pervasive hopelessness, sustained loss of interest, or inability to meet basic needs deserves assessment. A clinician can consider depression, grief and medical contributors together.',
    'Today: tell one trusted person exactly what is difficult; arrange food, water and medications with help; contact a medical or mental health professional; write down an urgent contact if safety changes.',
    'What basic need is hardest to meet, and who can help today?',
  ],
  'Alcohol or other substance-use risk': [
    'Alcohol or drugs may temporarily dull distress but can worsen sleep, mood, safety and dependence. Withdrawal from heavy use can be medically dangerous; shame should not delay care.',
    'Today: notice the time and trigger for an urge; move away from easy access if safe; contact a trusted person or substance-use professional; choose a safer coping card with two alternatives and an emergency contact; seek medical advice before abruptly stopping heavy use.',
    'When is use most tempting, and what support could interrupt that moment?',
  ],
  'Thoughts of suicide or inability to stay safe': [
    'Suicidal thoughts, a plan, access to means, or inability to stay safe require urgent human help. Grief is not something you must survive alone; do not wait for a routine appointment.',
    'Right now: call local emergency services or go to an emergency department if danger is immediate; in the U.S. or Canada call or text 988; tell a trusted person ‘I am not safe alone’; stay with someone and put distance between yourself and means of harm; make a safety plan with a qualified professional once immediate help is in place.',
    'What can I say to one person right now so they know I need immediate help?',
  ],
};

const SUPPORT_FOCUS_BY_TITLE: Record<string, string> = {
  'Overwhelming sadness':
    'waves of sadness and longing can help you name what you miss and plan small moments of care',
  'Numbness or disbelief':
    'numbness or disbelief can offer room to notice your reactions without forcing a feeling or a retelling',
  'Anger, guilt, or regret':
    'anger, guilt, or regret can help you explore difficult questions with compassion and plan conversations or repair where appropriate',
  'Brain fog and difficult decisions':
    'grief-related difficulty concentrating can help you sort immediate needs and share decisions without assuming every change is grief',
  'Anxiety and fear of more loss':
    'fear after loss can help you understand what feels uncertain and build a manageable coping plan',
  'Sleep disruption and fatigue':
    'the strain of disrupted sleep can help you identify practical support and routines while you seek medical advice when needed',
  'Appetite and body strain':
    'changes in appetite or bodily comfort can help you notice needs and plan support without replacing medical evaluation',
  'Work, school, and everyday demands':
    'daily demands after loss can help you prioritize, communicate needs, and consider available adjustments',
  'Anniversaries and reminders':
    'anniversaries and reminders can help you plan flexible remembrance, grounding, and support',
  'Isolation and withdrawal':
    'isolation can help you identify safe connections and find a balance between solitude and company',
  'Family tension and different grief styles':
    'different ways of grieving can create space for communication, shared tasks, and respectful boundaries',
  'Faith, purpose, and unanswered questions':
    'questions of faith and purpose can make room for meaning-making and spiritual or secular resources that fit your values',
  'Traditions and community expectations':
    'mourning traditions and expectations can help you honor what matters, adapt rituals, and find affirming community',
  'Children and teens grieving':
    "a young person's grief can help caregivers choose age-appropriate words, remembrance, and dependable routines",
  'Older adulthood and changing networks':
    'layered losses and changing connections can help you honor life stories and plan accessible support',
  'Sudden or traumatic loss':
    'grief after a sudden or traumatic loss can provide a choice-led place to name immediate needs without forced retelling',
  'Anticipatory grief':
    'grief before a possible loss can help you hold uncertainty, plan respite, and explore what matters now',
  'Ambiguous loss':
    'uncertainty around an ambiguous loss can help you live with unanswered questions and choose flexible rituals',
  'Disenfranchised or non-death grief':
    'a loss others overlook can affirm its significance and help you find language, remembrance, and welcoming people',
  'Grief that remains deeply disruptive':
    'grief that continues to disrupt life can help you describe what feels blocked and identify a next step toward assessment',
  'Who am I after this loss?':
    'changes in identity after loss can help you explore values, roles, meaning, and the legacy you wish to carry',
  'Remembering while living':
    'remembering while continuing life can help you shape meaningful rituals without treating moments of joy as disloyal',
  'Caregiver exhaustion':
    'exhaustion after caregiving can help you process mixed feelings and plan recovery and practical support',
  'Supporting someone who grieves':
    'supporting a grieving person can help you listen well, communicate clearly, and offer reliable practical care',
  'Depression or severe impairment':
    'low mood or difficulty meeting basic needs can help you name immediate needs and connect with clinical assessment promptly',
  'Alcohol or other substance-use risk':
    'substance-use concerns alongside grief can help you speak without shame and identify safer support while arranging qualified care',
  'Thoughts of suicide or inability to stay safe':
    'grief alongside safety concerns can support connection after immediate crisis care is in place, but cannot replace urgent intervention',
};

export function referralFor(title: string): string {
  let concern =
    'more serious or persistent concerns, significant impairment, trauma symptoms, substance-use risk, medical concerns, or safety concerns';
  if (title === 'Brain fog and difficult decisions') {
    concern = 'sudden, severe, or worsening confusion or other medical concerns';
  } else if (
    title === 'Sleep disruption and fatigue' ||
    title === 'Appetite and body strain' ||
    title === 'Caregiver exhaustion' ||
    title === 'Older adulthood and changing networks'
  ) {
    concern =
      'persistent physical symptoms, significant impairment, substance-use risk, trauma symptoms, or safety concerns';
  } else if (title === 'Children and teens grieving') {
    concern =
      "a young person's persistent distress, major changes in functioning, trauma symptoms, medical concerns, or safety concerns";
  } else if (
    title === 'Sudden or traumatic loss' ||
    title === 'Anniversaries and reminders'
  ) {
    concern =
      'persistent trauma symptoms, marked impairment, medical concerns, substance-use risk, or safety concerns';
  } else if (title === 'Alcohol or other substance-use risk') {
    concern =
      'dependence, withdrawal risk, persistent use-related harm, medical concerns, or safety concerns';
  } else if (
    title === 'Depression or severe impairment' ||
    title === 'Grief that remains deeply disruptive'
  ) {
    concern =
      'persistent or significantly impairing symptoms, possible depression or prolonged grief, trauma symptoms, substance-use risk, medical concerns, or safety concerns';
  } else if (title === 'Thoughts of suicide or inability to stay safe') {
    return 'For immediate danger or thoughts of suicide, contact local emergency services or an appropriate crisis resource now; in the U.S. or Canada, call or text 988. After immediate safety is addressed, a licensed clinical counselor, therapist, physician, psychiatrist, or other qualified provider can assess ongoing needs. Bereavement counseling may offer later grief support, but cannot provide emergency intervention and is not a substitute for diagnosis, psychotherapy, medical care, or emergency support.';
  }

  return `If there are ${concern}, referral may be made to a licensed clinical counselor, therapist, physician, psychiatrist, or other qualified provider. A bereavement counselor can support you in identifying that next step; seeking a referral is not a failure, and ordinary grief does not automatically require one. This educational resource and bereavement counseling are not substitutes for diagnosis, psychotherapy, medical care, or emergency support.`;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function splitActionPlanSteps(actionPlan: string): string[] {
  const cleaned = actionPlan.replace(/^(Today|Right now):\s*/i, '').trim();
  const parts = cleaned
    .split(/;\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
  return parts.map((part) => {
    const capitalized = part.charAt(0).toUpperCase() + part.slice(1);
    return /[.?!’”]$/.test(capitalized) ? capitalized : `${capitalized}.`;
  });
}

export const GRIEF_CATEGORIES: GriefCategory[] = RAW_CATEGORIES.map((rawCategory) => {
  const categoryId = slugify(rawCategory.category);
  const items: GriefConcern[] = rawCategory.items.map((item) => {
    const depth = DEPTH_BY_TITLE[item.title];
    return {
      id: slugify(item.title),
      category: rawCategory.category,
      filterGroup: rawCategory.filterGroup,
      title: item.title,
      summary: item.summary,
      immediateCare: item.immediateCare,
      professionalGuidance: item.professionalGuidance,
      keywords: item.keywords,
      whatMayBeHappening: depth[0],
      actionPlanToday: depth[1],
      actionSteps: splitActionPlanSteps(depth[1]),
      reflectionPrompt: depth[2],
      supportFocus: SUPPORT_FOCUS_BY_TITLE[item.title],
      referralNote: referralFor(item.title),
    };
  });

  return {
    id: categoryId,
    category: rawCategory.category,
    filterGroup: rawCategory.filterGroup,
    items,
  };
});

export const ALL_CONCERNS: GriefConcern[] = GRIEF_CATEGORIES.flatMap((c) => c.items);

export const FILTER_GROUP_OPTIONS: Array<{id: ConcernFilterGroup; label: string}> = [
  {id: 'all', label: 'All concerns'},
  {id: 'emotions', label: 'Heavy feelings'},
  {id: 'body-mind', label: 'Body, sleep & focus'},
  {id: 'daily-life', label: 'Daily life & dates'},
  {id: 'relationships', label: 'Family & connection'},
  {id: 'meaning-loss', label: 'Meaning, faith & loss types'},
  {id: 'safety', label: 'Trauma & urgent safety'},
];

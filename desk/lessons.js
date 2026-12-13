// Original AI material for independent practice. No academic review or course credit.
// Each question has one expected form, a clue, and an explanation.
const lessons = [
  {
    title: 'Morphemes and segmentation',
    goal: 'Use pairs of words to find a small piece of meaning.',
    minutes: 5,
    lead: 'You hear a child say two wugs. You have never heard of a wug. How do you know what to call just one?',
    data: [['one', 'more than one'], ['bee', 'bees'], ['tree', 'trees'], ['wug', 'wugs']],
    body: [
      'Look across a row. The object stays the same, but the number changes. Now look down the right column. Each word has an extra <i>s</i> on the page. Each ends in a z sound when you say it aloud.',
      'A <b>morpheme</b> is a smallest unit with a meaning or grammatical job. In <i>bees</i>, one piece names the insect. The other marks the plural. We write <i>bee-s</i> to show the boundary. The hyphen is our notation, not part of the spelling.',
      'Try the same cut in <i>cheese</i>. Does removing the final z sound leave a word for one cheese? A recurring sound alone is weak evidence. Look for a recurring change in meaning too.'
    ],
    tasks: [
      ['Write toes with a hyphen between its two morphemes.', 'toe-s', 'Start with the word for one toe. Keep its spelling intact.', 'The e belongs to toe. Only the s is new.'],
      ['How many morphemes are in the one-syllable word keys? Enter a number.', '2', 'Count jobs, not beats. What names the object? What tells you how many?', 'Key names the object and -s marks the plural. A single beat can carry both.']
    ],
    review: ['A zorb is an invented animal. Mark the plural boundary in zorbs with a hyphen.', 'zorb-s', 'Keep the invented singular intact.', 'The ending -s marks more than one zorb.']
  },
  {
    title: 'Roots and affixes',
    goal: 'Work out which side of a word carries a new meaning.',
    minutes: 5,
    lead: 'If you can unlock a gate, can you unpaint a wall? You can work out what the second verb might mean even if you would never use it.',
    data: [['action', 'reverse the action', 'do it again'], ['tie', 'untie', 'retie'], ['lock', 'unlock', 'relock']],
    body: [
      'Read down the middle column. The actions differ, but <i>un-</i> contributes the same idea each time. Read across the first row. The shared piece <i>tie</i> supplies the central idea. We call it the <b>root</b>.',
      'An <b>affix</b> attaches to a base. A <b>prefix</b> comes before it, as in <i>re-tie</i>. A <b>suffix</b> follows it, as in <i>tie-s</i>. The base can itself have parts. In <i>re-tie-s</i>, the final suffix attaches to the whole verb <i>retie</i>.',
      'A useful test is to substitute another root. Both <i>repack</i> and <i>unpack</i> make sense. But <i>uncle</i> does not mean reversing a cle. Matching letters alone do not justify a cut.'
    ],
    tasks: [
      ['Mark both boundaries in unlocks, as in she unlocks the gate.', 'un-lock-s', 'Find the action first. Leave one affix on each side.', 'Lock is the root. Un- reverses the action. Here -s agrees with she, rather than marking a plural.'],
      ['In she repacks the bag, what is the whole base to which -s attaches?', 'repack', 'Remove just the last suffix. Keep the idea of doing it again.', 'Pack is the root, but repack is the base of repacks.']
    ],
    review: ['In he refills the cup, mark every morpheme boundary in refills with a hyphen.', 're-fill-s', 'Which piece means again?', 'The prefix re- attaches to fill. The verb then takes -s.']
  },
  {
    title: 'Derivation and inflection',
    goal: 'Distinguish a new dictionary entry from a form of the same word.',
    minutes: 6,
    lead: 'A gardener gardens. Two gardeners garden. Why do the two endings in gardeners belong in that order?',
    data: [['verb', 'person', 'people'], ['teach', 'teacher', 'teachers'], ['garden', 'gardener', 'gardeners']],
    body: [
      'Start with the action <i>teach</i>. Add <i>-er</i> and you can name a person who does it. You have made a new noun from a verb. We call this kind of word building <b>derivation</b>.',
      'Add <i>-s</i> to <i>teacher</i>. You still have the same noun, now in its plural form. This is <b>inflection</b>. The ending supplies grammatical information. Here the plural counts people, so the person noun must be available first: <i>[[teach]er]s</i>.',
      'A change in word class is a useful clue to derivation, but it is not required. <i>Happy</i> and <i>unhappy</i> are both adjectives. One names a different property. Contrast <i>happy</i> and <i>happier</i>, which compare degrees of the same property.'
    ],
    tasks: [
      ['In painters, write the intermediate word after derivation but before inflection.', 'painter', 'What do you call one person who paints?', 'Paint becomes painter before the plural attaches.'],
      ['In a faster train, is -er derivation or inflection? Type one term.', 'inflection', 'Does faster name someone who fasts, or compare speeds?', 'The comparative marks degree. This -er has a different job from the one in painter.']
    ],
    review: ['Kind becomes kindness. Is this derivation or inflection?', 'derivation', 'Try very kind and great kindness. What changed?', 'The suffix forms a noun from an adjective. It does not supply a grammatical form of the adjective.']
  },
  {
    title: 'Allomorphy and vowel harmony',
    goal: 'Predict a Turkish plural from the last vowel in the root.',
    minutes: 7,
    lead: 'Suppose you learn that ev means house and evler means houses. You predict kitapler for books. A speaker tells you the form is kitaplar. What went wrong?',
    data: [['meaning', 'one', 'many'], ['house', 'ev', 'evler'], ['lake', 'göl', 'göller'], ['apple', 'elma', 'elmalar'], ['book', 'kitap', 'kitaplar'], ['grape', 'üzüm', 'üzümler'], ['school', 'okul', 'okullar']],
    body: [
      'Cover the final consonants in your mind. Which vowel comes last in each singular? In <i>elma</i> it is <i>a</i>, despite the initial <i>e</i>. In <i>kitap</i> it is also <i>a</i>. Both take <i>-lar</i>.',
      'For regular Turkish nouns, use <i>-ler</i> after a front vowel (e, i, ö, ü) and <i>-lar</i> after a back vowel (a, ı, o, u). These names refer to tongue position. Notice the dot: <i>i</i> and <i>ı</i> are different vowels.',
      'The two suffixes do the same job. We call alternative forms of a morpheme <b>allomorphs</b>. Here the suffix vowel matches a feature of the last vowel in the base. This pattern is called <b>vowel harmony</b>. Some borrowed words need extra information.'
    ],
    tasks: [
      ['Write the plural of kedi (cat) as one word.', 'kediler', 'The last vowel is dotted i. Which group contains it?', 'The front vowel i selects -ler. Keep the whole root.'],
      ['Write the plural of kapı (door). You can copy the dotless ı from here.', 'kapılar', 'Dotless ı is a back vowel. Do not replace it with i.', 'Kapı ends in a back vowel, so the plural is kapı-lar.']
    ],
    review: ['Turkish has -lar and -ler. Write the plural of kalem (pencil).', 'kalemler', 'Check the last vowel rather than the first.', 'The last vowel e is front. The earlier a does not control the suffix.']
  },
  {
    title: 'Morphological analysis',
    goal: 'Test your analysis on forms you have never seen.',
    minutes: 8,
    lead: 'Use the following constructed data to infer how number and possession are expressed. Assume that each morpheme has a single form in this dataset.',
    data: [['form', 'meaning'], ['pim', 'boat'], ['pimka', 'boats'], ['nupim', 'my boat'], ['sol', 'net'], ['nusolka', 'my nets'], ['vekka', 'ropes']],
    body: [
      'Start by finding two forms whose translations differ in just one respect. Write down a rule. Then try to rebuild every row, including the ones you did not use to discover it.',
      'Before you check your answers, explain which pair supports each boundary. Could you defend the same cuts if the first row were missing?'
    ],
    tasks: [
      ['Write the word for rope, singular and without an owner.', 'vek', 'Compare boat with boats. Remove that same ending from vekka.', 'Pim and pimka isolate -ka. Removing it leaves vek, not vekk.'],
      ['Mark all boundaries in nusolka with hyphens.', 'nu-sol-ka', 'Sol means net. Compare pim with nupim to identify the owner.', 'Nu- marks my, sol names the net, and -ka marks plural.'],
      ['Predict my ropes. Write one word without hyphens.', 'nuvekka', 'Put the root for rope in the frame for my nets. Keep both occurrences of k.', 'Nu- plus vek plus -ka gives nuvekka. The adjacent k letters belong to different pieces.'],
      ['A new form, tam, means cup. Predict my cups without hyphens.', 'nutamka', 'Only the root changes when you go from my nets to my cups.', 'Nu-tam-ka fits the same rule. This is a prediction, not proof that every noun in a real language behaves this way.']
    ],
    review: ['Constructed data: li means seed, lipo means seeds, and mali means your seed. If su means leaf, predict your leaves as one word.', 'masupo', 'Find the owner in mali and the number in lipo.', 'Ma- marks your and -po marks plural. Put su between them.']
  }
];

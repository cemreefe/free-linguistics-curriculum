const fieldModule = {
  id:'BREADTH-2', title:'Language Documentation and Field Methods',
  goal:'Turn a small archive into an annotated text, a linked lexicon and a grammar sketch. Track who can use each record and what each analysis depends on.',
  entry:'Use only the fictional project and invented language D in this workbook. Do not recruit, contact or record anyone. Keep a working dossier in the section responses. This simulation teaches analysis and stewardship, not the interpersonal or recording skills of supervised fieldwork. Review LING-203 on glossing and LING-208 on research governance.',
  sources:`<p>Further reading: Himmelmann (1998), Documentary and Descriptive Linguistics, Linguistics 36, 161–195; Bowern (2015), Linguistic Fieldwork: A Practical Guide, 2nd edition; Woodbury (2011), Language Documentation, in Austin and Sallabank, eds., The Cambridge Handbook of Endangered Languages. For community priorities: Czaykowska-Higgins (2009), Research Models, Community Engagement, and Linguistic Fieldwork, Language Documentation & Conservation 3, 15–50.</p><p>For annotation conventions see the Leipzig Glossing Rules. For governance see the Linguistic Society of America Ethics Statement (2009) and Carroll et al. (2020), The CARE Principles for Indigenous Data Governance, Data Science Journal 19, 43. The fictional permissions below apply only to this exercise.</p>`,
  units:[
    {
      id:'brief',title:'Who decides what a useful record is?',
      lead:'The local editorial group wants a booklet about a crossing. A researcher wants a complete account of tense. A collection built for one purpose may fail at the other.',
      text:`# Project D: the brief
A fictional editorial group has inherited a short narrative, a picture-description session and a list of isolated words. It wants a local reading edition that preserves the order of events, makes unfamiliar words easy to find and distinguishes the narrator’s words from later explanations. Its members disagree about spelling. The group has asked for two alternatives, not a decision made on its behalf.
Documentation creates a record that others can interpret and reuse under agreed conditions. Description makes analytical claims about a language. The two support each other. A claim about tense is easier to check if an example points to a specific passage. A passage remains useful even if a later analyst rejects its first grammatical analysis.
# Define responsibilities
In this simulation the contributors decide whether their own contributions may be used. The editorial group also controls release of the project collection. Both approvals are required. A translator chooses whether to be credited by name, by role or not at all. A deposit agreement with a repository cannot override those decisions. Compensation for earlier work does not purchase rights for every future use.
Set out the work involved in preparing a useful edition. Translation, checking, managing corrections, choosing examples and explaining a spelling choice all require time. A plan that funds only recording shifts much of the cost to contributors.`,
      task:'Write a 300-word project agreement for the fictional group. Give two deliverables, who can stop release, how corrections will be tracked, how credit and payment are handled, and one question the records cannot settle. Explain why a grammar alone would not meet the brief.',
      key:'A local reading edition and a linked word index address reading and lookup. A restricted evidence ledger supports correction. Require both contributor and group decisions before release and retain a dated decision for each output. Budget for translation, review and return copies regardless of publication. A grammar reorganizes examples by category and may omit the narrative sequence. Three sessions cannot settle a community spelling standard.'
    },
    {
      id:'access',title:'A permission belongs to a use',
      lead:'The editor has a transcript. The archive has a recording. A teacher wants a worksheet. These are three different decisions.',
      text:`# Rights register, version 1
Each entry lists the allowed uses under the fictional agreement. Analysis means private work by the named project team. Local means a text-only booklet for the agreed local readership. Deposit means a closed archive copy. A dash means permission is unresolved. No entry authorizes public release.
|Session|Contributor decision|Group decision
|N narrative|Analysis, local text, deposit|Analysis, local text
|P pictures|Analysis, deposit|Analysis, deposit
|W word list|Analysis, local text|Analysis, local text
|X additional story|—|Analysis
Only the intersection applies. For N, a closed deposit is not yet allowed. For P, an example cannot appear in the local booklet merely because it has been translated. For X, even analysis must wait. No X content appears here. These simplified rules are not a substitute for local governance or legal advice.
# Derived records
A transcription, translation, quotation, concordance and dictionary example can all disclose source content. Under this agreement each derivative inherits the restrictions of every source it actually uses. Keep a source list for each entry. An independently documented W form may appear in a local word list, but adding a P-only sense to that entry changes its dependencies.
Withdrawal is a process, not a change of filename. Freeze affected outputs, find copies and derived material, and follow the recorded agreement for return, deletion or authorized retention. Document what has already circulated and what can no longer be recalled.`,
      practice:[['How many sessions currently permit a closed deposit under both decisions?','1','Compare the deposit entries in both columns.','Only P has both deposit permissions.']],
      task:'Draw an access matrix for analysis, local text, closed deposit and public release. A draft dictionary includes an N quotation, a P translation and two W entries. Give separate decisions for the whole draft and a revised local extract. What changes if the N contributor pauses all use?',
      key:'N permits analysis and local text. P permits analysis and closed deposit. W permits analysis and local text. X has no jointly approved use. The mixed draft is analysis only. A local extract may retain N and W material after removing all P dependencies. A pause on N freezes the quotation and any analysis relying on it. A W-only version still needs a dependency check and the agreed editorial process.'
    },
    {
      id:'media',title:'Audit a recording log before interpreting the signal',
      lead:'An analyst reports that the first consonant is missing. The recording log says that the first 180 milliseconds were lost.',
      text:`# The technical record
A preservation master is the retained source file. A working copy supports annotation. Editing the only copy destroys the means to check whether a difference came from the recorded event or a later operation. In this exercise the media are described, not provided. Treat the logs as evidence about recording quality, not evidence of what the missing audio sounded like.
|File|Duration|Start relative to master|Status
|N-master|6200 ms|0|Complete in log
|N-work1|6020 ms|180 ms|Leading portion trimmed
|N-work2|6200 ms|0|Equal duration, channel mixed
|P-master|8100 ms|0|Overload reported near 3000 ms
An annotation at work1 time 820 ms maps to master time 1000 ms if trimming was the only edit. A fixed offset will fail if playback speed also changed. Check synchronization at more than one widely separated point. Matching total duration in work2 does not prove that quiet sounds survived channel mixing.
# Integrity and interpretation
A checksum is a digest computed from file contents. A match with a trusted earlier digest provides evidence that the bytes have not changed. It does not prove that a transcript is accurate, the correct file was selected or the use was authorized. A converted file can legitimately have a new digest. Record its parent, operation, date and new identifier.
Overload can flatten a waveform and hide a release. Silence in an annotation and absence of a segment in a language are different claims. Use an uncertainty code for an obscured interval rather than reconstructing it silently from a later token.`,
      practice:[['A work1 interval ends at 4020 ms. What is the corresponding master time in milliseconds?','4200','Add the trimmed duration.','4020 + 180 = 4200, assuming no other edits.']],
      task:'Prepare a file manifest and an error note. A second alignment landmark at 5000 ms in work1 corresponds to 5280 ms in the master. Does the fixed offset survive? Explain why an unclear P consonant near 3000 ms cannot establish a phonological deletion.',
      key:'Record stable IDs, parent, edit, time base, duration, quality flag, checksum status and access code. The predicted second landmark is 5180 ms, 100 ms early. Check the landmarks and possible internal edits or drift before moving annotations. A single overloaded interval supplies no reliable negative evidence. Keep the uncertainty and look for independently clear tokens.'
    },
    {
      id:'alignment',title:'Build a time-aligned transcript',
      lead:'An archive can contain accurate words attached to the wrong intervals. A translation can also be right for an utterance and wrong for each word taken separately.',
      text:`# N: the crossing
All times use the N master in milliseconds. The original note uses spaces but no morphological boundaries. The free translations are approved fictional N text. A free translation communicates the intended event. It does not tell us how many words express it.
|ID|Interval|Transcript|Free translation
|N1|0–1200|sali noka|Sali went.
|N2|1300–2700|sali paku mira|Sali saw a canoe.
|N3|2800–4200|paku rima|The canoe arrived.
|N4|4400–6100|sali paku lo noka|Sali went in the canoe.
The gaps between utterances are unassigned, not automatically silence. A second annotation tier records a background event from 2600 to 2950. It overlaps N2 and N3 without invalidating their segmentation. On the single primary tier in this exercise, overlapping utterances require review. A different project might allow overlapping speech on separate tiers.
# Repair the imported copy
The laboratory starts with a faulty import. Compare it with the N register. Boundaries may touch. An end must follow its start and no interval may exceed 6200 ms. The checker tests structure, not correspondence with the source. A technically valid boundary can still be wrong. Export the repaired table and record the reasons for each correction below. Only the written response persists after navigation.`,
      lab:transcriptLab(),
      task:'Repair the four rows against the register. Give total annotated duration and the unassigned duration, including the final gap. Calculate how much of the background event overlaps each utterance. Change the N3 start to 2750 in a copy. Explain why structural validation alone cannot detect this error.',
      key:'Restore N2 end 2700, N3 start 2800 and N4 end 6100. The four durations are 1200, 1400, 1400 and 1700 ms, totaling 5700. The remaining 500 ms consist of 100, 100, 200 and 100 ms. The event overlaps N2 for 100 ms and N3 for 150. A start of 2750 fits the formal constraints but conflicts with the register. Keep the earlier import and an edit log rather than silently replacing the evidence.'
    },
    {
      id:'sounds',title:'A provisional sound system and two spellings',
      lead:'A narrow transcription can preserve differences that a practical spelling might omit. Keep the original observations even when you propose a simpler representation.',
      text:`# W: isolated words
Brackets show preliminary sound transcriptions. The symbol ŋ represents a velar nasal, as at the end of English sing. The translation field is a lookup aid. Repeated tokens of the first two rows confirm the reported contrast in this exercise.
|ID|Form|Translation
|W1|[paku]|canoe
|W2|[baku]|basket
|W3|[tina]|path
|W4|[tiŋka]|hill
|W5|[sana]|water
|W6|[saŋku]|rope
|W7|[noka]|went
|W8|[mira]|saw
|W9|[rima]|arrived
|W10|[lo]|in, at
The first two forms differ only in the initial stop. That supports a contrast between p and b. In contrast, ŋ appears here only before k and n never appears before k. A tentative analysis starts with n and changes its place to match the following velar. The data do not show an alternation of the same stem, so a separate ŋ with a restricted distribution remains possible.
# Spelling alternatives
A surface-oriented version writes tiŋka and saŋku. A second writes tinka and sanku under the predictable-place analysis. The latter gives up a visible phonetic detail. It might preserve a stem across related forms if such alternations are later established. Reader preferences, keyboard access and existing conventions also matter. A spelling recommendation is not a finding about which representation speakers ought to prefer.`,
      task:'Give an observed consonant and vowel inventory for W, distinguishing symbols from proposed contrastive units. Present both spelling options and one possible new record that would challenge the simpler one. Explain why W7–W9 alone do not establish a past suffix.',
      key:'The consonant symbols are p, b, k, t, n, ŋ, s, m, r and l. The vowels are a, i, o and u. Treating ŋ as predictable removes one proposed consonant contrast, not one observation. A secure [tinka] contrasting with [tiŋka] in the same environment would require revision. W7–W9 share final a, but without other tense forms the vowel might belong to the stems. Several nouns also end in a.'
    },
    {
      id:'prompts',title:'Design comparisons that could overturn a hypothesis',
      lead:'A sentence produced after a translation prompt is evidence that someone supplied it in that setting. It need not be the only available expression.',
      text:`# P: fictional picture captions
The first six records describe matched scenes. The time labels come from the picture notes, not from a tense analysis. Keep these records in the private analytical dossier.
|ID|Caption|Scene
|P1|sali noku|Sali goes now
|P2|sali noka|Sali went yesterday
|P3|sali paku miru|Sali sees a canoe now
|P4|sali paku mira|Sali saw a canoe yesterday
|P5|paku rimu|A canoe arrives now
|P6|paku rima|A canoe arrived yesterday
The recurring pairs support nok-, mir- and rim- plus -u and -a. But each current event is also in progress and each past event is complete. A tense analysis distinguishes time relative to speech. An aspect analysis distinguishes how an event unfolds or is bounded. The first set confounds those dimensions.
# Reserve a comparison
Before reading the next lines, write the predictions for an ongoing event yesterday and an event completed at the present reference point. A prediction specifies what would make you revise the rule. A prompt that includes the candidate ending already suggests the answer.
P7 is sali noka for an ongoing journey yesterday. P8 is paku rimu for an arrival explicitly completed at the current reference point. These favor the time analysis over the simple completed-versus-ongoing rule. They do not settle future time, habitual events or narrative conventions.`,
      practice:[['Predict the caption for Sali seeing a basket now, substituting W2 into P3. Use spaces without hyphens.','sali baku miru','Replace the object only.','The object changes from paku to baku. The time and verb remain fixed.']],
      task:'Write a 500-word design critique. Give predictions from both accounts for P7 and P8. Distinguish an unprompted description, a translation and a judgment of a proposed wording. Describe a paper-only comparison for habitual past events. No real elicitation is part of the task.',
      key:'Time predicts -a for P7 and -u for P8. Simple completion predicts the reverse. An unprompted description reveals a choice in context. Translation can import distinctions from the prompt language. A judgment concerns a supplied candidate, not its spontaneous frequency. Compare matched past and current habits with the same participant and event. Keep time and habituality independently coded and allow forms outside the existing pair.'
    },
    {
      id:'lexicon',title:'Build a lexicon that can survive a revision',
      lead:'A dictionary reader looks up noka. A grammar writer wants every occurrence of nok-. A single alphabetical word list serves neither task well.',
      text:`# Three linked records
A lexical entry has a stable ID, a provisional citation form, a category with supporting tests and one or more senses. A form record links a spelling or inflection to that entry. A token record identifies one occurrence at a source address. Changing a citation form should not break the token links.
|Entry|Form|Occurrence|Observation
|L01|paku|N2 word 2|Object of seeing
|L01|paku|N3 word 1|Sole participant of arrival
|L01|paku|N4 word 2|Before lo
|L02|noka|N1 word 2|Motion, translated as past
|L02|noku|P1 word 2|Motion, translated as present
The last two records motivate a shared provisional entry nok-. The W7 lookup label went can remain intact even when the analysis changes. A local W-based entry may give noka and its translation. Adding the P comparison as evidence for a paradigm would change its access conditions.
# Sense distinctions
The short translation in, at for lo does not establish two lexical entries. The language used for translation can force a distinction the source language does not make. Conversely, two identical forms can have unrelated senses. Record context and distribution before splitting or merging entries. Include an explicit unresolved field rather than using an empty cell for both “unknown” and “not applicable”.`,
      task:'Create six entries covering paku, baku, lo and the three verb stems. For each give a stable ID, attested forms, meanings, at least one source address, uncertainty and access limits. Provide two versions of the motion entry: an analysis record and a local lookup entry.',
      key:'A possible continuation uses L03 baku “basket” W2, L04 lo “in, at” W10 and N4, L05 mir- P3–4 and W8, L06 rim- P5–6 and W9. Link miru/mira and rimu/rima without replacing the surface forms. The analytical L02 lists noku and noka by source. A local entry can list noka “went” W7 with N1, without reproducing the P-only form or importing its analysis. Explicitly mark which record each gloss depends on.'
    },
    {
      id:'grammar',title:'Interlinear analysis and the danger of a convenient gloss',
      lead:'A translation contains a subject, a verb and a preposition. Which of those categories can the source records establish independently?',
      text:`# More captions from P
|ID|Caption|Scene description
|P9|sali tina lo noku|Sali goes on the path
|P10|sali baku lo miru|Sali sees something in the basket
|P11|paku ki rimu|Several canoes arrive
|P12|sali paku ki miru|Sali sees several canoes
|P13|sali paku ki lo noku|Sali goes among the canoes
For P12 keep three distinct layers. The source is sali paku ki miru. The proposed segmentation is sali paku ki mir-u. The aligned gloss is Sali canoe PL see-PRS. PL means plural and PRS means present. Each hyphen marks a proposed boundary on both the form and gloss lines. The free translation remains an independent line.
P11–13 support a link between ki and plurality. It follows the noun and precedes lo in P13. A space in an inherited transcript is not proof that ki is a free word. A suffix, a phrase-edge clitic and a separate particle may all follow a bare noun. To distinguish them, look for modified nouns, coordination, stress or possible intervening material.
P10 has no overt expression translated as something. A locative phrase could modify the seeing event or help identify the thing seen. The scene description cannot by itself establish the attachment. Do not add a source word to force one-to-one alignment with English.`,
      task:'Give four-line analyses of N4, P11 and P13 for the restricted dossier. Compare a noun suffix and a phrase-edge account of ki. Predict their placement if a modifier follows paku and the plural marker follows its host. Identify a lexical alternative to treating lo as a postposition.',
      key:'N4: sali paku lo noka; sali paku lo nok-a; Sali canoe LOC go-PST; Sali went in the canoe. P11: paku ki rimu; paku ki rim-u; canoe PL arrive-PRS; Several canoes arrive. P13: sali paku ki lo noku; sali paku ki lo nok-u; Sali canoe PL LOC go-PRS; Sali goes among the canoes. LOC labels a location relation without settling category. A noun suffix predicts paku-ki MOD; a phrase-edge marker predicts paku MOD=ki. A relational noun meaning something like interior is a rival for lo.'
    },
    {
      id:'revision',title:'Resolve a disagreement without erasing the record',
      lead:'Two analysts disagree about the boundary before ki. A later caption changes the argument. What should happen to the old glosses?',
      text:`# A revision file
P14 is paku sen rimu, translated as “a small canoe arrives”. P15 is paku sen ki rimu, translated as “small canoes arrive”. P16 is sali paku sen ki lo noku, translated as “Sali goes among the small canoes”. In the supplied notes sen modifies paku. The source spacing reflects the first transcriber’s convention. No independent stress observations survive.
The new position following sen challenges an invariant suffix on paku. It is compatible with a phrase-edge clitic or a separate plural word. It also fits an analysis under which the last word in a nominal expression takes plural inflection. Deciding between these requires evidence beyond the three new strings.
# Make the change traceable
Record the date or revision number, affected annotation IDs, earlier analysis, proposed replacement, reason and unresolved alternatives. Keep the original source layer unchanged. A global replacement of every occurrence of ki could alter an unrelated sequence inside a lexical root. Edit linked analyses, not matching letters.
A resolver should distinguish a disagreement about the signal from a disagreement about a theoretical label. Two people can agree on all observed positions yet disagree about the word boundary. Counting them as disagreeing about what was uttered misstates the problem.`,
      task:'Write a revision entry for P11–13. Add aligned analyses of P15 and P16. Name one construction that could differentiate a phrase-wide plural marker from independent plural marking on each conjunct. Explain how a disputed segmentation should appear in a public-facing edition if such an edition were ever authorized.',
      key:'Retain the raw forms. Note that P15–16 motivate placement after the modifier and weaken a fixed noun suffix. P15 gives paku sen ki rim-u, canoe small PL arrive-PRS. P16 gives sali paku sen ki lo nok-u, Sali canoe small PL LOC go-PRS. A coordinated phrase with one shared plural interpretation might show one final marker or one on each conjunct. Keep the neutral spacing while explaining the unresolved analysis separately. P has no local or public release under the current agreement.'
    },
    {
      id:'return',title:'Return an edition that readers can check',
      lead:'A readable booklet and a research archive serve different readers. A successful export must preserve both the content and the restrictions that travel with it.',
      text:`# Specify the package
A manifest lists each object, its current version, source IDs, permitted uses and the related records needed to interpret it. A text-only reading copy needs headings and a key to its references. A research copy also needs the analytical conventions, change history, time base and a description of any missing media. A relative path is easier to preserve than a link to one editor’s desktop.
The fictional local edition may use N and W text. A possible first entry is “N1. sali noka. Sali went. See W7, noka.” It preserves the approved sentence and points to an attested lookup form. It does not claim that the local group approved the analyst’s reconstructed stem. No audio goes into the booklet.
# Test the return path
Imagine opening the package with no access to the original editor. Can a reader find each cited example? Does a search for the written form lead to the entry? Can a correction identify the exact version? Can an unauthorized reader infer restricted content from a filename, index or example list? Redacting the main text while leaving restricted quotations in an index is a release failure.
The agreement permits a closed P deposit only. This does not require depositing it. A repository must be able to enforce the specified conditions. If it cannot, postpone the deposit rather than substituting a public location.`,
      task:'Prepare a local edition of all four N lines with a W lookup index. Write a separate manifest for the analytical dossier. An editor proposes including the full text export from the study desk as the local booklet. Identify the problem and give a verification checklist.',
      key:'N1 links W7, N2 links W1 and W8, N3 links W1 and W9, and N4 links W1, W10 and W7. Keep sali as the name supplied in N. The complete course export mixes analytical responses with P evidence and is not the local edition under the simulated agreement. Check each excerpt, index, title and source dependency. Verify version IDs, corrected spellings, readable characters and the absence of restricted metadata. No real dissemination is required.'
    },
    {
      id:'dossier',title:'Final dossier: revise the grammar after a new discovery',
      lead:'Two additional records appear after the first draft. One changes a grammatical claim. The other changes what can be returned to readers.',
      text:`# Addendum, version 2
P17 is sali paku sen ki mira. The scene shows Sali seeing several small canoes yesterday. P18 is sali paku sen ki miru. The caption describes a planned event tomorrow. The note states explicitly that it is not a report of a present vision. These records share the P conditions. A separate N decision suspends local use of N4 pending review. Private analysis of N4 is still permitted. All other decisions stand.
Before using the addendum, copy your original predictions into a revision log. Compare an analysis of -u as strictly present with one in which it covers nonpast events. A third possibility is that planned future events use a present form under particular discourse conditions. Replacing PRS with NPST in every gloss would hide the distinction between an attested use and a general rule.
# Independent audit
An incoming index points from N3 to W8 for the verb. A manifest labels the complete narrative “local, version 1”. An analytical note claims that P15 proves a clitic. Another claims that all motion events involve a canoe. Each statement needs a different kind of correction.`,
      task:`Submit a 2,400–3,000 word grammar sketch with the repaired timing table, six-entry lexicon, access matrix, revision history and a separate reading edition. Trace every major grammatical claim to at least two records or mark it as provisional. Include the P17–18 comparison and one unresolved rival. Explain how a change in the restrictions propagates through the edition and index.
Write a 400-word response to the fictional editors that explains the two spellings and what remains undecided. Use no real names, recordings or contact information. The browser export is your private exercise dossier, not a release package.`,
      key:`# Analytical revision
P17–18 hold the subject, object and modification constant. Yesterday has mir-a and the planned future has mir-u. A strictly present-only interpretation fails under the supplied reading. A nonpast analysis fits present and future, but a special planned-future use remains possible. An unscheduled weather event tomorrow and a matching scheduled event would help. Neither has been observed. Keep a note about the revised glosses in every affected entry.
# Editorial revision
N3 contains rima, W9, not mira, W8. Remove N4 and its dependent references from the local edition while retaining the private analysis. Update the release manifest and check whether a prior copy circulated. W10 retains its independent W permission, but its N4 quotation cannot be included. P15 fixes the observed position of ki, not its clitic status. N1 and P9 give no overt canoe and therefore defeat a claim about obligatory overt canoe expressions. Absence of a noun does not settle the imagined means of travel.
# Assessment
Allow five points each for the evidence trail, phonological comparison, morphological argument, linked edition and governance decisions. Require a specific correction and a surviving uncertainty in each area. A dossier that releases restricted material needs revision regardless of its numerical score. End by naming one skill this paper exercise cannot demonstrate, such as negotiating corrections with a contributor.`
    }
  ]
};

function transcriptLab() {
  const rows = [[0,1200,'sali noka'],[1300,2900,'sali paku mira'],[2700,4200,'paku rima'],[4400,6300,'sali paku lo noka']];
  return {
    html:`<figure id="transcriptLab"><figcaption>Imported primary tier · N master, milliseconds</figcaption>
      ${rows.map(([start,end,words],i)=>`<details><summary>N${i+1} · ${words}</summary>
        <label>N${i+1} start<input type="number" min="0" max="6200" value="${start}"></label>
        <label>N${i+1} end<input type="number" min="0" max="6200" value="${end}"></label></details>`).join('')}
      <p role="status"></p><button class="secondary">Export timing table</button></figure>`,
    start(root) {
      const lab = root.querySelector('#transcriptLab');
      const inputs = [...lab.querySelectorAll('input')];
      const button = lab.querySelector('button');
      function update() {
        let total = 0, previous = 0;
        const errors = [];
        const lines = ['ID\tStart_ms\tEnd_ms\tTranscript'];
        rows.forEach((row,i)=>{
          const start = inputs[2*i].valueAsNumber;
          const end = inputs[2*i+1].valueAsNumber;
          const id = `N${i+1}`;
          if (![start,end].every(Number.isInteger) || start<0 || end>6200 || end<=start) errors.push(`${id}: check whole milliseconds, order and file limits.`);
          if (start<previous) errors.push(`${id}: starts before the preceding end.`);
          total += end-start;
          previous = end;
          lines.push([id,start,end,row[2]].join('\t'));
        });
        lab.querySelector('p').textContent = errors.length ? errors.join(' ') : `${total} ms annotated; ${6200-total} ms unassigned. Check each boundary against the register.`;
        button.disabled = errors.length>0;
        button.onclick = ()=>downloadText('BREADTH-2-N',lines.join('\n'));
      }
      lab.oninput = update;
      update();
    }
  };
}

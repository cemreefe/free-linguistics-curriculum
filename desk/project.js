const projectModule = {
  id:'LING-399', title:'Honours Research Project',
  goal:'Write and defend an independent study of word order. Reproduce a published-data comparison, change the unit of analysis, and explain which conclusions survive.',
  entry:'Complete LING-208 and LING-301 first. Use only the supplied WALS extract. No recruitment, recordings, personal data or new judgments are needed. Keep dated copies of your two reports, data tables, paper and defense outside browser storage. This independent project does not provide supervision, ethics approval or an honours qualification.',
  sources:`<p>Primary evidence: Matthew S. Dryer, chapters 83 and 85 in Dryer & Haspelmath (eds.), 2013, The World Atlas of Language Structures Online. The <a href="#LING-301/atlas">atlas lab</a> provides record lookup. The local extract in desk/wals.js retains language, family, macroarea and two coded features from <a href="https://github.com/cldf-datasets/wals/tree/81298aa26d01fdc11b769bcc7fa87ad9e43d7ccd">CLDF WALS revision 81298aa</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. The project lab selects binary cases and computes new family summaries.</p><p>Further reading: Greenberg (1963), Some Universals of Grammar with Particular Reference to the Order of Meaningful Elements; Dryer (1992), The Greenbergian Word Order Correlations, Language 68, 81–138; Cysouw (2005), Quantitative Methods in Typology, in Quantitative Linguistics: An International Handbook. Cite only texts you have consulted. The source notes below support a bounded offline evidence review, not a comprehensive literature search.</p>`,
  units:[
    {
      id:'question',title:'Choose a question the evidence could answer',
      lead:'Languages with object–verb order often have postpositions. Does the comparison survive when languages are compared only with relatives?',
      text:`# The puzzle
Imagine a sample of two families. One contributes 80 languages with object before verb (OV) and postpositions. The other contributes 80 with verb before object (VO) and prepositions. The pooled pattern is perfect. Yet neither family contains an OV and a VO language. The sample tells us nothing about a contrast between orders inside a family.
The question in this project is narrower than “Why do languages have the orders they do?” You will calculate a difference within each family containing both orders, then examine its distribution. No family tree, historical direction or independent count of changes follows from the family names.
# Your contribution
Choose one extension before inspecting the project lab. Option A compares the full result with the result after requiring at least two languages of each order per family. Option B examines which family has the greatest effect on the estimate and whether that family also contributes the most records. Option C compares the global result with a calculation restricted to one named macroarea and explains which families become ineligible.
You may refine one option into a more precise question. Specify the observation that would surprise you. A successful paper can report that the initially plausible pattern weakens or that a comparison is undefined.`,
      task:'Write a provisional title, a one-sentence question and a prediction. State your extension, the target population you can actually describe and one causal conclusion you will not draw. Record what you already know from LING-301.',
      key:'Example: “Does requiring two examples of each order change the sign of the mean within-family contrast in the linked WALS extract?” This separates direction from magnitude. The target is a selected set of recorded families, not all historical transitions. A prediction informed by the earlier pooled result is not an independent prediction of that same result.'
    },
    {
      id:'review',title:'Build an argument from sources',
      lead:'A map, an explanatory proposal and a new analysis of the map are three different kinds of evidence.',
      text:`# Offline source notes
Greenberg’s 1963 study formulated relationships among orders as universals and tendencies. For example, Universal 4 concerns languages with dominant subject–object–verb order and the tendency toward postpositions. The three-part order matters. An OV code does not identify where the subject occurs. This project is related to that proposal but is not a literal test of it.
Dryer’s 1992 study investigated which pairs of elements correlate with verb–object order and used genealogical groupings and large geographical areas to address uneven sampling. The study argues against treating every head–dependent pair as if it behaved alike. Our two-feature extract cannot adjudicate a general theory of branching direction. Equal weight per WALS family is not a reproduction of Dryer’s procedure.
Dryer’s WALS 83A codes the order of object and verb. Feature 85A concerns adposition and noun phrase. A postposition follows its nominal complement and a preposition precedes it. A language with no dominant type is not equivalent to one whose value was not recorded. The two chapters supply classifications. The family contrasts in this project are your calculation.
# Build a claim ledger
For each premise record the source actually read, the relevant unit, the inferential step and a limitation. If working offline, cite these course notes as secondary accounts of Greenberg and Dryer and identify the WALS extract as data. Do not invent page references or present the notes as quotations. If you consult an original work, record where and how it changes your summary.`,
      task:'Write a 600–900 word critical review using these notes, the LING-301 analysis and the data documentation. Distinguish an implication from a difference in rates. Explain why a counterexample matters differently to each. Add a source ledger and one unresolved disagreement.',
      key:'An absolute implication OV → postposition is defeated by one verified OV/preposition case. A positive difference in the proportion of postpositions among OV versus VO languages permits many counterexamples. Neither claim is identical to a tendency restricted to SOV. The review should lead to a reason for the new comparison, not a list of names.'
    },
    {
      id:'estimand',title:'Define the quantity before calculating it',
      lead:'Weighting families equally within each order can still compare two different sets of families.',
      text:`# A constructed rehearsal
Each cell below gives postpositional languages divided by languages with a binary adposition code. Compare the share of postpositions among OV languages with the corresponding share among VO languages. Always subtract VO from OV.
|Family|OV|VO
|A|9/10|1/2
|B|0/1|2/5
|C|6/6|No records
The pooled contrast is 15/17 minus 3/7, about 45.4 percentage points. Equal family weighting within each order gives (0.9 + 0 + 1)/3 minus (0.5 + 0.4)/2, about 18.3 points. The second calculation includes C on just one side.
For a paired comparison calculate the difference inside A and inside B. A contributes +40 points, B contributes −40. Their mean is zero. C contributes no contrast: its VO rate is undefined. The zero is a balance between opposite differences, not evidence that both are small.
# Why the answer changed
An estimand is the quantity a study seeks to estimate or describe. Pooling describes the selected languages. Matching families changes eligibility as well as weights. To isolate those changes, first pool only A and B: 9/11 minus 3/7 gives about 39.0 points. Then give A and B equal weight. The second change accounts for most of the difference in this example.`,
      practice:[['How many families supply a within-family contrast in the rehearsal?','2','Require a denominator on both sides.','Only A and B supply both rates.'],['What is the paired mean in percentage points?','0','Keep the signs when averaging.','The two contrasts cancel.']],
      task:'Recalculate the four estimates without looking at the worked arithmetic. Then add one VO language with a preposition to C. Explain the consequences for the paired mean and for an analysis requiring two records per order.',
      key:'C now contributes 100 points, so the paired mean becomes 100/3, about 33.3 points. With the minimum of two per order only A qualifies and the mean is 40 points. A single new record can change eligibility for a whole family. Report family counts along with means.'
    },
    {
      id:'proposal',title:'Report I: commit to an analysis',
      lead:'A protocol is useful when it tells a later reader what you would have done if the pattern had gone the other way.',
      text:`# The minimum protocol
Use one WALS identifier as one record. Retain 83A values OV or VO and 85A values postpositions or prepositions. Exclude missing values, no dominant order, no dominant adposition type, inpositions and no adpositions from the binary comparison. Count exclusions on the union of records, not by adding overlapping reasons.
Use the supplied family label as a grouping variable. Require one language per order for the primary matched analysis. Compute 100 times the OV postposition fraction minus 100 times the VO fraction within each family. Average the unrounded differences. Report positive, negative and zero counts. A tie is a measured difference of zero, not a missing observation.
# Identify the decision points
Specify your extension and a rule for ties in influence or size. If you choose an area, name it now. If too few groups survive, report that limitation instead of quietly switching areas. Decide how you will describe a sign reversal, an unchanged sign and an undefined result. Preserve every version of your plan.
This is a dated private plan, not a public preregistration. If you already saw an outcome, name it. Label later analyses exploratory. Keep the distinction even if the exploratory result is more interesting.`,
      task:'Write Report I (800–1,000 words). Include your question, source ledger, exact filters, formula, one hand calculation, prediction, extension, competing explanation and stopping rule. Export the report from the course page before using the project lab. Record the date and any previous exposure to these data.',
      key:'Proceed when a reader can determine inclusion and the sign of a difference without asking you. Stop and revise if “typical language” is your target but every family gets equal weight, if you have no rule for an empty group, or if the extension will be chosen according to which result looks strongest.'
    },
    {
      id:'replicate',title:'Reproduce the baseline and trace the exclusions',
      lead:'A published total is a check on a calculation. It cannot tell you whether you selected the right individual records.',
      text:`# Rebuild the LING-301 table
The extract contains 1,582 identifiers with at least one of the two features. The binary subset has 981. Among OV languages 472 have postpositions and 14 have prepositions. Among VO languages 41 have postpositions and 454 have prepositions. The row denominators are therefore 486 and 495. Compute 100 × (472/486 − 41/495). Keep full precision until presentation.
The denominator 1,582 does not count every language in WALS or every language in the world. A record absent from both source features never reaches this extract. An excluded record with an explicit third category is different from an eligible language in the less frequent cell.
# Check identities
Use the <a href="#LING-301/atlas">atlas lookup</a> to trace one exception in each direction and two exclusions with different reasons. Search Iraqw as a first check. Preserve IDs, names, categories, family and area. Do not change a surprising code just because it disagrees with a prediction. The source grammar would be necessary to adjudicate a suspected coding error.
Write your reconciliation before adjusting anything. If row totals disagree, check the filter, order of the two features, treatment of missing values and whether a macroarea restriction is active.`,
      practice:[['How many records in the extract fail the binary filter?','601','Subtract the qualifying union from the extract.','1582 − 981 = 601, without counting any excluded record twice.']],
      task:'Submit the reconstructed table, arithmetic, four record checks and a paragraph about missingness. Explain what the baseline reproduces and why it is not an independent replication with new observations.',
      key:'The pooled difference is about 88.8 percentage points. Iraqw is an OV/preposition exception, not an exclusion. An example of a defensible missingness concern is that descriptions may cover one feature but not the other. This is a possibility, not a demonstrated direction of bias. Reusing the extract tests computation and interpretation, not data collection.'
    },
    {
      id:'families',title:'Compare relatives and inspect influential groups',
      lead:'Use the same filters for all calculations in a comparison. A pooled difference on matched families separates the effect of exclusion from the effect of weighting.',
      text:`# Read the output
The lab groups binary cases by the supplied family label after any area restriction. A minimum of two means two OV and two VO languages, not two languages in total. The first difference uses all binary cases in the selected area. The second pools only languages in qualifying families. The third averages their individual differences.
The table gives postposition counts over totals. The final column recomputes the paired mean without the named family, keeping all other eligibility decisions fixed. With just one family there is no remaining mean. The export includes ineligible families with binary records so that you can audit the threshold. A family with no binary records is not in that table.
# Work independently of the implementation
Check the first two qualifying families by hand. For each, divide within orders before subtracting. Recover the pooled totals by adding numerators and denominators separately. To check a deletion, multiply the mean by the family count, subtract the omitted difference and divide by one fewer family. Allow for rounding in the display. The export gives integer input counts.
Start at all areas and minimum one. Save the baseline before changing the controls. Your written notes persist, but the controls reset when you leave the section.`,
      lab:familyProjectLab(),
      task:'Export the primary table. Report the number of matched families, matched languages, three differences and distribution of signs. Check two family calculations and one omission. Run the extension in Report I. Give the exact settings and preserve the second table or influence calculations.',
      key:'Use the rehearsal in section 3 as a check on your method, not as the empirical answer. The matched language count cannot exceed the binary count. Positive, negative and tied family counts must sum to the eligible family count. With the same area, increasing the minimum cannot add a family. These invariants detect some errors but cannot validate the underlying classifications.'
    },
    {
      id:'sensitivity',title:'Test a rival explanation',
      lead:'A family can dominate the pooled estimate through size or influence an unweighted mean through an unusual contrast. These are different properties.',
      text:`# A deletion calculation
Suppose the three family differences are 90, 10 and 20 points. The mean is 40. Without the first family the mean is 15, a change of −25 points. Omitting the second gives 55. Omitting the third gives 50. The most influential family is the one farthest from the mean in absolute value, regardless of its number of languages. This follows because the deletion change is (mean − omitted value)/(number of families − 1).
A deletion range is a sensitivity description, not a confidence interval. Families are not established independent draws. Language contact can cross family boundaries and a single family label can cover considerable internal diversity. Restricting to one area does not remove genealogical dependence. Restricting to relatives does not remove contact.
# Thin cells
A rate based on one language can only be 0 or 1. If the OV side has one language and the VO side has ten, changing the OV adposition code shifts that family contrast by 100 points. Changing a single VO adposition code shifts it by ten. These calculations hold membership and word order fixed. They describe sensitivity, not evidence of an actual error.`,
      task:'Find a thin cell and a larger cell in the primary export. Calculate the change in the paired mean from hypothetically reversing one adposition code in each, one at a time. Compare that change with the effect of deleting the family. State why a word-order recoding is a different experiment.',
      key:'For a cell of size n and F matched families, a single binary adposition flip changes the paired mean by 100/(n × F) points in magnitude. An OV change toward postpositions increases the contrast. A VO change in the same direction reduces it. Changing the word-order code alters both denominators and may remove a family altogether.'
    },
    {
      id:'audit',title:'Report II: reproduce your own result',
      lead:'A persuasive result must survive a second analysis from the source, not just a second reading of a polished table.',
      text:`# Separate reconstruction from repetition
Put the draft aside. Reopen the atlas and reconstruct a family from its individual member records. Check the family label exactly: a search may also match names or partial strings. Ignore nonbinary rows. If a result list is too long, choose a smaller family and state the selection rule. Compare the reconstructed counts with your export only after recording them.
Write a data dictionary. For every column state the unit, code meanings, missing-value convention and calculation. Include the WALS revision, attribution and licence. The family table is a transformation, not the original dataset. Keep the data licence distinct from the licence of your prose.
# Log disagreements
A useful correction log has an identifier, earlier value, revised value, reason and affected conclusions. If an area filter was left on, record which tables and statements changed. Do not erase the first report. If the plan was impossible, explain the change and label any replacement comparison exploratory.
A second run by the same analyst is not independent verification. State what a second analyst would still need to check, including the source classifications you did not inspect.`,
      task:'Write Report II (1,000–1,300 words). Include your sample flow, results, extension, one independent hand reconstruction, a sensitivity calculation, deviations from Report I, the largest unresolved threat and a reproduction guide. Export a dated copy. Do not proceed with an unexplained discrepancy.',
      key:'The audit passes when the reconstructed family counts agree or the difference has a traceable correction. A reader must be able to distinguish missing from zero, recover each denominator and reproduce the reported sign. A report that presents a deletion range as sampling uncertainty needs revision.'
    },
    {
      id:'argument',title:'Write the discussion against the strongest objection',
      lead:'“We controlled for family” is too strong. Two members of one family need not be as closely related as any other pair in it.',
      text:`# A fictional reviewer
“Your analysis discards families that do not vary in object order. It therefore selects for historical variability. The contrast you found may describe the selection rule rather than the general relation between word orders.”
Separate the true premise from the stronger inference. The procedure selects families with observed variation in the sample. A family can fail that rule because it is sparsely documented, even if it varies historically. Conditioning on observed variation changes the target. It does not mechanically force the sign of the adposition contrast.
# Construct a countermodel
Keep two OV and two VO members in each of two families. In both families let one member of each order use postpositions. Both qualify, yet both contrasts are zero. Now give postpositions only to the VO members. Both qualify and both contrasts are negative. Selection permits either outcome. This logical argument does not establish that the real sample is unbiased.
A different objection concerns causality. Descriptive association is compatible with several histories: a change in verb order followed by adposition change, the reverse sequence, inheritance of both, or contact. The extract has no dated transitions. Saying that a proposed mechanism is consistent with the data is weaker than showing it outperforms alternatives.`,
      task:'Write a 700-word response to the reviewer. Include a countermodel, an empirical check from your extension and a concession that changes the wording of your conclusion. Add a proposed future comparison using published historical records. Do not collect new data.',
      key:'Concede that observed variation and coverage limit the target. Reject the claim that matching alone entails a positive contrast by displaying both countermodels. Use the actual change between full and matched pooling to quantify the effect of selection on this extract. Dated independent transitions could bear on sequence; a second cross-sectional table alone would not supply chronology.'
    },
    {
      id:'paper',title:'The research paper',
      lead:'Write for a reader who knows basic syntax but has not seen the workbook. The paper must stand without the model responses.',
      text:`# Final manuscript
Write 5,000–7,000 words excluding references and appendices. Give a title and an abstract of at most 200 words. In the introduction distinguish your contribution from the LING-301 calculation. In the evidence review identify the exact scope of each prior proposal. Do not imply you read a primary paper if you used only a source note.
In Methods describe the source, licence, filters, matching rule, target quantity and extension. Include a worked example. In Results report counts before percentages. Show the pooled comparison, matched pooling and family mean side by side. Include an informative exception and a sensitivity result. Explain how undefined values differ from measured zeros.
In Discussion distinguish the finding from a mechanism. Give the strongest alternative interpretation and identify evidence that would separate it from yours. End with a conclusion narrow enough to survive your sensitivity analysis. A change of direction is a result, not a reason to hide a table.
# Reproduction package
Keep the paper, two reports, original exports, data dictionary, correction log, source ledger and reproduction instructions together. Identify the author of each calculation and disclose any tools used. Check the text export before relying on it. Browser storage is local and can be cleared. The course export contains written responses, not separately downloaded tables.`,
      task:'Draft the complete paper here or in a local document. If writing elsewhere, enter the abstract, version identifier and evidence index here. Trace every number in the abstract to a table cell or explicit calculation. Export the manuscript before the defense.',
      key:'A useful abstract names the extract, eligible families, direction and magnitude of the main contrast, the chosen extension and one substantive limitation. Replace “word order determines adpositions” with a statement about observed conditional shares. Do not use a sample abstract as a substitute for your own calculations.'
    },
    {
      id:'defense',title:'Defense, revision and final portfolio',
      lead:'Close the paper. Explain the result from one family table, then reopen the manuscript and check what you left out.',
      text:`# Independent defense
Give a ten-minute explanation or write 900–1,200 words without consulting the discussion. Why do the three estimates differ? Which family would you inspect first and why? What would happen if an excluded family gained one record? Why is an apparently strong association not a sequence of historical events? Which claim in your review relies on a secondary account?
Now open the report. Select one family you did not use as your worked example and reconstruct its contribution. Reconcile any mismatch. Write a revision memo identifying the strongest objection, one sentence removed or narrowed and one new question. Keep the original and revised versions.
# Self-assessment
Evaluate ten dimensions: question, source accuracy, design, reproducibility, calculation, counterevidence, interpretation, governance, communication and independent reasoning. For each give 0 for absent or wrong, 1 for a claim without support, 2 for partial evidence, 3 for a complete defensible account and 4 for a checked account that also addresses a plausible failure. Cite a page, paragraph or file for every judgment.
Revise any dimension below 3 rather than compensating with another score. An untraceable result, invented citation or rights violation requires correction regardless of score. These are independent revision criteria, not an institutional grade.
# Final review
The portfolio gathers saved responses from all seven final-year courses. Compare your account of sampling here with your corpus paper and your handling of competing explanations with the two syntax papers. The export does not include work saved in another browser or separate documents.`,
      lab:yearPortfolio(3),
      task:'Record the defense, score justifications and changes to the manuscript. Add a final reflection on a specific earlier mistake in each year and how you would now check it. Export your third-year writing and verify the files alongside the portfolios from LING-108 and LING-208.',
      key:'A defensible answer distinguishes selection from weighting, identifies the denominator that would change and shows why the direction of historical influence remains unknown. Correctly naming a weakness is only the first step: point to a revised analysis or a narrower conclusion. Self-assessment and a written defense do not substitute for independent marking or a supervised oral examination.'
    }
  ]
};

function familyProjectLab() {
  const areas = [...new Set(walsOrders.map(r=>r[3]))].sort();
  return {
    html:`<figure id="familyProject"><figcaption>WALS 83A and 85A · within-family comparison</figcaption>
      <label>Macroarea <select><option value="">All areas</option>${areas.map(a=>`<option>${a}</option>`).join('')}</select></label>
      <label>Minimum per order <select><option>1</option><option>2</option><option>3</option><option>5</option></select></label>
      <p role="status"></p><div></div><button class="secondary">Export family counts</button></figure>`,
    start(root) {
      const lab = root.querySelector('#familyProject');
      const [area,minimum] = lab.querySelectorAll('select');
      const contrast = ([a,b,c,d])=>b && d ? 100*(a/b-c/d) : null;
      const fmt = n=>n===null ? 'Undefined' : n.toFixed(2);
      const pool = rows=>rows.reduce((sum,[,counts])=>sum.map((n,i)=>n+counts[i]),[0,0,0,0]);
      function update() {
        const groups = new Map();
        for (const [,,family,region,order,position] of walsOrders) {
          if (area.value && region!==area.value) continue;
          if (![1,2].includes(order) || ![1,2].includes(position)) continue;
          const counts = groups.get(family) || [0,0,0,0];
          const i = order===1 ? 0 : 2;
          counts[i] += Number(position===1);
          counts[i+1]++;
          groups.set(family,counts);
        }
        const all = [...groups].sort(([a],[b])=>a.localeCompare(b,'en'));
        const eligible = ([,v])=>Math.min(v[1],v[3])>=Number(minimum.value);
        const paired = all.filter(eligible);
        const values = paired.map(([,v])=>contrast(v));
        const total = values.reduce((s,x)=>s+x,0);
        const n = paired.length;
        const full = pool(all), match = pool(paired);
        const omit = v=>n>1 ? (total-contrast(v))/(n-1) : null;
        const signs = [1,-1,0].map(s=>values.filter(x=>Math.sign(x)===s).length);
        const report = `${full[1]+full[3]} binary records. ${n} matched families, ${match[1]+match[3]} languages. Differences in percentage points: pooled ${fmt(contrast(full))}; matched pool ${fmt(contrast(match))}; family mean ${fmt(n ? total/n : null)}. Positive, negative, tied: ${signs.join(', ')}.`;
        lab.querySelector('p').textContent = report;
        const table = paired.map(([name,v])=>`|${name}|${v[0]}/${v[1]}|${v[2]}/${v[3]}|${fmt(contrast(v))}|${fmt(omit(v))}`);
        lab.querySelector('div').innerHTML = n ? reading(['|Family|OV|VO|Difference|Without',...table].join('\n')) : 'No family meets both minima.';
        lab.querySelector('button').onclick = ()=>downloadText('LING-399-families',[
          'Dryer, WALS Online 83A and 85A (2013), CLDF 81298aa, CC BY 4.0 https://creativecommons.org/licenses/by/4.0/',
          'https://github.com/cldf-datasets/wals/tree/81298aa26d01fdc11b769bcc7fa87ad9e43d7ccd',
          `Binary cases grouped by family. Area: ${area.value || 'All'}; minimum per order: ${minimum.value}.`,report,
          'Family\tOV_post\tOV_total\tVO_post\tVO_total\tMatched\tDifference_pp\tMean_without_pp',
          ...all.map(row=>[row[0],...row[1],eligible(row)?'Yes':'No',eligible(row)?fmt(contrast(row[1])):'',eligible(row)?fmt(omit(row[1])):''].join('\t'))
        ].join('\n'));
      }
      lab.onchange = update;
      update();
    }
  };
}

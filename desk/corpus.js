const corpusModule = {
  id:'LING-302', title:'Corpus Linguistics',
  goal:'Build a reproducible argument from a collection of texts. Search two novels, inspect the passages behind the counts and test how sampling changes a conclusion.',
  entry:'Review LING-208 on measurement and LING-301 on sampling. The concordancer in section 3 also appears in the later workshops. It runs offline. Keep a query log in your responses. The original passages are literary evidence, not records of spontaneous conversation.',
  sources:`<p>Primary texts: Jane Austen, Sense and Sensibility (1811) and Emma (1816 title page), chapters 1–6 of each, public domain. Texts from the <a href="https://github.com/nltk/nltk_data/blob/gh-pages/packages/corpora/gutenberg.zip">NLTK Gutenberg collection</a>. Headings removed and whitespace normalized. Paragraph numbers refer to this extract. Other exercise datasets are constructed.</p>
    <p>For further study: Biber (1993), Representativeness in Corpus Design, Literary and Linguistic Computing 8, 243–257; Sinclair (1991), Corpus, Concordance, Collocation; Church and Hanks (1990), Word Association Norms, Mutual Information, and Lexicography, Computational Linguistics 16, 22–29; Baker et al. (2008), A Useful Methodological Synergy? Combining Critical Discourse Analysis and Corpus Linguistics, Discourse & Society 19, 273–306.</p>`,
  units:[
    {
      id:'sample', title:'What is the corpus a sample of?',
      lead:'The collection contains thousands of words but only one author. What would another thousand words by the same author add to the evidence?',
      text:`# Define the population before counting
A corpus is a collection of language records assembled for analysis. A sampling frame lists the units from which records could be selected. Our frame for a comparison of openings consists of the first six chapters of two named novels. We included every paragraph in those chapters. For that narrow question we have a complete count. For a question about all novels of the period we have a selective sample of two works by one writer.
The texts differ in how much dialogue, narration and description they contain. Dialogue in a novel is language written to represent interaction. A character’s response can tell us how the author stages disagreement. It cannot tell us how often people of the same age or social position actually disagreed in conversation.
# Choose a unit for each claim
A word token is an occurrence. A type groups tokens according to an explicit identity rule. A paragraph contains tokens, a chapter contains paragraphs and a novel contains chapters. The number of tokens measures textual coverage. It does not count independent authors. Repeated references to one person can produce a high count from a single episode.
Consider a study of first-person pronouns. A count per thousand words asks how often a reader encounters them. A proportion among all personal pronouns asks about the choice of person when a pronoun occurs. A proportion of speeches containing at least one asks about distribution across turns. The denominators are not interchangeable.`,
      task:'Write a sampling statement for a study of obligation in these openings. Name the texts, excluded material, target unit, comparison and one question the corpus cannot answer. Sketch a larger design that could separate author from genre without collecting participant data.',
      key:'A defensible first study compares uses of must per thousand words in the two openings, followed by contextual classification. Later chapters, headings and other works are outside the frame. This cannot establish how often historical speakers expressed obligation. A larger design could sample several public-domain authors represented in each of two genres, matching dates and excerpt positions. One author per genre would leave genre and author confounded.'
    },
    {
      id:'tokens', title:'The choices hidden in a word count',
      lead:'Is twenty-one one token or two? The answer changes both the numerator of a search and the size of the corpus.',
      text:`# The workbook convention
Lowercase the text. Take a run of the letters a through z, allowing an internal straight apostrophe followed by another run of letters. Split at hyphens, digits, underscores and other punctuation. Keep the paragraph boundary. Thus “Emma's twenty-one friends, Emma's friends” yields emma's, twenty, one, friends, emma's, friends. There are six tokens and four types. This narrow convention fits the supplied English files. It would discard important letters in many other languages.
The opening of Emma includes twenty-one. A query for twenty one can retrieve it. A search for emma does not retrieve emma's. Removing punctuation also means that a pair can cross a sentence boundary inside a paragraph. Always inspect the original before treating adjacency as a grammatical relation.
# Representation changes the question
A lemma groups inflectional forms under a dictionary heading. A search for the lemma GO might group go, goes, going, went and gone. A search for the string go does not. A stemmer that merely strips endings cannot recover went by removing a suffix. The word saw can be a tool or a past verb, so grouping forms also requires contextual decisions.
Type-token ratio divides the number of types by the number of tokens. A repeated passage doubles the token count without adding types. Even without duplication a longer sample gives more chances for familiar words to recur. Compare equally sized segments or report a curve over several lengths before attributing a ratio difference to vocabulary range.`,
      practice:[['How many tokens does the workbook find in “I can’t” with a curly apostrophe?','3','Only a straight internal apostrophe survives.','The tokens are i, can and t. Normalizing the apostrophe first would change this result.']],
      task:'Tokenize “She said, She said: I can\'t go.” Report the type-token ratio. Then split at every apostrophe and repeat. Describe one task for which the first convention is preferable and a task that would require a more linguistic split than either convention.',
      key:'The first result is she, said, she, said, i, can\'t, go: five types in seven tokens. Splitting adds can and t in place of can\'t, giving six types in eight tokens. Keeping the contraction helps retrieve its written form. A grammatical study of negation should identify the negative element rather than treating t as a meaningful independent word.'
    },
    {
      id:'lines', title:'Concordance workshop: recover the context',
      lead:'A concordance places each occurrence of a search expression beside its immediate context. The short lines are an index to the text, not a replacement for it.',
      text:`# Read both sides of the node
The node is the expression being searched. Enter must and choose chapter 1 of Emma. Each result identifies chapter, paragraph and the position of the first matching token within that paragraph, starting at one. Expand a line to recover the original wording and punctuation. A paragraph with two occurrences contributes two lines. The controls move through every match, not a random sample.
In paragraph 14 the speaker says “We must begin; we must go and pay wedding visits”. The repeated modal presents a course of action. In paragraph 21 “you must have had a shocking walk” presents an inference about another person’s experience. Both forms count in a search for must. Only the first passage clearly proposes action.
# Make the search reproducible
Record the work, chapter selection, exact query, token rule, number of hits and how you handled ambiguous cases. The search matches consecutive normalized words within one paragraph. It includes overlapping hits. Results are in text order. Exporting the lines preserves the full set of addresses and short contexts. The original paragraphs remain available in the reader.
A query for must have is narrower than a search for inferential meaning. It can miss an inference with must be and can include an obligation involving possession. A search pattern supplies candidates for coding, not a final classification.`,
      lab:concordanceLab('must',1),
      task:'Inspect all sixteen matches in the opening chapter of Emma. Give a preliminary classification for paragraphs 7, 14, 21, 39 and 45. Identify an example where the words following must do not form a simple adjacent verb phrase. Explain why limiting the query to must go would distort the interpretation.',
      key:'Paragraph 7 evaluates the difference between two roles. Paragraph 14 proposes two actions. Paragraph 21 infers something about a walk. Paragraph 39 contrasts acting for oneself with acting for others and depends on the preceding context. Paragraph 45 introduces a plan to find a wife. In 39 “must, indeed, for other people” lacks a following overt main verb in that clause. Restricting the search to must go excludes inferences and many action proposals alike.'
    },
    {
      id:'rates', title:'Frequency, dispersion and a misleading average',
      lead:'Two expressions can have equal corpus frequencies even if one appears throughout the text and the other occurs in a single exchange.',
      text:`# Normalize by exposure
Search for very in each six-chapter extract. Emma has 140 hits in 15,265 tokens, or 9.17 per thousand. Sense and Sensibility has 36 in 9,402, or 3.83 per thousand. Dividing the raw counts gives 3.89. Dividing the normalized rates gives about 2.40. The latter controls for the different amounts of text, not for what happens in the chapters.
# Compare distribution with chapter size
Emma chapter 4 contains 55 of the 140 occurrences but only 3,535 of the 15,265 tokens. Its share of hits is about 39.3% and its share of words about 23.2%. Under a constant rate one would expect about 32.4 hits there. Inspect the chapter before explaining the excess.
One dispersion measure adds the absolute differences between each chapter’s share of hits and its share of tokens, then divides by two. Zero means the shares match perfectly. For two chapters containing equal amounts of text but 90% and 10% of the hits, the result is (0.4 + 0.4)/2 = 0.4. A zero-hit corpus has no distribution of hits to compare.
A pooled rate weights longer chapters more. An average of six chapter rates gives the same weight to a short chapter as to a long one. Choose according to whether the target is a typical word position or a typical chapter.`,
      lab:concordanceLab('very'),
      task:'Record the six chapter counts for very in each novel. Remove chapter 4 from Emma by subtraction. Recalculate the rate and compare it with the complete second extract. Then calculate the dispersion measure for Emma. Explain why six chapters with at least one hit do not establish uniformity.',
      key:'The counts are 24, 6, 20, 55, 17, 18 in Emma and 3, 12, 5, 8, 3, 5 in Sense and Sensibility. Removing chapter 4 gives 85/11,730, about 7.25 per thousand. The rate remains higher. For Emma, the positive excess shares are in chapters 3 and 4. Their sum, 75/140 minus 5,411/15,265, is about 0.181. This equals half the sum of absolute deviations. Presence in all chapters misses the concentration.'
    },
    {
      id:'pairs', title:'Collocation: define the opportunities first',
      lead:'Two frequent words will sometimes appear together even without a special association. A collocation analysis needs a baseline for that coincidence.',
      text:`# A directional window
Take each pair of consecutive tokens in a paragraph as one opportunity. A paragraph of ten words contributes nine pairs. In Emma there are 15,069 pairs. Very occupies the first position in 140 pairs. Much occupies the second position in 50. The pair very much occurs six times. If the two positions were independent, the expected count would be 140 × 50 / 15,069, about 0.465.
Pointwise mutual information, PMI, is the base-two logarithm of observed divided by expected count. A ratio of 2 gives one bit, 4 gives two bits and 8 gives three. Here six divided by 0.465 is about 12.92, giving about 3.69 bits. The laboratory reports the positional margins for two-word queries. A pair with zero observations has no finite log ratio.
# Association is not frequency
Imagine a word occurring once in each position of interest, always in the same pair. In a corpus with 10,000 opportunities the expected count is 0.0001. The ratio is 10,000 despite a single attestation. A minimum count rule can reduce this instability but also suppress rare constructions. State it before ranking pairs.
A wider window asks a different question. Counting much anywhere in the next four positions allows intervening words and creates several possible partner positions per node. The denominator must change too. Never reuse the adjacent-pair baseline for a new window.`,
      lab:concordanceLab('very much'),
      practice:[['Two positions have marginal counts 20 and 30 in 300 pair opportunities. What is the expected pair count under independence?','2','Multiply the margins, then divide by the number of opportunities.','20 × 30 / 300 = 2.']],
      task:'Replicate the very much calculation for Sense and Sensibility. Compare the number of hits, expected count and PMI with Emma. Inspect all three hits. Describe how the association ranking could reverse the raw frequency ranking and why neither ranks the authors.',
      key:'There are 9,299 opportunities, with margins 36 and 23. The expected count is 828/9,299, about 0.089. Three observations give a ratio near 33.69 and PMI about 5.07 bits. The pair occurs fewer times but stands further above this baseline. Two hits occur in chapter 3 and one in chapter 4. Small counts are sensitive to individual passages. Both works are by Austen.'
    },
    {
      id:'keywords', title:'Keyness depends on the reference corpus',
      lead:'A keyword is unusually frequent relative to a specified baseline. It need not be the most frequent word or the subject of the text.',
      text:`# A signed comparison
For a target and reference corpus divide each count by its own token total. Take the base-two logarithm of target rate divided by reference rate. A log ratio of +1 means twice the reference rate. Swapping target and reference reverses the sign. With Emma as target, very has a log ratio near +1.26. This is an effect size, not a test of statistical significance.
Shall occurs 15 times in Emma and 13 times in Sense and Sensibility. Because Emma is longer, its normalized rate is lower despite its higher count. A raw ranking can get even the direction wrong. A name exclusive to one novel creates a zero denominator. Report the zero and both counts. A smoothing rule that adds artificial counts changes the estimate, especially for rare words.
# Assess the reference
The two works share an author, broad period and genre. They differ in characters and narrative circumstances. A comparison against parliamentary debates would mix many more dimensions. A comparison of one chapter against the complete novel includes the target in the reference, pulling the contrast toward zero. A reference made from the remaining chapters avoids that overlap.
Selecting the largest contrast after searching thousands of words is exploratory. A fresh set of chapters could test a prediction fixed after exploration. Reusing the first chapters for that test does not give independent confirmation.`,
      lab:concordanceLab('shall'),
      task:'Write a 600-word keywords note comparing shall, very and could. Report counts, normalized rates and the direction of each contrast. For shall compare Emma chapter 5 with the remaining five Emma chapters. Explain how a reference change affects the claim and identify one possible episode effect.',
      key:'Per thousand words in Emma versus Sense and Sensibility: shall 15/15,265 versus 13/9,402, or 0.98 versus 1.38; very 9.17 versus 3.83; could 63 versus 45 hits, or 4.13 versus 4.79. Only very has a positive log ratio in that direction. Chapter 5 has 7/1,990, or 3.52 per thousand, versus 8/13,275, or 0.60 elsewhere. A single conversation about future action could drive a contrast. Inspect the speakers and surrounding exchange before attributing it to style.'
    },
    {
      id:'annotation', title:'Evaluate a grammatical search',
      lead:'A search for a form of be followed by a participle can return descriptions of states and miss passives with intervening words.',
      text:`# Construct a reference analysis
In a hand-checked fictional file, a search returns 30 candidate clauses. Twenty-four are eventive passives under a stated coding rule. Independent inspection of all 100 clauses finds eight further eventive passives among the 70 rejected clauses. Without checking rejected clauses we could estimate precision but not recall.
|Search|Passive|Other
|Returned|24|6
|Not returned|8|62
Precision is the proportion of returned candidates that qualify: 24/30 = 80%. Recall is the proportion of qualifying cases recovered: 24/32 = 75%. Overall accuracy is 86/100. A system that labels everything other would already achieve 68% accuracy while finding no passives.
# Inspect the failures
“The gate was closed by the porter at noon” favors an event. “The gate remained closed” describes a state. “The gate was closed” may allow either reading without context. A search restricted to adjacent was and closed misses “was quickly closed”. It also cannot distinguish a state from an event by adjacency alone.
A parsed corpus supplies proposed grammatical relations. A dependency search can follow a subject relation across an adverb, but its success depends on the annotation scheme and parser. A tag is a prior analysis, not a direct observation. For a new genre, audit a sample before trusting the same error rates.`,
      practice:[['A revised search recovers four additional true cases and no new false cases. How many candidates does it return?','34','Begin with all 30 returned cases.','The new set contains 28 true and six false matches.']],
      task:'Compute revised precision and recall. A second revision returns every clause. Compare both revisions for a lexicographer inspecting examples and a researcher estimating prevalence. Give a policy for unresolved cases and explain why a search of returned examples alone cannot validate the prevalence estimate.',
      key:'The first revision has precision 28/34, about 82.4%, and recall 28/32, or 87.5%. Returning everything gives 32% precision and 100% recall. The first saves reading time. Exhaustive manual coding of the second can recover prevalence if the reference decisions are sound. Mark unresolved items separately and give bounds under both classifications. False negatives remain invisible if only returned material is inspected.'
    },
    {
      id:'teaching', title:'From lines to a dictionary or teaching note',
      lead:'A learner proposes that could not always describes a lack of ability in the past. Use the passages to test the proposed rule.',
      text:`# Distinguish form, function and teaching choice
A dictionary entry groups related senses. A teaching note may select a smaller contrast and provide a context for interpretation. Neither should treat a list of adjacent words as a finished explanation. For could not, ask what is denied: a capacity, an opportunity, a reasonable inference or a socially acceptable course of action.
Consider two constructed examples. “The child could not reach the shelf” supports an ability reading. “That could not be the same letter; this one was sealed” rejects a possibility. The modal and negative are identical. The predicate and the surrounding evidence guide the interpretation.
# Preserve the sampling trail
In the lab read every could not line in the first six chapters of each work. Tag the interpretation, the nearby predicate, any reason given and the strength of your decision. Mark the character or narrator only when the larger passage supports attribution. Keep a category for uncertainty. A second reading after sorting by predicate can reveal a recurring pattern missed in text order.
A literal two-word query misses could never, could scarcely and contracted forms. An expanded list changes the target from one written sequence to a broader set of negative expressions. Record the new definition before combining counts.`,
      lab:concordanceLab('could not'),
      task:'Prepare a 500-word teaching note using three addressed passages and one constructed minimal contrast. Give learners a question that requires the surrounding context. Include one unresolved example and a short answer key. Report the proportion of could tokens immediately followed by not in each extract.',
      key:'Emma has 17/63, about 27.0%. Sense and Sensibility has 9/45, or 20%. These are proportions among written could tokens, not rates of all negation. A useful question asks what fact would have to change for the positive sentence to be plausible. A change in physical circumstances supports a capacity reading; a change in evidence can support an inference reading. The note should cite actual paragraph addresses and justify rather than force uncertain readings.'
    },
    {
      id:'variation', title:'Variation requires a set of alternatives',
      lead:'A group uses more contracted forms per thousand words. Did its members choose contraction more often, or did they have more occasions to choose?',
      text:`# Define the envelope of variation
The envelope is the set of contexts in which the alternatives under study could occur. For a comparison of I am and I’m, a stressed clause-final am in “I think I am” does not normally allow the contraction. Including every am would give some speakers more ineligible cases than others. Establish the same eligibility rule in every group.
|Constructed sample|Words|Eligible full forms|Eligible contractions
|A|10000|60|40
|B|10000|10|30
A has four contractions per thousand words and B has three. Within eligible cases A contracts 40% and B contracts 75%. The measures answer different questions. One concerns exposure to a form and the other concerns choice given an opportunity.
# Check the speaker distribution
Suppose one speaker supplied 35 of A’s 40 contractions and 15 of its 60 full forms. That speaker contracts in 35/50 eligible cases. The remaining speakers together contract in 5/50. A pooled rate can conceal this heterogeneity. To describe a typical speaker, recover individual denominators and decide how to handle speakers with no eligible tokens.
A parallel corpus aligns source texts with translations. A comparable corpus samples independently produced texts with matched design features. In translation data, several target-language choices can reflect one source passage. Alignment creates dependence and does not make the alternatives identical in meaning.`,
      task:'Compute the A–B difference in both units before and after excluding the dominant A speaker where possible. What missing quantity prevents one calculation? Design an eligibility rule for comparing must and have to. State how you would treat possession, inference, past reference and quoted speech.',
      key:'A exceeds B by one contraction per thousand words but is 35 percentage points lower among eligible cases. Removing the dominant speaker leaves A at 10%, or 65 points below B. The speaker’s total word count is unknown, so the revised rate per thousand cannot be calculated. For the modal comparison restrict first to comparable affirmative present obligations, exclude possession and inference, and code quoted speech separately. Past obligation may favor had to for grammatical reasons.'
    },
    {
      id:'discourse', title:'Whose necessity is it?',
      lead:'The same word can present a speaker’s plan, attribute a duty to someone else or make a judgment sound inevitable. A critical reading must show how the passage supports that interpretation.',
      text:`# Develop a coding scheme on a small sample
Use Emma chapter 1 as a development set. For each must record the clause subject, whose voice presents the statement, what action or conclusion follows and whether the passage supplies a source of necessity. Distinguish a proposal for action, an inference, a constraint attributed to circumstances and an unresolved use. Mark negative evidence as carefully as a supporting quotation.
In paragraph 14, repeated we must can recruit another person into a plan. It does not prove agreement. The following response and the subsequent proposal to use a carriage matter. Paragraph 21 uses you must have had to draw a conclusion about the visitor’s walk. The visitor’s reply can challenge the accuracy of that conclusion. The same second-person form could express a directive elsewhere.
# Test a rival reading
A claim about authority should identify who can propose, reject or revise a course of action. A high count of modals alone cannot establish control. A rival account might emphasize politeness or concern. Look for a case where a speaker revises a plan after another person’s objection and ask which account better predicts that sequence.
Critical discourse analysis relates textual choices to social relations. Keep three levels distinct: words in the passage, an interpretation of the fictional interaction and a historical claim about institutions. The third requires independent historical evidence.`,
      lab:concordanceLab('must',1),
      task:'Write a 700-word close reading of paragraphs 14–16 and 21–23. Retrieve each relevant paragraph by searching must or another word in the exchange. State two competing readings of the interaction, quote the response that tests each and explain how the treatment of reported thought affects the analysis.',
      key:'The repeated proposal in 14 presents visiting as shared business. The objection about walking and the carriage response in 16 qualify an account of unilateral control. The shocking walk inference in 21 meets a report of mild weather in 22, followed by another inference about damp in 23. Concern can persist despite correction. Quoted exchanges provide some evidence of uptake. A narrator’s account of a character’s thought does not by itself show that another participant heard or accepted it.'
    },
    {
      id:'paper', title:'Independent paper: audit a claim about must',
      lead:'An editor claims that the opening of Emma contains more obligations than the opening of Sense and Sensibility because it contains more instances of must. Test each step of the argument.',
      text:`# Freeze the protocol
Retain the coding rules developed on chapter 1. Treat chapters 2–6 in each novel as the comparison set. Record revisions separately and rerun the counts if you change the rules. These chapters are reserved from the coding exercise, not an independent sample of authors. The lab’s all-chapter results include chapter 1, so subtract it from both the numerator and the denominator.
For each occurrence preserve the address, enough wording to identify the clause, your function code, voice, confidence and a competing reading. If one paragraph contains two occurrences, retain both. Use the full paragraph to check whether a reporting clause changes the attributed voice. Keep ambiguous cases in a separate column.
# Assess robustness
Compute the lower obligation rate by counting only clear cases. Compute the upper rate by adding cases that could reasonably count as obligations. Compare one novel’s lower bound with the other’s upper bound. This is a sensitivity analysis of coding, not a statistical confidence interval. Also remove the chapter with the largest must count from each comparison set and report whether the form-frequency ordering survives.`,
      lab:concordanceLab('must'),
      task:`Submit a 2,200–2,800 word paper with a query log and coded appendix. State the claim, sampling frame and rules. Report raw counts, normalized rates, chapter distribution, coding bounds and two close comparisons. Include a passage that resists your preferred account. Distinguish form frequency, frequency of the coded function and the total expression of obligation by any means.
End with a 150-word editorial reply and a reproducibility check: another analyst must be able to recover every included hit from your addresses. Explain what additional evidence a historical claim would need.`,
      key:`# Audit the retrieval
Emma has 48 hits in 15,265 words. Subtract 16 in 3,324 to get 32 in 11,941, or 2.68 per thousand. Sense and Sensibility has 17 in 9,402. Subtract 2 in 1,569 to get 15 in 7,833, or 1.91 per thousand. The chapter counts from 2 to 6 are 3, 3, 11, 4, 11 and 5, 6, 2, 0, 2 respectively.
Emma has a tie. Dropping chapter 4 gives 21/8,406, or 2.50 per thousand. Dropping chapter 6 instead gives 21/9,166, or 2.29. Removing chapter 3 from the second work gives 9/6,297, or 1.43. The ordering for the written form survives both choices.
# Evaluate the inference
The form totals do not supply obligation totals. Report the classification decisions rather than copying a single supposed gold count. For instance, if clear and possible additional obligations were 10 and 4 in Emma and 7 and 3 in the second extract, the ranges would be 0.84–1.17 and 0.89–1.28 per thousand. These illustrative counts are not an annotation of the texts. Overlap would prevent a firm ordering under those coding choices. Even a stable ordering for obligation uses of must leaves have to, imperatives and other resources uncounted.
# Review
Allow five points each for reproducible retrieval, numerical accuracy, contextual evidence, robustness and the limits of the conclusion. Require an address for each quotation, a denominator for each rate and a documented decision for each disputed case. Revise the editorial reply if it generalizes from these openings to ordinary conversation.`
    }
  ]
};

function concordanceLab(initial,chapter=0) {
  return {
    html:`<figure id="concordance"><figcaption>Concordance · Jane Austen, opening chapters</figcaption>
      <label>Novel <select>${Object.keys(austenTexts).map(title=>`<option>${title}</option>`).join('')}</select></label>
      <label>Chapter selection <select><option>All six chapters</option>${[1,2,3,4,5,6].map(n=>`<option>${n}</option>`).join('')}</select></label>
      <label>Word or phrase <input type="search" maxlength="100" value="${initial}"></label>
      <p role="status"></p><div></div><ol></ol>
      <button class="secondary">Previous lines</button> <button class="secondary">Next lines</button>
      <button class="secondary">Export all matches</button></figure>`,
    start(root) {
      const lab = root.querySelector('#concordance');
      const [book,part] = lab.querySelectorAll('select');
      const [prev,next,saveLines] = lab.querySelectorAll('button');
      const input = lab.querySelector('input');
      const list = lab.querySelector('ol');
      const tokenize = s=>s.toLowerCase().match(/[a-z]+(?:'[a-z]+)*/g) || [];
      part.selectedIndex = chapter;
      let hits,offset,report;
      function show() {
        list.start = offset+1;
        list.replaceChildren(...hits.slice(offset,offset+6).map(hit=>{
          const li = document.createElement('li');
          const details = document.createElement('details');
          const title = document.createElement('summary');
          const node = document.createElement('strong');
          node.textContent = hit.node;
          title.append(`${hit.id} · ${hit.left} `,node,` ${hit.right}`);
          const paragraph = document.createElement('p');
          paragraph.textContent = hit.text;
          details.append(title,paragraph);
          li.append(details);
          return li;
        }));
        prev.disabled = !offset;
        next.disabled = offset+6>=hits.length;
        saveLines.disabled = !hits.length;
      }
      function update() {
        const query = tokenize(input.value);
        hits = [];
        offset = 0;
        let tokens=0,pairs=0,left=0,right=0;
        const rows = [];
        austenTexts[book.value].forEach((paragraphs,c)=>{
          if (part.selectedIndex && part.selectedIndex!==c+1) return;
          const before = hits.length;
          const start = tokens;
          paragraphs.forEach((text,p)=>{
            const words = tokenize(text);
            tokens += words.length;
            pairs += Math.max(0,words.length-1);
            words.forEach((word,i)=>{
              if (word===query[0] && i+1<words.length) left++;
              if (word===query[1] && i>0) right++;
              if (!query.length || !query.every((w,j)=>w===words[i+j])) return;
              const end = i+query.length;
              hits.push({id:`${c+1}.${p+1}.${i+1}`,text,node:query.join(' '),left:words.slice(Math.max(0,i-6),i).join(' '),right:words.slice(end,end+6).join(' ')});
            });
          });
          rows.push(`|${c+1}|${tokens-start}|${hits.length-before}`);
        });
        report = `${hits.length} hits in ${tokens} tokens (${(1000*hits.length/tokens).toFixed(2)} per thousand).`;
        if (query.length===2) {
          const expected = left*right/pairs;
          report += ` ${pairs} pairs; margins ${left} and ${right}; expected ${expected.toFixed(3)}; PMI ${hits.length ? Math.log2(hits.length/expected).toFixed(2) : 'not finite'}.`;
        }
        lab.querySelector('p').textContent = query.length ? report : 'Enter a word or phrase using letters a to z.';
        lab.querySelector('div').innerHTML = query.length ? reading(['|Chapter|Tokens|Hits',...rows].join('\n')) : '';
        show();
      }
      prev.onclick = ()=>{offset-=6;show();};
      next.onclick = ()=>{offset+=6;show();};
      saveLines.onclick = ()=>downloadText('LING-302-concordance',[book.value,part.value,tokenize(input.value).join(' '),report,'Chapter.Paragraph.Token\tLeft\tMatch\tRight',...hits.map(h=>[h.id,h.left,h.node,h.right].join('\t'))].join('\n'));
      input.oninput = book.onchange = part.onchange = update;
      update();
    }
  };
}

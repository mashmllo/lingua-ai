# Phase 7 · How do we know?

## Two tests, two questions

Imagine Mei has practised ten words on a computer. Today she can name nine pictures. Later, a friend asks what happened on the bus. To tell the story, Mei needs to choose what matters, find words, put them together and follow her friend’s questions.

A naming test asks **can she find a particular word?** A conversation test asks **can she get an idea across to someone?** Improvement on the first task might carry over to the second. Speech therapists call that *generalisation*. To find out whether it happened, we need to measure the second task too.

Open [Knowledge](http://127.0.0.1:3000/#knowledge) and select **Big CACTUS**. The two cards refer to the same [trial](https://pubmed.ncbi.nlm.nih.gov/31397288/). Participants improved on trained words. The study did not demonstrate better conversation from the added computer practice. Saying “the program works” would leave out the most important question. Works for which task?

## Why do studies disagree?

Choose **Everyday communication**. Compare the Big CACTUS card with the [intensive therapy trial](https://pubmed.ncbi.nlm.nih.gov/28256356/). The second study found improvement on a test of everyday verbal communication compared with waiting for treatment. Before treating those results as a disagreement, ask four questions. Researchers call these PICO.

| Question | Big CACTUS | Intensive therapy trial |
| --- | --- | --- |
| Population — who took part? | Adults with chronic aphasia after stroke | People aged 70 or younger with aphasia at least six months after stroke |
| Intervention — what did they try? | Self-managed computer practice alongside usual care | Three weeks of intensive speech and language therapy |
| Comparison — what happened to the other group? | Usual care or an attention control | Delayed treatment |
| Outcome — what did they measure? | Among other measures, a rating of conversation | Performance on everyday speaking scenarios |

A **randomised trial** uses chance to assign groups, helping make comparisons fairer. A **systematic review** follows a plan to find and assess studies together. Open [Brady and colleagues’ review](https://pubmed.ncbi.nlm.nih.gov/27245310/) and look at which groups were compared. Counting positive cards as votes would give one study extra votes whenever it reported several outcomes.

“Did not demonstrate an improvement” still leaves uncertainty. It does not establish that nobody benefited. None of these studies tested LINGUA or tells an individual how much therapy to have.

## How the software finds a card

Think of a librarian with an index card for every result.

1. **Chunking** gives naming and conversation separate cards. Each retains its study ID and source.
2. **Keyword search** recognises an exact name like Palmer. **Concept search** uses a small dictionary to connect “chatting” to “conversation”. Unfamiliar expressions can be missed.
3. **Hybrid retrieval** combines both signals. **Reranking** prioritises the requested outcome and exact PubMed identifier. Ranking describes relevance, not research quality.
4. **Grounding** means displaying the stored finding, comparison and source together. This is a simple retrieval-augmented system with fixed text. It does not ask a language model to invent an answer.
5. **Abstention** means saying there is too little support. Try “aphasia in toddlers”. An empty result only describes this small library.

The [search code](../../apps/api/evidence.py) is deliberately conservative. A vocabulary match can still be misleading. Open the original paper before relying on a summary. The [import guide](../evidence.md) explains why newly imported papers stay separate.

**Try explaining this in your own words.** A person practises naming groceries and improves. What would you measure next to see whether shopping has become easier?

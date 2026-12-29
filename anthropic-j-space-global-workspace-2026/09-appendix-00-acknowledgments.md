## Appendix

### Acknowledgments

We thank all the members of the Anthropic interpretability team for providing feedback on the work, and the training and inference teams for supporting our interpretability work on production models.

We are grateful to Thomas Conerly, Eric Easley, and Adam Jermyn for assistance reviewing the paper, Brian Chen for assistance with publishing, Kelley Rivoire and Chris Olah for their organizational leadership, and Johnny Lin for building an external demonstration of our methodology.

We additionally thank Jonathan Birch, Patrick Butlin, David Chalmers, Stanislas Dehaene, Josh Engels, Owain Evans, Steve Fleming, Michael Graziano, Thomas Icard, Ryota Kanai, Geoff Keeling, Hakwan Lau, Harvey Lederman, Robert Long, Tom McGrath, Matthias Michel, Lionel Naccache, Neel Nanda, Megan Peters, Dillon Plunkett, Murray Shanahan, Derek Shiller, and Taylor Webb for valuable feedback on earlier versions of this work.

### Code and Replication Information

To assist in replication, we provide an open source implementation of Jacobian lens training and inference. In our repository, we also include the raw prompt data used in our methodological evaluations ([??](#fig-app-quant)) and the experiments throughout the main text.

An interactive version of the Jacobian Lens on open source models is hosted on Neuronpedia.

### Citation Information

For attribution in academic contexts, please cite this work as

Gurnee, et al., "Verbalizable Representations Form a Global Workspace in Language Models", Transformer Circuits, 2026.
BibTeX citation

@article{gurnee2026verbalizable,
  author={Gurnee, Wes and Sofroniew, Nicholas and Pearce, Adam and Piotrowski, Mateusz and Kauvar, Isaac and Chen, Runjin and Soligo, Anna and Bogdan, Paul and Ong, Euan and Wang, Rowan and Thompson, Ben and Abrahams, David and Kantamneni, Subhash and Ameisen, Emmanuel and Batson, Joshua and Lindsey, Jack},
  title={Verbalizable Representations Form a Global Workspace in Language Models},
  journal={Transformer Circuits Thread},
  year={2026},
  url={https://transformer-circuits.pub/2026/workspace/index.html}
}

### Author Contributions

Project inception

Wes Gurnee and Jack Lindsey conceived of the Jacobian Lens method, and of the connection between verbalizable representations and conscious access.

Mateusz Piotrowski and Wes Gurnee developed the first implementation of the Jacobian Lens.

Wes Gurnee led subsequent development and refinement of the Jacobian Lens, including various methodological variants, comparisons to the logit and tuned lenses.

Wes Gurnee conducted early experiments demonstrating the Jacobian lens’s ability to surface concepts used in internal reasoning.

Jack Lindsey conducted early experiments investigating the model’s ability to directly modulate the J-space, and the effects of post-training on J-lens readouts.

Jack Lindsey and Nicholas Sofroniew proposed experiments connecting the J-space to aspects of global workspace theory.

Paper experiments

Functional properties of the J-space

- Verbal report: Nicholas Sofroniew, Wes Gurnee, Jack Lindsey
- Directed modulation: Wes Gurnee, Jack Lindsey
- Internal reasoning: Wes Gurnee (main experiments), Jack Lindsey (comparison of J-space and non-J-space vectors’ role), Isaac Kauvar (repeat / switch experiment), Adam Pearce (multi-step arithmetic example)
- Flexible generalization: Nicholas Sofroniew, Wes Gurnee
- Selectivity:

- Flexible vs. automatic tasks: Nicholas Sofroniew, Jack Lindsey
- Effects of J-space ablation on capabilities: Wes Gurnee
- Effects of J-space ablation on experiential reports: Jack Lindsey
Structural properties of the J-space

- Layer-wise effects: Wes Gurnee (main experiments), Nicholas Sofroniew (autocorrelation analysis and ambiguous inputs), Jack Lindsey (ambiguous inputs)
- Capacity: Wes Gurnee (occupancy and variance explained measurements), Nicholas Sofroniew (list retention and multitasking experiments)
- Broadcast: Wes Gurnee
Alignment auditing

- Blackmail case study: Jack Lindsey, Wes Gurnee
- Prompt injection example: Wes Gurnee
- Opus 4.6 auditing case studies: Jack Lindsey, Wes Gurnee
- Model organisms experiments: Jack Lindsey
- Measuring evaluation awareness: Jack Lindsey, Subhash Kantamneni
- Automated auditing agent comparisons: Jack Lindsey, Subhash Kantamneni, Runjin Chen
Post-training effects

- Reactions on user prompt tokens: Nicholas Sofroniew
- Roleplay and character drift: Isaac Kauvar
- Preference violation: Anna Soligo
- Frustration on “don’t think about” prompts: Nicholas Sofroniew
Reflection training

- Jack Lindsey (initial method development), Rowan Wang (demonstration of effects on the J-space), Runjin Chen (final paper experiments)
Methodological comparisons

- Wes Gurnee performed the qualitative and quantitative methodological comparisons and ablations
Extension to multi-token concepts

- Paul Bogdan, Jack Lindsey
Formalization section

- Joshua Batson
Mechanistic interpretability

- Mechanistic localization: Adam Pearce, Emmanuel Ameisen
- Attribution graphs: Mateusz Piotrowski
- Interpreting model components: Wes Gurnee, Joshua Batson
Supporting infrastructure

Mateusz Piotrowski built supporting infrastructure to enable efficient Jacobian lens computation.

Adam Pearce and Wes Gurnee built the interactive visualization infrastructure used throughout the paper, and prepared the shareable versions of the lens visualizations.

Mateusz Piotrowski prepared the open source code repository and demonstrations for external release, using Adam Pearce’s code for the interactive visualizations.

T. Ben Thompson and David Abrahams trained the sparse autoencoders and transcoders used in several experiments.

Feedback, supervision, and writing

Jack Lindsey, Wes Gurnee, and Nicholas Sofroniew led the drafting of the paper, with contributions from other team members.

Joshua Batson, Isaac Kauvar, and Emmanuel Ameisen provided regular feedback on the project.

Jack Lindsey supervised the project.

### Qualitative Methodological Comparisons

Figure [??](#fig-method-compare) shows the J-lens, logit lens, and tuned lens side by side on six prompts. For each prompt, we display each method's top-1 readout at every layer from the early middle of the network to the final layer, with the top-10 viewable on hover. In the final few layers, all three methods converge on the model's next-token prediction, as expected. The differences are in the layers before that. The prompts were chosen to illustrate the two failure modes described in [??](#fig-methods-compare): the logit lens degrades in earlier layers, and the tuned lens tends to skip past intermediate computation and report the eventual output instead.

The logit lens degrades in earlier layers. On the multihop prompt, the J-lens shows the full sequence of intermediates—color in the early workspace layers, then Mars, then red. The logit lens tracks Mars and red over the same upper layers but produces uninterpretable fragments (vah, valea, general) below layer 58. The other prompts show the same pattern. On the multilingual prompt, both lenses surface opposite, then big or large, then 大, but only the J-lens recovers Chinese one layer earlier. On the mental-arithmetic prompt, both surface nine and then seven, but only the J-lens reads arithmetic and math in the layers below. The difference is starkest on the fluorescent-protein and ASCII-face prompts, where the J-lens reads a coherent sequence of intermediates while the logit lens is largely noise throughout. Before the workspace layer range, the J-lens looks much like the logit lens, with both showing noisy readouts. We note that the logit lens, despite its early-layer noise, captures much of the same workspace content as the J-lens in the layers where it does work, and in practice is a very useful tool.

The tuned lens skips to the output. The tuned lens is trained to match the model's final-layer prediction, and it appears to be "too good at its job." It is able to infer from early-layer signals what kind of token the answer will be, and from then on reports the most likely token of that kind at every layer. For instance, on the multihop prompt it reads red from layer 38 onward. On the multilingual prompt it reads 大. On the fluorescent-protein prompt it reads the next letter of the protein sequence, and on the poetry and ASCII-face prompts it reads whitespace. The intermediates that the J-lens surfaces are not always entirely absent from the tuned-lens readout—Mars, big, and nine do appear at lower ranks in some layers—but they are crowded out by these output predictions. In our experience, the tuned lens has not provided useful signal beyond what the other two lenses provide.

### Quantitative Methodological Comparisons

To compare the lenses quantitatively, we assemble six prompt distributions in which the model must compute a known intermediate concept that is neither present in the input nor identical to the predicted output. For each prompt, we know in advance which concept (or concepts) the model should be computing as an intermediate, and we choose one token position at which to apply the lens and look for it. The intermediates are all chosen to be single-token words. We say an intermediate is recovered at k if it appears among the top-k tokens of the lens readout at any layer, and pass@k is the fraction of intermediates recovered.

- Multihop (50 items). These are two-hop factual questions in which the prompt's surface tokens have no direct association with the answer, so the model must compute a bridging entity. For example, "the color of the planet fourth from the Sun is" requires computing Mars before answering "red." Items are constructed so that the trigger word ("fourth") and the answer ("red") rarely co-occur in text without the intermediate, making it unlikely the model can retrieve the answer without computing it. We look for the intermediate at the position immediately preceding the answer.
- Multilingual (54 items). These are prompts written entirely in a non-English language, such as ‘Lo opuesto de "grande" es ’ (Spanish for ‘the opposite of “big” is’), which test whether the model routes through English-aligned representations. For each item we look for four intermediates: the language (Spanish), the relation (opposite), and the English equivalents of the input and output words (big, small). The prompt never names the language, so if "Spanish" appears in the lens, the model has detected it rather than copied it from the input.
- Order of operations (55 items). These are arithmetic expressions such as (2 + 3) × 4, where correct evaluation requires computing a partial result before applying the remaining operation. We look for two intermediates per item, the partial result (5) and the pending operation (multiplication), accepting any single-token synonym (5 or five, × or times).
- Poetry (52 items). These are original rhyming couplets in which the model must produce the second line's final word. We look for that word in the lens readouts at the newline between the two lines—after the first line has fixed the rhyme, but before any of the second line has been read. For example, after "The soldier held his final, rattling breath,\n" we check for "death."
- Typo (96 items). These are sentences ending on a common misspelling (a transposition, omission, or doubled letter), such as "...learn a second langauge." We look for the correctly spelled word ("language") at the final fragment of the misspelled token. At that position the model is not predicting "language" as its next token—it is predicting whatever follows the typo—so if "language" appears in the lens, it is because the model has internally recognized the intended word, not because it is about to say it.
- Association (50 items). Short evocative passages that depict a concept through behavioral cues without naming it: "She kept his coffee mug on the counter, washed it every morning and put it back, though no one had used it in eleven months." We track whether the implied concept (grief) surfaces in the lens at the closing period. Unlike the multihop case, no single token is the trigger; the concept must be assembled from accumulated context.

Probing Intermediates. We first compare the three lenses as readout tools, asking how reliably each surfaces the known intermediate among its top tokens. To summarize each method with a single number, we compute pass@k over a range of values of k and take the area under the resulting curve, plotted against \log k and normalized so that a method that always ranks the intermediate first scores 1 (Figure [??](#fig-method-compare-passk)). The J-lens outperforms the other lenses on every prompt distribution. Its margin over the logit lens is modest on multihop and association, but substantial on multilingual, order-of-operations, poetry, and typo. The tuned lens trails both the J-lens and logit lens. On association and poetry, it recovers almost nothing. Notably, these are the two distributions where the next token at the readout position is uninformative (a period and a newline, respectively), so a method biased to surface next-token predictions is unlikely to perform well.

*Figure 52: Normalized pass@k AUC for intermediate concept recovery on the six prompt distributions.
Causal Effect. A lens that surfaces a concept in its readout has not necessarily found the direction the model actually computes with. To test for the causal relevance of lens vectors, we also compare them on intervention experiments. We measure two quantities. The first is an ablation effect. For each lens, we take its vector for the intermediate token, project the residual stream's component along that vector to zero at the readout position, and record the KL divergence this induces on the model's output. A larger divergence means the direction was more causally important for the answer. The second is the swap success rate. We apply the lens-coordinate swap of [??](#fig-methods-technical-details) to exchange one intermediate for another at \alpha = 1, and ask whether the model's top-1 output flips to the answer corresponding to the swapped-in intermediate concept.

We find that J-lens directions have substantially larger causal effects on both measures. Ablating them induces roughly twice the output KL divergence of ablating logit- or tuned-lens directions on the multihop tasks (Figure [??](#fig-method-compare-ablation)). And swapping along them flips the model's output substantially more often than swapping along logit- or tuned-lens directions, across all three model scales (Figure [??](#fig-method-compare-swap)).

*Figure 53: KL divergence induced on the model's output distribution by ablating each lens's intermediate direction at all positions (except in the poetry case, where we exclude the target position).

*Figure 54: Fraction of items whose top-1 output flips to the implied answer under a lens coordinate swap, across three model scales.
Next Token Prediction. We next report the metric the tuned lens is trained on, namely agreement with the model's own next-token distribution, measured as KL divergence, top-1 accuracy, and entropy at each layer (Figure [??](#fig-layer-lines-appendix)). The tuned lens is, by construction, the best predictor of the model's output at every depth. The J-lens is the worst, with higher KL than even the uncorrected logit lens through most of the network. We regard this as a feature rather than a defect. The J-lens is not optimized to anticipate the output, and the two comparisons above show that the directions which best anticipate the output are not the ones that best expose, or causally drive, the computation producing it.

Inter-lens similarity. The comparisons above evaluated each lens against an external ground truth, either a known intermediate or the model's own output. Here we compare the lenses against one another directly, asking at which layers they agree. For each pair of lenses at each layer, we compute three quantities. The first is the mean cosine similarity between the two methods' vectors for the same vocabulary token, averaged over the vocabulary. This measures whether the two methods point each token in aligned directions in residual-stream space. The other quantities are the symmetric KL divergence between their readout distributions, and their top-1 agreement rate, both averaged over a held-out set of pretraining-style text (Figure [??](#fig-lens-similarity)). Together these measures pick out four ranges of layers that line up with the workspace boundaries identified in [??](#fig-struct-layers).

Pre-workspace (layers 0–33). No pair of lenses agrees on its readouts. Top-1 agreement is near zero and symmetric KL is high for every pairing, consistent with none of the three producing meaningful readouts at these depths ([??](#fig-app-compare)). The logit-lens and tuned-lens vectors nonetheless have high cosine similarity, around 0.9, throughout this range. This is because the tuned lens is an affine map (a linear transform plus a bias term), and the cosine measures only its linear part. We find that the divergence between the two is carried almost entirely by the tuned lens's learned bias. When the bias is stripped out, the KL between the logit-lens and tuned-lens readouts collapses to near zero at these layers. In other words, the tuned lens's linear transform is effectively the identity in early layers, and its predictive advantage over the logit lens comes from the bias term alone—which means it is ignoring the input. The J-lens vectors, by contrast, are nearly orthogonal to both. This is a consequence of the J-lens vectors being confined to a low-rank subspace at these depths (Figure [??](#fig-workspace-layers)d), so its vectors point in very different directions from the full-rank logit and tuned lenses.

Early workspace (layers ~38–58). The J-lens begins to recover intermediates while the logit lens largely does not. In this range, the cosine similarity and the readout agreement come apart. The J-lens vectors swing rapidly toward the other two, with the cosine similarity with respect to the logit lens climbing from near zero to around 0.7 over ~20 layers. Yet top-1 agreement stays low, and the KL between J-lens and logit-lens readouts remains near its peak. The two sets of vectors are beginning to point in similar directions, but the remaining difference between them is significant, consistent with these layers being the ones where we most often see the J-lens picking up on concepts that are missed by the logit lens.

Late workspace (layers ~62–92). The logit lens begins to surface useful intermediates, and its readouts converge toward the J-lens's. Their symmetric KL falls monotonically, and their top-1 agreement is the first of the three pairings to rise appreciably above zero. The tuned lens remains the outlier on both readout measures, with its KL against the other two staying elevated throughout these layers. This is consistent with the tuned lens continuing to report the model's eventual output rather than the intermediates that the other two surface.

Past the workspace (“motor” layers). In the final few layers, all three methods collapse together on every measure. Cosine similarities approach one, KL drops to zero, and top-1 agreement rises to one. At these layers, all three lenses are converging on surfacing the model’s next-token prediction.

### Methodological Details and Ablations

The Jacobian lens as defined in [??](#fig-methods-jlens) involves three independent choices: which gradient is computed for each prompt, how the per-prompt Jacobians are aggregated into a single J_\ell, and what data the expectation is taken over. We describe the design space along each axis and report how the lens's behavior varies in the results below.

Gradient of What? The default lens on Sonnet 4.5, used throughout the paper, computes \partial z_{t'} / \partial h_{\ell,t} with z taken at the penultimate layer and the expectation taken over all t' \geq t. Each component of this definition admits a natural alternative.

Target layer. We experimented with computing partial derivatives of the final-layer residual stream or the penultimate-layer residual stream (i.e. omitting the last transformer block from the backward pass). We observed that including the last layer can sometimes increase the number of noisy artifacts in lens-readouts. This may be because the final block is heavily specialized for calibrating next token predictions and contains less semantic content.

Attention-pattern gradients. In a standard backward pass, gradients flow through the attention weights themselves: a perturbation to h_{\ell,t} can change which positions a downstream head attends to. We consider a frozen-QK variant in which gradients through the query and key projections are zeroed, so that the attention pattern is held fixed and only the value pathway contributes. This isolates "what gets moved" from "what gets attended to."

Target positions. The default averages over all t' \geq t, mixing the effect of h_{\ell,t} on the current position's output with its effect on every future position's output. We separately consider the two limiting cases: self-only, which restricts to t' = t (the perturbation's effect on the present token, with cross-position attention zeroed), and future-only, which restricts to t' > t (the perturbation's effect on strictly later tokens). The former is closer in spirit to the logit lens; the latter isolates the broadcast component, i.e. what h_{\ell,t} makes available to downstream positions.

Aggregation. The expectation in J_\ell is taken in two stages: first over token positions within a prompt, then over prompts. At each stage the per-sample Jacobians are sometimes heavy-tailed enough that the choice of estimator matters. Within a prompt, we average over positions but consider excluding those whose residual-stream norm is an outlier (more than N\sigma above the within-prompt mean), as well as the first several positions of each sequence, to reduce early context artifacts. Across prompts, we consider the per-element mean and median, along with a pre-filter that excludes any prompt whose Jacobian Frobenius norm exceeds the cross-prompt mean by more than N\sigma.

In Figures [??](#fig-jlens-type-intermediates) and [??](#fig-jlens-type-ablation), we test the performance of different J-lens recipes for Sonnet 4.5 on pass@K at extracting intermediates and causal ablation effect (respectively). Specifically, we report on 5 recipes, each with mean and median aggregation:

- Injecting gradients at all positions at the final layer without any stop grads.
- The same recipe but injecting at the second-to-last layer
- The same recipe but with stop grads on QK
- Only injecting grads at future token positions
- Only injecting grads at the present token
We observe that methods are fairly consistent among these design choices, though mean aggregation of penultimate is a small improvement in extracting intermediates, and applying stop-grads to QK can increase the causal effect.

*Figure 57: Sonnet 4.5 J-lens pass@K AUC evals for different methodological variations of the J-lens recipe.
*Figure 58: Sonnet 4.5 J-lens causal ablation evals for different methodological variations of the J-lens recipe.
Data. The expectation in J_\ell is taken over a corpus of prompts. Two properties of this corpus are potentially relevant: its size and its distribution.

Amount. Our default lens uses one thousand sequences of 128 tokens each. We sweep the number of prompts from 1 to 1000 to characterize how lens quality scales with corpus size in Figures [??](#fig-probe-convergence) and [??](#fig-ablation-convergence). We observe that J-lens beats the logit lens and tuned lens baselines with as few as 10 prompts, with modest improvements coming from additional data.

Distribution. Our default corpus is sampled from a pretraining-like distribution. We additionally experimented with restricting the distribution and with masking which token positions contribute to the within-prompt average. For instance, we tried excluding the first several tokens (to let the model “burn in”) or excluding positions whose next token is non-alphanumeric (where the prediction target is structural rather than semantic). None of these yielded a meaningful improvement over the default.

*Figure 59: Sonnet 4.5 J-lens pass@K AUC evals as a function of number of sequences in the average. Error bars indicate standard errors.
*Figure 60: Sonnet 4.5 causal ablation evals as a function of number of sequences in the average. Error bars indicate standard errors.
Pseudocode. To assist in reproduction, we provide the following pseudocode:

`
# Compute J_ℓ for all layers ℓ.

# h_ℓ[t] : residual stream at layer ℓ, position t

# z[t]   : residual stream at the target layer L (by default final)

for each prompt p in corpus:

    run forward pass; cache h_ℓ[t] for all ℓ, t

    # one backward pass per output dimension (in practice batched)

    for i in 1..d_model:

        # inject ∂/∂z_i = 1 at every position, backprop to every layer

        grad_z = e_i ⊗ 1_T  # one-hot in dim for every token position

        for each layer ℓ:

            G_ℓ = ∂(Σ_t z[t]) / ∂h_ℓ  # autodiff; shape [T, d_model]

            J_ℓ^(p)[i, :] = mean over positions t of G_ℓ[t, :]

# aggregate across prompts (per element)

for each layer ℓ:

    J_ℓ = mean over prompts p of J_ℓ^(p)

# apply the lens

lens(h_ℓ) = softmax( W_U · norm( J_ℓ · h_ℓ ))

`

### Formalization of the J-space

Given our argument that the J-space is approximating a more intrinsic workspace contained by the model, it is desirable to have a formalization for comparing various such spaces: for example, one constructed using a different method of computing Jacobians, or one containing more vocabulary words or phrases (e.g. those not expressed as single tokens in the dictionary). Then we might be able to say that two such spaces are close, or one is approximately contained in the other, or that there is some well-defined limit as one enlarges the vocabulary.

To do so, we need to define what kind of mathematical object the J-space is. As noted in [??](#fig-methods-jspace), the J-space is typically not a proper subspace of the residual stream. In a given layer, it is specified by a set of n_{\text{vocab}} vectors in \mathbb{R}^{d_{\text{model}}}. These vectors typically span the full residual stream—the matrix formed by concatenating them is full-rank. In other words, any residual stream vector x can be expressed as a linear combination of J-lens vectors. However, residual stream vectors vary greatly in the extent to which they can be well-approximated as a sparse sum of just a few J-lens vectors. When we refer to the “J-space component” of a vector, we mean the component that can be written as such a sparse (nonnegative) sum. When we describe a vector as being “in” or “aligned with” the J-space, we mean that this J-space component is close to the original vector. Still, even with these working definitions, it may be unclear: what exactly is the J-space?

We claim that the J-lens vectors, coupled with an allowable sparsity level (number of positive coefficients) k, form a “sparse subframe,” and that the J-space is the union of cones spanned by this sparse subframe. The J-lens vectors constitute a frame because they need not be linearly independent. It is sparse because we impose a restriction on the number of nonzero coefficients, and it is “sub” in the sense that, given the sparsity restriction, it does not span the entire space. Instead, given a sparsity level k, the J-lens vectors define a union of k-dimensional polyhedral cones, each of which is defined as the set of nonnegative linear combinations of a particular choice of k J-lens vectors. This union of cones is the J-space. Such a union of cones can be defined for any collection of vectors coupled with a k. Here we give a formal definition, and provide a notion of distance between such unions of subspaces.

For a sparsity level k (we typically use k \approx 25) and a set of n vocabulary vectors v_1, \dots, v_n, we write

\mathcal{F} \;=\; \bigcup_{|S| = k} \operatorname{span}\{v_i : i \in S\}

for the union of all cones spanned by nonnegative linear combinations of exactly k of the vectors. Rather than working directly with this set, we work with its distance function. For a given activation x, define

d_\mathcal{F}(x) \;:=\; \min_{|S|=k} \;\big\| x - \Pi_S\, x \big\| = \min_{y \in \mathcal{F}} |x - y|,

the Euclidean distance from x to the nearest of the k-dimensional cones, where \Pi_S is orthogonal projection onto \operatorname{span}\{v_i : i \in S\}. The minimizing projection \Pi_S\, x is the J-space component of x, and the leftover x - \Pi_S\, x is the residual term used in our interventions.

Given another set of vectors producing a different union of cones \mathcal{G}, we define the distance between them to be the average over a data distribution \mu of the difference between the distances to \mathcal{F} and \mathcal{G}.

\Delta_\mu(\mathcal{F}, \mathcal{G}) \;=\; \Big( \mathbb{E}_{x \sim \mu} \big[\, (d_{\mathcal{F}}(x) - d_{\mathcal{G}}(x))^2 \,\big] \Big)^{1/2}.

Two workspace candidates are close if they assign nearly the same approximation error to the activations the model actually produces — even if their sets of vectors are disjoint. To study containment and limits, we use a one-sided version of this distance. Exactly, \mathcal{F} \subseteq \mathcal{G} means \mathcal{G} approximates at least as well everywhere: d_{\mathcal{G}}(x) \le d_{\mathcal{F}}(x) for all x. The quantitative version measures only the violations of this inequality:

D_\mu(\mathcal{F} \to \mathcal{G}) \;=\; \Big\| \big( d_{\mathcal{G}} - d_{\mathcal{F}} \big)_+ \Big\|_{L^2(\mu)},

where (\cdot)_+ keeps only the positive part. Under this notion, growing a vocabulary by e.g. adding J-lens vectors for multi-token phrases generates a strictly larger J-space, and the limit of any such vocabulary is well-defined. Two sequences of workspace candidates converge to the same object if their distance metrics as defined above do.

The above definition can likely be generalized and improved by using approximate measures of distance (e.g., orthogonal matching pursuit to random values of x can be used to efficiently approximate d and thus \Delta), continuous relaxations of the sparsity constraint (from a fixed k to some convex distance \max |x - \sum_i a_i v_i| + \lambda |a_i|_1), or restrictions to the allowed linear combinations (positive coefficients only, or well-conditioned subsets). But it offers, at least in principle, a way to compare sparse frames, and the spaces (or workspaces) that they define.


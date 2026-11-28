# The six-prime threshold

[Read the illustrated guide](https://andrewregnier.github.io/erdos-470-six-primes/)

If an odd weird number exists, it has at least six distinct prime factors. Jacob P. Liddy and Jeffrey M. Riedl reported this bound. This repository presents an independent Lean formalization and a companion site. The existence of an odd weird number remains open.

- [Reading guide](PROOF-GUIDE.md) with links to the reduction, case split, certificate checker, and final theorem.
- [Full proof and reproduction instructions](proof/README.md). The modular proof was checked with Lean 4.33.1, including the certificate that exhausts the final five-prime case.
- [Final declarations and recorded axiom audit](docs/proof.txt).
- [Original six-prime result](https://ideaexchange.uakron.edu/honors_research_projects/728/) and [the exact Left to Solve target](https://lefttosolve.com/p/Erdos470.erdos_470.variants.odd_weird_prime_div). Left to Solve tracks acceptance of its separate single-file submission.

## Website

GitHub Pages serves the static files in `docs/` from the main branch. Open `docs/index.html` locally or serve this directory with a static web server. The interactive examples use plain JavaScript; the worked example for 78,975 also works without JavaScript and respects reduced-motion preferences.

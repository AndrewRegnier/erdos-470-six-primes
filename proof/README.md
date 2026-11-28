# Replay the Lean proof

The theorem `OddWeirdSubproblems.oddWeird_primeFactors_card_ge_six` states that an odd weird natural number has at least six distinct prime factors. `OMA.solution` has exactly the type of `Erdos470.erdos_470.variants.odd_weird_prime_div`. Both declarations are in [ExactNineFive.lean](ExactNineFive.lean).

Install [Git](https://git-scm.com/downloads) and [elan](https://github.com/leanprover/elan), then run the following from this directory. The first run needs network access and disk space for the dependencies and Mathlib cache.

```sh
lake exe cache get
lake build
```

The [toolchain](lean-toolchain) selects Lean 4.33.1. The [Lake lockfile](lake-manifest.json) pins Formal Conjectures at `9097e2f90e66d2f6244209cb1c07f7120d17ec53`, Mathlib at `0df444a360eaa60ab8c11dca51a86af692955474`, and the transitive packages. The cache command retrieves precompiled dependency files. Lake builds the 80 proof modules from the Lean sources included here. To see the axiom audit again after an incremental build, run `lake env lean -j1 ExactNineFive.lean`. Both declarations should list the same axioms:

```text
'OMA.solution' depends on axioms: [propext, Classical.choice, Quot.sound]
'OddWeirdSubproblems.oddWeird_primeFactors_card_ge_six' depends on axioms: [propext, Classical.choice, Quot.sound]
```

- [SupportSplit.lean](SupportSplit.lean) reduces the theorem to ruling out primitive odd weird numbers with at most five distinct prime divisors.
- [ThreeOnceCertificate.lean](ThreeOnceCertificate.lean) and [NineThroughFourCertificate.lean](NineThroughFourCertificate.lean) check the finite cases with exactly one factor of three and with at most four distinct prime divisors when nine divides the number.
- [LiteralReplay.lean](LiteralReplay.lean) proves the soundness of the checker used by the 57 certificate modules from [LiteralPart000.lean](LiteralPart000.lean) through [LiteralPart056.lean](LiteralPart056.lean). Those modules supply the witnesses for the remaining five-prime case. The Lean kernel checks the certificate calculations via `decide +kernel`. Replay uses the embedded witness data and needs no external search output.

Lake fetches Formal Conjectures under [Apache-2.0](https://github.com/google-deepmind/formal-conjectures/blob/9097e2f90e66d2f6244209cb1c07f7120d17ec53/LICENSE) and Mathlib under [Apache-2.0](https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/LICENSE).

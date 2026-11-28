# Reading the proof

The theorem says that every odd weird number has at least six **distinct** prime divisors. It applies regardless of how large the number or its prime exponents are.

1. [PrimitiveDivisor.lean](proof/PrimitiveDivisor.lean) reduces a hypothetical counterexample to a divisor whose proper divisors are all deficient. A subset of the proper divisors summing to a divisor can be scaled to represent any multiple of it.
2. [SupportSplit.lean](proof/SupportSplit.lean) organizes the remaining cases by divisibility by nine and the number of distinct primes. The branch divisible by 15 but not by nine is handled in [ThreeOnceReplay.lean](proof/ThreeOnceReplay.lean).
3. [LiteralReplay.lean](proof/LiteralReplay.lean) proves that the checks on each search region suffice to close it. Some regions use inequalities covering many exponent choices. Others use explicit subsets of divisors. For an abundant number, finding distinct proper divisors summing to the excess proves the complement sums to the original number.
4. [LiteralPart056.lean](proof/LiteralPart056.lean) completes the linked chain of 57 certificate modules for the final five-prime case divisible by nine. [ExactNineFive.lean](proof/ExactNineFive.lean) combines it with the other branches and states the exact target.

The animation for 78,975 on the [website](https://andrewregnier.github.io/erdos-470-six-primes/) shows one explicit subset certificate. The coverage lemmas explain how the proof can exhaust infinitely many integer candidates using finitely many checks.

[Build the complete proof](proof/README.md).

# Initial risk register

Owner for all items: project maintainer. Ratings are qualitative planning estimates before mitigations, not measured incident probabilities. Review at every phase boundary.

| ID | Risk | Likelihood / impact | Planned mitigation | Acceptance evidence |
| --- | --- | --- | --- | --- |
| R01 | Recognition failure treated as a user error | High / high | Explicit uncertainty gate and confirmation | Policy tests now; pipeline integration in Phase 4 |
| R02 | Prototype mistaken for diagnosis or treatment | Medium / high | Scope shown in UI; restrict outputs and generated advice | UI and adversarial output review |
| R03 | Identifying audio or restricted data exposed | Medium / high | Synthetic default, no retained audio, consent and access controls before collection | Repository/log review; later retention and ownership tests |
| R04 | Keyboard or communication barriers prevent access | High / high | Text/selection routes, clear controls, independent AAC | Manual keyboard and assistive-technology review |
| R05 | Accents or language differences unfairly penalised | High / high | Unsupported-language handling; group-level evaluation when data permits | Separate reports and failure cases; no universal accuracy claim |
| R06 | Generated evidence or exercises contain unsupported claims | Medium / high | Deterministic fixtures first; reviewed sources and versioned content later | Source verification and generation evaluations |
| R07 | Scope overwhelms available time | High / medium | Defer P2/P3; finish a narrow vertical slice first | Phase acceptance tracker |
| R08 | Synthetic metrics presented as clinical outcomes | Medium / high | Label dataset origins and separate conclusions | Report review |
| R09 | Model timeout blocks communication | Medium / high | AAC independent of models; retry and alternative input | Provider-failure and offline checks |

Residual risks remain until corresponding controls are implemented and evaluated. Phase 1 tests cover R01's teaching policy only, not a complete application.

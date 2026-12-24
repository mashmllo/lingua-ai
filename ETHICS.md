# Ethics and data boundaries

Status: design commitments, not a certification or legal determination.

- Use only fictional fixtures in the current repository. Do not upload patient recordings, identifiers or restricted corpora.
- Keep communication choices under the user's control: edit messages, decline speech input, skip, pause and stop.
- Describe task observations without diagnosing or assigning disorder severity. A disclaimer cannot substitute for enforcing intended-use boundaries.
- Uncertain recognition must lead to clarification or another input method, not corrective feedback about a supposed mistake.
- Demonstration success does not establish clinical effectiveness. Future participant research requires appropriate institutional guidance, supervision, consent and ethics review before recruitment or collection.
- Voice data can be identifying. Before enabling persistent recordings, specify purpose, access, provider destinations, retention, revocation, export and deletion behavior. Default to no retained audio.
- Do not collect children's recordings in the prototype. Paediatric and swallowing modules remain fictional educational examples; no individual swallowing advice.
- Keep evidence provenance and limitations visible. Retrieved text is untrusted input, not an instruction source or automatic practice-policy update.
- Do not assume an English or monolingual norm applies to other language varieties. Evaluate language and accent groups separately when authorised data exists.

See the [risk register](docs/ethics/risk-register.md). These commitments must become implementation controls and tests as each feature is built.

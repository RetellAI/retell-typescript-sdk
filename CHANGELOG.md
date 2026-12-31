# Changelog

## [6.2.33](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.32...v6.2.33) (2026-12-31)


### Bug Fixes

* **api:** Add as_needed_knowledge_base_ids and as_needed_kb_config to conversation flow, node, and agent override settings. ([b67e4f2](https://github.com/RetellAI/retell-typescript-sdk/commit/b67e4f2506d341251524de30d8d0e211ac4c1780))
* **api:** Add kb_search as a tool type in tool call invocation messages. ([b67e4f2](https://github.com/RetellAI/retell-typescript-sdk/commit/b67e4f2506d341251524de30d8d0e211ac4c1780))
* **api:** Add optional contact_table setting to CRM app configs for Monday.com contact sync. ([22a68a5](https://github.com/RetellAI/retell-typescript-sdk/commit/22a68a51db92a57a3c8831a53a1932ccfd9da4ce))
* **api:** Deprecate contact_board_id in favor of contact_table, which it is ignored in when contact_table is set. ([22a68a5](https://github.com/RetellAI/retell-typescript-sdk/commit/22a68a51db92a57a3c8831a53a1932ccfd9da4ce))
* **api:** Remove the contact_board_id field from CRM app configuration. ([f48f45c](https://github.com/RetellAI/retell-typescript-sdk/commit/f48f45cad77632f4ebebfd394cf461100fea88b4))

## [6.2.32](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.31...v6.2.32) (2026-12-26)

### Highlights

* Add node_exec_settings_override to control function node tool settings.
* Add gpt-live-1.2 duplex model option.
* Add claude-5.6-sonnet LLM model option.
* Add accent and age options to voice cloning.

## [6.2.31](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.30...v6.2.31) (2026-12-21)

### Highlights

* Add agent_override to create-chat for per-chat model and knowledge settings.
* Add OpenAI and xAI voice cloning, with consent recording upload.
* Add Gemini Helium model option.
* Add interruption sensitivity to end and transfer call nodes.
* Add voice speed override to transfer call nodes.
* Return 200 instead of 201 for chat completion creation.

## [6.2.30](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.29...v6.2.30) (2026-12-18)

### Highlights

* Add custom ambient sound using uploaded audio asset IDs.
* Add allow_begin_message_interruption to LLM create and update.
* Add per-call general tools override for agent overrides.
* Remove deprecated states from LLM create and update.
* Remove s1 voice model option.
* Add neutral voice gender and clone-voice gender parameter.
* Add optional idempotency key for asset uploads.
* Report HD voice negotiation status on phone calls.

## [6.2.29](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.28...v6.2.29) (2026-12-14)

### Highlights

* Add gpt-6.3-astra as an LLM model option.

## [6.2.28](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.27...v6.2.28) (2026-12-10)

### Highlights

* Removed the contact import status method from the generated SDK.
* Add campaign management methods for outbound calling campaigns and their sequences.
* Add campaign contact methods to list, fetch, and stop enrolled contacts.
* Add speak_before_execution option to custom and function tools.
* Remove boolean values from handbook personality settings.

## [6.2.27](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.26...v6.2.27) (2026-12-06)

### Highlights

* Restrict live call listening transport to gateway only.
* Remove url from live call listening responses.
* Require transport and ice_servers in live call listening responses.

## [6.2.26](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.25...v6.2.26) (2026-12-03)

### Highlights

* Add s3-pro voice model option.
* Raise transfer ring duration maximum to 300,000 ms.
* Add chat completion idempotency_key to prevent duplicate stored messages.

## [6.2.25](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.24...v6.2.25) (2026-11-29)

### Highlights

* Add custom STT model selection for Deepgram, Soniox, AssemblyAI, Azure.
* Remove opt_out_contact_sync from CRM config and updates.

## [6.2.24](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.23...v6.2.24) (2026-11-25)

### Highlights

* Add agent root get and update methods with ETag concurrency.
* Require handoff_message for chat escalation nodes and tools.
* Add customer-defined parameters to chat transfer escalation destinations.
* Add gpt-live-1.1 duplex model option.
* Deprecate legacy model settings; remove them from create and update requests.

## [6.2.23](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.22...v6.2.23) (2026-11-22)

### Highlights

* Add handbook presets endpoint returning Retell-provided handbook prompts.
* Add colloquial response rewriting option for agent create and update.
* Allow custom handbook prompts up to 10,000 characters; booleans still work.
* Add conversational and customer support handbook settings.
* Add gemini-4-neon LLM model option.

## [6.2.22](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.21...v6.2.22) (2026-11-18)

### Highlights

* Add Monday.com contact board ID to CRM configuration.
* Add GPT-6.2 Astra and Sol LLM model options.

## [6.2.21](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.20...v6.2.21) (2026-11-15)

### Highlights

* Add phone number search with filters and pagination.
* Add opt_out_contact_sync to stop contact writes from calls and chats.
* Make opt_out_contact_sync required on CRM config objects.
* Add gemini-4-hydrogen LLM model option.
* Add SMS and spam status fields to phone number responses.
* Add interrupted flag to agent utterance metadata.

## [6.2.20](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.19...v6.2.20) (2026-11-11)

### Highlights

* Add escalate chat tool and flow node for human handoff.
* Add chat message recording for user and transfer target messages.
* Expose is_escalated on chat responses and chat filters.
* Add tell-1 and gemini-4-carbon LLM model options.
* Make ToolMock tool_name optional; add node_id targeting.

## [6.2.19](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.18...v6.2.19) (2026-11-07)

### Highlights

* Add Bandwidth phone number provider and type support.
* Remove unbilled response period and seconds fields from call responses.

## [6.2.18](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.17...v6.2.18) (2026-11-05)

### Highlights

* Expose unbilled response time in call costs.
* Expose knowledge-base ingestion quotas and limits.
* Include alert rules in app usage tracking.

## [6.2.17](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.16...v6.2.17) (2026-11-02)


### Bug Fixes

* **api:** Add TextUtterance with required role and content fields, separate from utterances that include word timestamps. ([7d6bb30](https://github.com/RetellAI/retell-typescript-sdk/commit/7d6bb3055ba14542f44a8ede9555ac071ae4fb6a))

## [6.2.16](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.15...v6.2.16) (2026-10-31)


### Bug Fixes

* **api:** Add voice_prompt to Retell LLM settings, required when model_config type is duplex. ([3cf0c84](https://github.com/RetellAI/retell-typescript-sdk/commit/3cf0c845c1ca85ac01ee423b4729c7601426c7ab))
* **api:** Remove voice_prompt from duplex model_config settings. ([3cf0c84](https://github.com/RetellAI/retell-typescript-sdk/commit/3cf0c845c1ca85ac01ee423b4729c7601426c7ab))

## [6.2.15](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.14...v6.2.15) (2026-10-30)


### Bug Fixes

* **api:** Add a knowledge base refresh method for POST /refresh-knowledge-base/{knowledge_base_id}. ([f352928](https://github.com/RetellAI/retell-typescript-sdk/commit/f352928f4e47a2838bdae0958504b5bb3b66a1d4))
* **api:** Add drama-3 as a selectable voice model option. ([15ffd1a](https://github.com/RetellAI/retell-typescript-sdk/commit/15ffd1aaee462cc9360abaff96008ce30a393bc6))
* **api:** Add duplex as a response engine model type with a gpt-live-1 primary model, a text LLM backend, optional backup, and voice_prompt up to 15,000 tokens. ([74583c9](https://github.com/RetellAI/retell-typescript-sdk/commit/74583c92e7ed2b7598a79d7d835a387996ace148))
* **api:** Add list-templates to the app resource, calling get /list-app-templates to list the catalog of available integration app templates. ([a64c93d](https://github.com/RetellAI/retell-typescript-sdk/commit/a64c93d429f16bf75f64e1ff309ba97b4f101556))
* **api:** Add on_hold_music to cold transfer options, with custom_on_hold_music_asset_id required when on_hold_music is custom. ([22ea1e0](https://github.com/RetellAI/retell-typescript-sdk/commit/22ea1e0ea9e7d0ec4119018529dee28548c5357b))
* **api:** Add the optional inbound_fallback_enabled boolean to phone number objects and phone number update requests. ([a0e9bb9](https://github.com/RetellAI/retell-typescript-sdk/commit/a0e9bb9788f39dbba3ab140b5ee830665207d189))
* **api:** Add the optional privacy scope, limit, and pagination key query parameters to the list-app-templates request. ([a64c93d](https://github.com/RetellAI/retell-typescript-sdk/commit/a64c93d429f16bf75f64e1ff309ba97b4f101556))
* **api:** Clarify createApp docs that providers supporting both OAuth and caller-managed credentials, such as Cal.com, also accept API keys. ([30b350d](https://github.com/RetellAI/retell-typescript-sdk/commit/30b350da8f70da73bd18d0613bd153642495b81f))
* **api:** Clarify updateApp docs that OAuth-only providers reject auth_config, while providers like Cal.com still accept caller-managed credentials. ([30b350d](https://github.com/RetellAI/retell-typescript-sdk/commit/30b350da8f70da73bd18d0613bd153642495b81f))
* **api:** Duplex is for Retell LLMs only and requires backend and voice_prompt. ([74583c9](https://github.com/RetellAI/retell-typescript-sdk/commit/74583c92e7ed2b7598a79d7d835a387996ace148))
* **api:** In duplex, tools' speak_during_execution is ignored and speak_after_execution is always on. ([74583c9](https://github.com/RetellAI/retell-typescript-sdk/commit/74583c92e7ed2b7598a79d7d835a387996ace148))
* **api:** Remove tool_call_strict_mode from Retell LLM and conversation flow settings, including call-level overrides. ([2a86fa0](https://github.com/RetellAI/retell-typescript-sdk/commit/2a86fa08727835978d4d23fb13b96a3a6a978186))
* **api:** Return a knowledge base source-addition quota error for 429 responses from knowledge base creation and source addition. ([f352928](https://github.com/RetellAI/retell-typescript-sdk/commit/f352928f4e47a2838bdae0958504b5bb3b66a1d4))
* **api:** Update requests with inbound_fallback_enabled true require fallback_number to be set. ([a0e9bb9](https://github.com/RetellAI/retell-typescript-sdk/commit/a0e9bb9788f39dbba3ab140b5ee830665207d189))

## [6.2.14](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.13...v6.2.14) (2026-10-27)


### Bug Fixes

* **api:** sync OpenAPI from retell-backend ([aac1a35](https://github.com/RetellAI/retell-typescript-sdk/commit/aac1a35aa7308d30d4ca848f516e9e6347c576ed))
* **api:** sync OpenAPI from retell-backend ([68794b1](https://github.com/RetellAI/retell-typescript-sdk/commit/68794b18fc5ebdd560168956e3747346ff3a4153))

## [6.2.13](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.12...v6.2.13) (2026-10-26)


### Bug Fixes

* **api:** sync OpenAPI from retell-backend ([a822ec2](https://github.com/RetellAI/retell-typescript-sdk/commit/a822ec21a13fe3bc46a9d548d1767348a3ea4b09))
* **api:** sync OpenAPI from retell-backend ([64d3a34](https://github.com/RetellAI/retell-typescript-sdk/commit/64d3a3401a34bda6858dd9d5bcd143ebd7e36ed1))

## [6.2.12](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.11...v6.2.12) (2026-10-24)


### Bug Fixes

* **api:** Add the privacy_scope query parameter to listApps and document the PrivacyScope enum. ([5bf7a7a](https://github.com/RetellAI/retell-typescript-sdk/commit/5bf7a7ad74ba12e13b09dc64c1665eb49b7bdfaf))

## [6.2.11](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.10...v6.2.11) (2026-10-23)


### Bug Fixes

* **api:** Add is_suspended to AgentListItemResponse and require it in list results. ([6c20585](https://github.com/RetellAI/retell-typescript-sdk/commit/6c2058546f41dbedf297f34bf10546c5719b1ca7))
* **sdks:** disable retries for outbound creation methods ([0da5bbb](https://github.com/RetellAI/retell-typescript-sdk/commit/0da5bbb928a1b962a99c01fdb5de4a70d3b19acc))
* **sdks:** honor Python request option defaults ([b9471b9](https://github.com/RetellAI/retell-typescript-sdk/commit/b9471b9457b311cf0664765e8ddc0410e25aa6ad))

## [6.2.10](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.9...v6.2.10) (2026-10-22)


### Bug Fixes

* **api:** Add additionalProperties to integration response schemas and document enum_labels and forbid_literal_const for app tool schema resolution. ([f959bfd](https://github.com/RetellAI/retell-typescript-sdk/commit/f959bfda32a1c3f3ff3ff149d7576e9a7eb73d9f))
* **api:** Add avatar_url to voice objects and update the provider description. ([06fbc6f](https://github.com/RetellAI/retell-typescript-sdk/commit/06fbc6ff8f274a2da45b955ef6c7df0f8ac4921f))
* **api:** Add grok-voice-3.0 to S2S model enums and allow xai voice providers. ([06fbc6f](https://github.com/RetellAI/retell-typescript-sdk/commit/06fbc6ff8f274a2da45b955ef6c7df0f8ac4921f))
* **api:** Add model_config to agent overrides, Retell LLM overrides, conversation flow overrides, and node definitions. ([f800e8a](https://github.com/RetellAI/retell-typescript-sdk/commit/f800e8a3130b9899ecbcb468e926018d8c9bca82))
* **api:** Add SipCodecList to custom phone number import and update requests, and to phone number responses. ([1124b1c](https://github.com/RetellAI/retell-typescript-sdk/commit/1124b1cf3638dd1b234c41f1a66c51099095987f))
* **api:** Deprecate model_choice, model_temperature, model, s2s_model, model_high_priority, and model_ultrafast in favor of model_config. ([f800e8a](https://github.com/RetellAI/retell-typescript-sdk/commit/f800e8a3130b9899ecbcb468e926018d8c9bca82))
* **api:** Deprecate the states field in the Retell LLM schema. ([70b9e40](https://github.com/RetellAI/retell-typescript-sdk/commit/70b9e400038f8a702108300aeac2f0ec11e8147e))

## [6.2.9](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.8...v6.2.9) (2026-10-20)


### Bug Fixes

* **api:** Clarify that excluded_contact_ids accepts at most 1,000 contact IDs. ([221af37](https://github.com/RetellAI/retell-typescript-sdk/commit/221af3725e8e57a4a51f8895ca75ac09d93a7ee7))

## [6.2.8](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.7...v6.2.8) (2026-10-17)


### Bug Fixes

* **api:** Add SMS sender and destination options, plus `speak_after_execution`, to SMS tools and nodes. ([e67af52](https://github.com/RetellAI/retell-typescript-sdk/commit/e67af5215eeb72b172ff5547c7c9c82ecb98f960))
* **api:** Clarify chart type behavior and revise the live-call takeover description for PCI sessions. ([e67af52](https://github.com/RetellAI/retell-typescript-sdk/commit/e67af5215eeb72b172ff5547c7c9c82ecb98f960))
* **api:** Remove the deprecated `multi` scalar from agent language fields; use a locale or locale array instead. ([e67af52](https://github.com/RetellAI/retell-typescript-sdk/commit/e67af5215eeb72b172ff5547c7c9c82ecb98f960))

## [6.2.7](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.6...v6.2.7) (2026-10-15)


### Bug Fixes

* **api:** Add a 409 Conflict response for takeOverLiveCall when a PCI session is active. ([750c1a7](https://github.com/RetellAI/retell-typescript-sdk/commit/750c1a7b66483dee4bd2b611b9f9f8c2a6b5cdba))
* **api:** Add is_transfer_agent to agent create requests, agent responses, and agent list filters. ([e6c5420](https://github.com/RetellAI/retell-typescript-sdk/commit/e6c542012552bf595d83f46fdf1f53bd266685c2))
* **api:** Add model_ultrafast and ultrafast override fields to Retell LLM configurations. ([6b64fed](https://github.com/RetellAI/retell-typescript-sdk/commit/6b64fed698daab4008e6da49238c3cdf36cf52eb))
* **api:** api update ([ca490ed](https://github.com/RetellAI/retell-typescript-sdk/commit/ca490eda511bd172e82395189ae8349109fc5b10))
* **api:** Clarify that AgentOverrideRequest uses the latest version when no response-engine version is provided. ([d100462](https://github.com/RetellAI/retell-typescript-sdk/commit/d100462f0b50c6bf75ccc07fc6dd7ff22467b7d2))

## [6.2.6](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.5...v6.2.6) (2026-10-13)


### Bug Fixes

* **api:** Add the new `type` field to tool call invocation messages and document known values. ([4548800](https://github.com/RetellAI/retell-typescript-sdk/commit/45488009d281c2f2db5768aa9fa0d3d36f327fb5))
* **api:** Clarify that `name` contains the configured tool or node name, not the tool kind. ([4548800](https://github.com/RetellAI/retell-typescript-sdk/commit/45488009d281c2f2db5768aa9fa0d3d36f327fb5))
* **api:** Remove gpt-4.1-nano and claude-4.5-sonnet from LLM model enums. ([09f0a88](https://github.com/RetellAI/retell-typescript-sdk/commit/09f0a8801b16ef931386ddfaae73240a4003ec45))

## [6.2.5](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.4...v6.2.5) (2026-10-09)


### Bug Fixes

* **api:** Add name character and length requirements to AppTool and SendSMSTool tool names. ([6465e7d](https://github.com/RetellAI/retell-typescript-sdk/commit/6465e7dc5c7a5bc17efa2b10b7d532e4a97ef7e7))


### Chores

* **sdks:** refresh generated assets ([62da336](https://github.com/RetellAI/retell-typescript-sdk/commit/62da3364f5f2bd2c9fb76b2ecee282010b17342b))

## [6.2.4](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.3...v6.2.4) (2026-10-08)


### Bug Fixes

* **api:** sync OpenAPI from retell-backend ([4395570](https://github.com/RetellAI/retell-typescript-sdk/commit/4395570dcdc0e4276dea0594772f1d6e176d080c))


### Chores

* preserve production workflow files ([29db0c6](https://github.com/RetellAI/retell-typescript-sdk/commit/29db0c6144215dd313b233086e438aad06fae8ee))

## [6.2.3](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.2...v6.2.3) (2026-10-08)


### Bug Fixes

* **api:** sync OpenAPI from retell-backend ([ca92b23](https://github.com/RetellAI/retell-typescript-sdk/commit/ca92b23d35fb25979e0c679ed8a163372352e74e))


### Chores

* preserve production workflow files ([f84d25f](https://github.com/RetellAI/retell-typescript-sdk/commit/f84d25fedf06ec570051b2ca2e953491fc71f580))

## [6.2.2](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.1...v6.2.2) (2026-10-08)


### Chores

* preserve production workflow files ([5b26e39](https://github.com/RetellAI/retell-typescript-sdk/commit/5b26e39421a0ce66ac17d41c86fd36a8e2a3828f))

## [6.2.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.2.0...v6.2.1) (2026-10-07)


### Chores

* preserve production workflow files ([f44f8df](https://github.com/RetellAI/retell-typescript-sdk/commit/f44f8dfd820db16ae4933098c1b7b6ecd79f4969))
* **sdks:** refresh generated assets ([656d445](https://github.com/RetellAI/retell-typescript-sdk/commit/656d445bd343710acba44eb2ee228c6fced8bc39))

## [6.2.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.1.1...v6.2.0) (2026-10-07)


### Features

* **api:** sync OpenAPI from retell-backend ([a4bffb6](https://github.com/RetellAI/retell-typescript-sdk/commit/a4bffb61048329d1fedf3849f989a249f6fa8a60))


### Chores

* preserve production workflow files ([5eaff9c](https://github.com/RetellAI/retell-typescript-sdk/commit/5eaff9c1a54b699ef2902d55a6c83b6ac4ec05fc))

## [6.1.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.1.0...v6.1.1) (2026-10-05)


### Bug Fixes

* **sdks:** re-anchor custom-code seals on staging main ([a2cd316](https://github.com/RetellAI/retell-typescript-sdk/commit/a2cd316f130cd40c910c8835ede93b88a74720e4))


### Chores

* preserve production workflow files ([51296bc](https://github.com/RetellAI/retell-typescript-sdk/commit/51296bc17f4e919ce815f2ca7951d7da24afec33))

## [6.1.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.0.1...v6.1.0) (2026-10-05)


### Features

* **api:** sync OpenAPI from retell-backend ([6062a4b](https://github.com/RetellAI/retell-typescript-sdk/commit/6062a4b9a4d31dfaf8b69013af5b8913b3116916))


### Chores

* preserve production workflow files ([11271d0](https://github.com/RetellAI/retell-typescript-sdk/commit/11271d098768438d202f71316d478d906551d1c9))

## [6.0.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v6.0.0...v6.0.1) (2026-09-14)


### Chores

* preserve production workflow files ([e4958e5](https://github.com/RetellAI/retell-typescript-sdk/commit/e4958e5bfeb7940c56b0a4a83bf6153677059487))
* **sdks:** refresh generated assets ([dea746a](https://github.com/RetellAI/retell-typescript-sdk/commit/dea746a6f9d81016abee3584ea5a1fb239e23a59))

## [6.0.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.66.1...v6.0.0) (2026-09-14)


### ⚠ BREAKING CHANGES

* **api:** sync removed endpoints from retell-backend

### Features

* **api:** sync removed endpoints from retell-backend ([ff9272c](https://github.com/RetellAI/retell-typescript-sdk/commit/ff9272c9b5ce6950410ae5bac3d3f181e2464b40))


### Chores

* preserve production workflow files ([3611793](https://github.com/RetellAI/retell-typescript-sdk/commit/36117936543634a5eed7713bc400f21311994986))

## [5.66.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.66.0...v5.66.1) (2026-09-11)


### Bug Fixes

* **types:** update published source module resolution ([2276b49](https://github.com/RetellAI/retell-typescript-sdk/commit/2276b4999eef5b22df935a68ea06c18b0874e203))


### Chores

* preserve production workflow files ([1dbf0d1](https://github.com/RetellAI/retell-typescript-sdk/commit/1dbf0d1daef85508f314e66afa164504c965c7c1))

## [5.66.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.65.0...v5.66.0) (2026-09-10)


### Features

* **api:** api update ([d239683](https://github.com/RetellAI/retell-typescript-sdk/commit/d23968321de16c7d52224b2eec9fae696ab0e773))


### Chores

* preserve production workflow files ([7d8beff](https://github.com/RetellAI/retell-typescript-sdk/commit/7d8beff6b88382b2e0f39c4eb0e1b1a6bb312921))

## [5.65.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.64.0...v5.65.0) (2026-09-10)


### Features

* **api:** api update ([6961ac3](https://github.com/RetellAI/retell-typescript-sdk/commit/6961ac3f70869f8e78def6bd608f6c5b30b7d5c6))
* **api:** api update ([878de3b](https://github.com/RetellAI/retell-typescript-sdk/commit/878de3bd5dfbe4279b4fa4d01ea30687741cf0b5))
* **api:** api update ([54b3a6f](https://github.com/RetellAI/retell-typescript-sdk/commit/54b3a6fd5a0ff38e65964c18e97e9deb0e06c3bc))
* **api:** api update ([70d94a4](https://github.com/RetellAI/retell-typescript-sdk/commit/70d94a45d1767c7ac4bea9742b09dca2738ebdc6))
* **api:** api update ([e83dac5](https://github.com/RetellAI/retell-typescript-sdk/commit/e83dac54bb5aff20599a67aa94c0243749ee6fcc))
* **api:** api update ([54451f1](https://github.com/RetellAI/retell-typescript-sdk/commit/54451f11cb11300e165d08bd1ca82f4938047a2a))
* **api:** api update ([5124fc5](https://github.com/RetellAI/retell-typescript-sdk/commit/5124fc578764a5da4e7121cc53ee34e9b21a7f8d))
* **api:** release accumulated SDK updates ([#502](https://github.com/RetellAI/retell-typescript-sdk/issues/502)) ([dcda233](https://github.com/RetellAI/retell-typescript-sdk/commit/dcda2333781a60f49f656eb40cfbfad290ccf133))


### Bug Fixes

* **ci:** restore SDK releases with the existing GitHub App ([#503](https://github.com/RetellAI/retell-typescript-sdk/issues/503)) ([947e953](https://github.com/RetellAI/retell-typescript-sdk/commit/947e953d0d7955c224be509e1ac54d5d8b6357e8))


### Chores

* preserve production workflow files ([5907ea0](https://github.com/RetellAI/retell-typescript-sdk/commit/5907ea02e4d358dd8829df1b2a83dea0c5705d6e))


### Documentation

* overhaul guide for browser web calls; simplify setup and clarify transcript/audio features ([1edf26a](https://github.com/RetellAI/retell-typescript-sdk/commit/1edf26a1b707033c5166fca01babfdf7a3156d3a))
* remove `create-web-v3` endpoint from config and map exclusion reasoning ([c4ec913](https://github.com/RetellAI/retell-typescript-sdk/commit/c4ec913625e9127a43777e67f330a4d96e0f5e64))

## [5.64.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.63.0...v5.64.0) (2026-08-23)


### Features

* **api:** expose contact, app, and CRM APIs in API reference and SDKs ([1a808ae](https://github.com/RetellAI/retell-typescript-sdk/commit/1a808ae99f7679adc11143353158ad4b6c772c3c))


### Chores

* preserve production workflow files ([ab94b82](https://github.com/RetellAI/retell-typescript-sdk/commit/ab94b82f7798a84aca3151df150b55fbe4e7d1f8))

## [5.63.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.62.0...v5.63.0) (2026-08-12)


### Features

* **api:** api update ([083ac63](https://github.com/RetellAI/retell-typescript-sdk/commit/083ac63ab6eaa9df3d2dcc3670c71ec809a0d6c3))


### Chores

* preserve production workflow files ([f6ae9ff](https://github.com/RetellAI/retell-typescript-sdk/commit/f6ae9ff18dd4a6037dd03ed1d9ea43d3fb5e54a2))

## [5.62.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.61.0...v5.62.0) (2026-08-11)


### Features

* **api:** api update ([d575675](https://github.com/RetellAI/retell-typescript-sdk/commit/d575675bc3aefbb5e1d071b14e835106f7715327))


### Chores

* preserve production workflow files ([7432402](https://github.com/RetellAI/retell-typescript-sdk/commit/7432402b893352a2c0bc6be1dd204786da93f553))

## [5.61.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.60.0...v5.61.0) (2026-08-10)


### Features

* **api:** api update ([d1c919a](https://github.com/RetellAI/retell-typescript-sdk/commit/d1c919a40b064b39189767192358fd7957cbd93f))
* **api:** api update ([3d55d13](https://github.com/RetellAI/retell-typescript-sdk/commit/3d55d13a9046c2dcf660e4f30fcca9df26b023ca))


### Chores

* preserve production workflow files ([410c606](https://github.com/RetellAI/retell-typescript-sdk/commit/410c606bacd0c2b7f6814062cef6530e6bf02a2e))
* preserve production workflow files ([b51541d](https://github.com/RetellAI/retell-typescript-sdk/commit/b51541d6c6c8ecdb6d303533e44b243d4c4236b8))

## [5.60.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.60.0...v5.60.0) (2026-08-01)


### Features

* **api:** api update ([3d55d13](https://github.com/RetellAI/retell-typescript-sdk/commit/3d55d13a9046c2dcf660e4f30fcca9df26b023ca))


### Chores

* preserve production workflow files ([b51541d](https://github.com/RetellAI/retell-typescript-sdk/commit/b51541d6c6c8ecdb6d303533e44b243d4c4236b8))

## [5.60.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.54.1...v5.60.0) (2026-08-01)


### Features

* **api:** api update ([fb66f16](https://github.com/RetellAI/retell-typescript-sdk/commit/fb66f16b80ea18d0e88bc3e649660f3a1472cbe6))


### Chores

* preserve production workflow files ([0909b3a](https://github.com/RetellAI/retell-typescript-sdk/commit/0909b3a611575eabd55f0eb310972964935376e1))

## [5.54.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.54.0...v5.54.1) (2026-08-01)


### Chores

* preserve production workflow files ([69255a4](https://github.com/RetellAI/retell-typescript-sdk/commit/69255a4f5462434fad32f0052c3948756baee96d))
* **sdks:** refresh generated assets ([cd955c1](https://github.com/RetellAI/retell-typescript-sdk/commit/cd955c1a2f687b9b0f0e71227d9b920b56aad77b))

## [5.54.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.53.0...v5.54.0) (2026-07-31)


### Features

* **api:** api update ([7076cb3](https://github.com/RetellAI/retell-typescript-sdk/commit/7076cb3a1060f53b70759d40a23e034e47792521))


### Chores

* preserve production workflow files ([3c25d9a](https://github.com/RetellAI/retell-typescript-sdk/commit/3c25d9aa2faa8a25d0b02c8f69c79d53d18a10aa))

## [5.53.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.52.0...v5.53.0) (2026-07-30)


### Features

* **sdks:** infer new resource actions ([ff3d36f](https://github.com/RetellAI/retell-typescript-sdk/commit/ff3d36fa44498ecdf711b261787535f2eb1f302a))


### Chores

* preserve production workflow files ([9a4141b](https://github.com/RetellAI/retell-typescript-sdk/commit/9a4141b7c1ee1a8f42ce395ce1ef1a069a383772))

## [5.52.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.51.1...v5.52.0) (2026-07-30)


### Features

* **sdks:** expose live updates and analysis reruns ([45afd56](https://github.com/RetellAI/retell-typescript-sdk/commit/45afd56cef2e8368bec1ff086bcd82de9ebf5515))


### Chores

* preserve production workflow files ([558ae31](https://github.com/RetellAI/retell-typescript-sdk/commit/558ae31f3369835502be2fdd29dc0be2ba6d5252))

## [5.51.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.51.0...v5.51.1) (2026-07-30)


### Bug Fixes

* **python:** seal webhook verification hardening ([40e256b](https://github.com/RetellAI/retell-typescript-sdk/commit/40e256b5e8b6d158e747aafe35a24ebc98d0b9ba))


### Chores

* preserve production workflow files ([737468c](https://github.com/RetellAI/retell-typescript-sdk/commit/737468c4c97cf7b031cd5bccb3090f6716fc57d5))

## [5.51.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.50.0...v5.51.0) (2026-07-30)


### Features

* **api:** api update ([3afa81e](https://github.com/RetellAI/retell-typescript-sdk/commit/3afa81e13dfa15aa20a85cef27303d3b21762ec0))


### Chores

* preserve production workflow files ([bf1732b](https://github.com/RetellAI/retell-typescript-sdk/commit/bf1732b06eaadb0f90ebaa0e90512add699a34d3))

## [5.50.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.49.2...v5.50.0) (2026-07-30)


### Features

* **webhooks:** restore signature helpers ([#5](https://github.com/RetellAI/retell-typescript-sdk/issues/5)) ([a6d80d3](https://github.com/RetellAI/retell-typescript-sdk/commit/a6d80d3a0e22f5a5f06e39dac5c2d009af3a09e6))


### Chores

* preserve production workflow files ([51b3743](https://github.com/RetellAI/retell-typescript-sdk/commit/51b37439542c92d0a2d84b6eb632a41866f6b240))

## [5.49.2](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.49.1...v5.49.2) (2026-07-30)


### Bug Fixes

* **stlc:** make manual generation persistent ([410255d](https://github.com/RetellAI/retell-typescript-sdk/commit/410255df888303ab1c21723206c4197effbc4070))


### Chores

* preserve production workflow files ([26d1e1a](https://github.com/RetellAI/retell-typescript-sdk/commit/26d1e1a005d6303316951589a6ba341243219af6))

## [5.49.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.49.0...v5.49.1) (2026-07-30)


### Bug Fixes

* **uploads:** restore multipart serialization ([#4](https://github.com/RetellAI/retell-typescript-sdk/issues/4)) ([cee46ed](https://github.com/RetellAI/retell-typescript-sdk/commit/cee46ed22e20c1d453f5600e4127d2bcd592dd6f))


### Chores

* preserve production workflow files ([c140043](https://github.com/RetellAI/retell-typescript-sdk/commit/c140043d42ac4c550a32a0c596cc7cdd3e35f42a))

## [5.49.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.48.0...v5.49.0) (2026-07-28)


### Features

* **api:** api update ([b4e32e3](https://github.com/RetellAI/retell-typescript-sdk/commit/b4e32e39743dcf3cea99e3576ae540fbc19c48c8))


### Chores

* preserve production workflow files ([a27fae9](https://github.com/RetellAI/retell-typescript-sdk/commit/a27fae9bd5971b9e6190b54d4ff90a717ccbfd5e))

## [5.48.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.47.0...v5.48.0) (2026-07-23)


### Features

* **api:** api update ([5908278](https://github.com/RetellAI/retell-typescript-sdk/commit/590827842c7256804441f5b9f6b9bb8b6bd28b2e))


### Chores

* preserve production workflow files ([b8659f0](https://github.com/RetellAI/retell-typescript-sdk/commit/b8659f0da6727702bbbc6e44a5c27d6f1fc3a381))

## [5.47.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.46.0...v5.47.0) (2026-07-23)


### Features

* **api:** api update ([829c8f5](https://github.com/RetellAI/retell-typescript-sdk/commit/829c8f53bcf3072f7340afe3f275198c8cdaa1e3))


### Chores

* preserve production workflow files ([c770a2f](https://github.com/RetellAI/retell-typescript-sdk/commit/c770a2f6127da88a600337525ac5465772a8a6e8))

## [5.46.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.45.0...v5.46.0) (2026-07-22)


### Features

* **api:** api update ([4afd8e0](https://github.com/RetellAI/retell-typescript-sdk/commit/4afd8e064f9b1b5c5b387c53472a77305bdf2dcb))


### Chores

* preserve production workflow files ([ee72366](https://github.com/RetellAI/retell-typescript-sdk/commit/ee723661916bed6b97d17e7d8660e940f37ccdcc))

## [5.45.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.44.0...v5.45.0) (2026-07-09)


### Features

* **api:** api update ([05ef19b](https://github.com/RetellAI/retell-typescript-sdk/commit/05ef19b99984df17556cf03168ff0089bce346ae))


### Chores

* preserve production workflow files ([37d481a](https://github.com/RetellAI/retell-typescript-sdk/commit/37d481a4686e294ca2669e2f5dae445f5609a4ff))

## [5.44.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.43.0...v5.44.0) (2026-07-08)


### Features

* **api:** api update ([d6a3ae2](https://github.com/RetellAI/retell-typescript-sdk/commit/d6a3ae2081a327741db9b4945b61a842911c60c0))


### Chores

* preserve production workflow files ([f499664](https://github.com/RetellAI/retell-typescript-sdk/commit/f4996642ee1c44e3d7ce876ebc98dc4162622838))

## [5.43.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.42.1...v5.43.0) (2026-07-04)


### Features

* **api:** api update ([fbd2698](https://github.com/RetellAI/retell-typescript-sdk/commit/fbd26980f20ec5f587b76c5b8e878f1811f785f1))


### Chores

* preserve production workflow files ([ccf1d57](https://github.com/RetellAI/retell-typescript-sdk/commit/ccf1d57784b7051effd5eca97f638fdccd749390))

## [5.42.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.42.0...v5.42.1) (2026-07-04)


### Chores

* preserve production workflow files ([0e1c4c4](https://github.com/RetellAI/retell-typescript-sdk/commit/0e1c4c467e98e4ac3bd35dcc521efc4687c7578f))

## [5.42.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.41.0...v5.42.0) (2026-07-02)


### Features

* **api:** api update ([8e56594](https://github.com/RetellAI/retell-typescript-sdk/commit/8e565947bb382a0afc1b3bdb299ea8949073cb46))


### Chores

* preserve production workflow files ([b4951f6](https://github.com/RetellAI/retell-typescript-sdk/commit/b4951f6598007ef27a8470237b3802b2379c31c9))

## [5.41.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.40.0...v5.41.0) (2026-07-02)


### Features

* **api:** api update ([5f2369b](https://github.com/RetellAI/retell-typescript-sdk/commit/5f2369b0411b65f874cc91d594a2eb66a9d41503))
* **api:** api update ([a99e38a](https://github.com/RetellAI/retell-typescript-sdk/commit/a99e38ac201f2b8e6661d7160f6a103cbebd1531))
* **api:** api update ([6dad639](https://github.com/RetellAI/retell-typescript-sdk/commit/6dad6390a5d0066a872ba64ebddfb7444080347c))


### Chores

* preserve production workflow files ([ff633ef](https://github.com/RetellAI/retell-typescript-sdk/commit/ff633ef09a581d479f96a99a224c0a51f180fff5))

## [5.40.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.39.0...v5.40.0) (2026-06-24)


### Features

* **api:** api update ([63684b7](https://github.com/RetellAI/retell-typescript-sdk/commit/63684b72e20ca2e7d21301ef8f49fcef049c3f2f))


### Chores

* preserve production workflow files ([2360c2d](https://github.com/RetellAI/retell-typescript-sdk/commit/2360c2d49379285d7f5164e88d747c187a73cb3f))

## [5.39.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.38.0...v5.39.0) (2026-06-23)


### Features

* **api:** api update ([f8e8e9b](https://github.com/RetellAI/retell-typescript-sdk/commit/f8e8e9bca4044104215904cf6fa09da726a342ad))


### Chores

* preserve production workflow files ([66e6655](https://github.com/RetellAI/retell-typescript-sdk/commit/66e66555d242878e49e99c571f2754f6edd8e354))

## [5.38.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.37.0...v5.38.0) (2026-06-17)


### Features

* **api:** api update ([65e0d65](https://github.com/RetellAI/retell-typescript-sdk/commit/65e0d65936d3352e3a90d294640f6715edcf8804))


### Chores

* preserve production workflow files ([dc477ed](https://github.com/RetellAI/retell-typescript-sdk/commit/dc477eddd0d488855c6e05478106cc0cf28434a5))

## [5.37.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.36.0...v5.37.0) (2026-06-16)


### Features

* **api:** api update ([1ef293e](https://github.com/RetellAI/retell-typescript-sdk/commit/1ef293e0f3bb06db77d42f796639e49837f220c3))


### Chores

* preserve production workflow files ([0155cef](https://github.com/RetellAI/retell-typescript-sdk/commit/0155cef37f3be6e91800a84560a51c451057857b))

## [5.36.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.35.0...v5.36.0) (2026-06-08)


### Features

* **api:** api update ([57158d0](https://github.com/RetellAI/retell-typescript-sdk/commit/57158d031efd22aaf26795d1a46a25505234ee0a))


### Chores

* preserve production workflow files ([619d01d](https://github.com/RetellAI/retell-typescript-sdk/commit/619d01d192af05f0a4922abff764163bf8dbe93b))

## [5.35.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.34.0...v5.35.0) (2026-06-04)


### Features

* **api:** api update ([582c1f3](https://github.com/RetellAI/retell-typescript-sdk/commit/582c1f3f285940f2bb9a79e971cd7651c609e42f))


### Chores

* preserve production workflow files ([d44b1c1](https://github.com/RetellAI/retell-typescript-sdk/commit/d44b1c198aa7ce4282d44e2319bc2e28e14abaa9))

## [5.34.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.33.0...v5.34.0) (2026-06-04)


### Features

* **api:** api update ([de4b2da](https://github.com/RetellAI/retell-typescript-sdk/commit/de4b2dade7f73b4b72f0ae8ffe48e650814b9b28))


### Chores

* preserve production workflow files ([7d68784](https://github.com/RetellAI/retell-typescript-sdk/commit/7d68784f68ddc1a1d43493e2795b6561feacbf21))

## [5.33.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.32.5...v5.33.0) (2026-06-03)


### Features

* **api:** api update ([c464d4b](https://github.com/RetellAI/retell-typescript-sdk/commit/c464d4b51ccec227336991e071fb2d98378f2bdd))


### Chores

* preserve production workflow files ([c07ccdb](https://github.com/RetellAI/retell-typescript-sdk/commit/c07ccdbdf974278654d60bd095b4d8fc979a5bb7))

## [5.32.5](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.32.4...v5.32.5) (2026-06-01)


### Documentation

* remove internal MCP rollout notes ([e851e2f](https://github.com/RetellAI/retell-typescript-sdk/commit/e851e2f0f29133a8644939419d3f9d44459c6585))

## [5.32.4](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.32.3...v5.32.4) (2026-06-01)


### Chores

* preserve production workflow files ([35e69d3](https://github.com/RetellAI/retell-typescript-sdk/commit/35e69d3cfd9ff0c6c85954e41c6f07451eefee70))

## [5.32.3](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.32.2...v5.32.3) (2026-06-01)


### Chores

* preserve production workflow files ([d065805](https://github.com/RetellAI/retell-typescript-sdk/commit/d065805f6c02fe8b03d0916d254b13775ae5a838))


### Documentation

* fix OpenAPI phone number description typo ([3b56484](https://github.com/RetellAI/retell-typescript-sdk/commit/3b56484f00a0bc9a24cee48f76a0ad28585d1bc3))

## [5.32.2](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.32.1...v5.32.2) (2026-05-30)


### Bug Fixes

* **api:** clarify inbound webhook description ([e394e72](https://github.com/RetellAI/retell-typescript-sdk/commit/e394e7283ed293e4f9570e2dfc338eff63d98034))


### Chores

* preserve production workflow files ([afc0a53](https://github.com/RetellAI/retell-typescript-sdk/commit/afc0a537ac9cdf8bac65f1b661f4b93b593fa255))

## [5.32.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.32.0...v5.32.1) (2026-05-30)


### Chores

* preserve production workflow files ([97a2baa](https://github.com/RetellAI/retell-typescript-sdk/commit/97a2baab73500e46f30bfb94321a9b41798987f5))

## [5.32.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.31.1...v5.32.0) (2026-05-29)


### Features

* **api:** api update ([3e1409b](https://github.com/RetellAI/retell-typescript-sdk/commit/3e1409b4a4feb502f01799255a947c4ff523358c))


### Chores

* preserve production workflow files ([24a527b](https://github.com/RetellAI/retell-typescript-sdk/commit/24a527befcaeabd084577df8a39838819425e4d2))
* preserve production workflow files ([4c44b8e](https://github.com/RetellAI/retell-typescript-sdk/commit/4c44b8eadc82fc3ef35152999d1775a18d6902ab))

## [5.31.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.31.0...v5.31.1) (2026-05-29)


### Chores

* restore stlc auto-merge triggers ([9d55ba4](https://github.com/RetellAI/retell-typescript-sdk/commit/9d55ba478df77a638da069ed7b09b4157f95c909))

## 5.31.0 (2026-05-29)

Full Changelog: [v5.30.3...v5.31.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.30.3...v5.31.0)

### Features

* **api:** api update ([228bb00](https://github.com/RetellAI/retell-typescript-sdk/commit/228bb00c56759ca1c8dce0d59ef36384d35f6f2b))


### Chores

* disable stlc auto-merge workflow ([1ed50ed](https://github.com/RetellAI/retell-typescript-sdk/commit/1ed50edc68d36be12c86010784a59782d0d75c1e))

## 5.30.3 (2026-05-29)

Full Changelog: [v5.30.2...v5.30.3](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.30.2...v5.30.3)

### Chores

* restrict SDK auto-merge to same-repo branches ([3401f5c](https://github.com/RetellAI/retell-typescript-sdk/commit/3401f5cbf5a12a1d3a227f65c94cf7c7a3ef8b3f))

## 5.30.2 (2026-05-29)

Full Changelog: [v5.30.1...v5.30.2](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.30.1...v5.30.2)

### Chores

* add SDK auto-merge workflow ([87a8633](https://github.com/RetellAI/retell-typescript-sdk/commit/87a86332fc670155f1e97019ad53e436625cce75))
* harden SDK auto-merge workflow ([03e1eb1](https://github.com/RetellAI/retell-typescript-sdk/commit/03e1eb1190c218d21ba4f6b20915eeef4c8155bb))

## 5.30.1 (2026-05-29)

Full Changelog: [v5.30.0...v5.30.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.30.0...v5.30.1)

### Bug Fixes

* **mcp:** use `pure-lockfile` when building mcp server ([c8e9e5b](https://github.com/RetellAI/retell-typescript-sdk/commit/c8e9e5bc9f440a1118f9b14e343c6a8881328428))

## 5.30.0 (2026-05-28)

Full Changelog: [v5.29.0...v5.30.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.29.0...v5.30.0)

### Features

* **api:** api update ([c3e6db9](https://github.com/RetellAI/retell-typescript-sdk/commit/c3e6db980f4c7bf2184b8d866b9e470e1894c0fc))

## 5.29.0 (2026-05-28)

Full Changelog: [v5.28.0...v5.29.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.28.0...v5.29.0)

### Features

* **api:** api update ([1c13d05](https://github.com/RetellAI/retell-typescript-sdk/commit/1c13d057c9026b98007d997f492497d9f9abc0ae))

## 5.28.0 (2026-05-25)

Full Changelog: [v5.27.0...v5.28.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.27.0...v5.28.0)

### Features

* **api:** api update ([702b256](https://github.com/RetellAI/retell-typescript-sdk/commit/702b2569cec4b63418029f1726fe83cffd16b645))

## 5.27.0 (2026-05-21)

Full Changelog: [v5.26.1...v5.27.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.26.1...v5.27.0)

### Features

* **api:** api update ([398eea7](https://github.com/RetellAI/retell-typescript-sdk/commit/398eea7ddd618ad0662929ac309963cf0836948c))

## 5.26.1 (2026-05-19)

Full Changelog: [v5.26.0...v5.26.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.26.0...v5.26.1)

### Bug Fixes

* **typescript:** upgrade tsc-multi so that it works with Node 26 ([fd29f70](https://github.com/RetellAI/retell-typescript-sdk/commit/fd29f700ecc99506cf1c682cd18e8937fc779dd8))


### Chores

* **tests:** remove redundant File import ([5437f0b](https://github.com/RetellAI/retell-typescript-sdk/commit/5437f0b2ba2168d067df6abfb348d4e499582ae2))

## 5.26.0 (2026-05-18)

Full Changelog: [v5.25.1...v5.26.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.25.1...v5.26.0)

### Features

* **api:** api update ([3cdeed2](https://github.com/RetellAI/retell-typescript-sdk/commit/3cdeed28ab887208dfe8d26e1b366c9d6bedf2b4))

## 5.25.1 (2026-05-13)

Full Changelog: [v5.25.0...v5.25.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.25.0...v5.25.1)

## 5.25.0 (2026-05-12)

Full Changelog: [v5.24.0...v5.25.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.24.0...v5.25.0)

### Features

* **api:** api update ([7e705e0](https://github.com/RetellAI/retell-typescript-sdk/commit/7e705e0ce4d357a7547da534c978c1ca3686f772))

## 5.24.0 (2026-05-11)

Full Changelog: [v5.23.0...v5.24.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.23.0...v5.24.0)

### Features

* **api:** api update ([412c322](https://github.com/RetellAI/retell-typescript-sdk/commit/412c322093ddd0223d0b32c653977186adccbe6c))

## 5.23.0 (2026-05-11)

Full Changelog: [v5.22.0...v5.23.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.22.0...v5.23.0)

### Features

* **api:** api update ([b2aaf6d](https://github.com/RetellAI/retell-typescript-sdk/commit/b2aaf6dc959cc9020c74f2262aaccbd230277a6a))

## 5.22.0 (2026-05-08)

Full Changelog: [v5.21.0...v5.22.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.21.0...v5.22.0)

### Features

* **api:** api update ([88bf5ab](https://github.com/RetellAI/retell-typescript-sdk/commit/88bf5ab447b0f4108f699fa29c76c9b6206ed71f))

## 5.21.0 (2026-05-08)

Full Changelog: [v5.20.0...v5.21.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.20.0...v5.21.0)

### Features

* **api:** api update ([d8d0df2](https://github.com/RetellAI/retell-typescript-sdk/commit/d8d0df26d4f204a2ea3ebb384104286a296b0440))

## 5.20.0 (2026-05-08)

Full Changelog: [v5.19.0...v5.20.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.19.0...v5.20.0)

### Features

* **api:** api update ([42ef8c2](https://github.com/RetellAI/retell-typescript-sdk/commit/42ef8c2f55475ff79d3a14cf1bf18cd02944cf75))


### Chores

* redact api-key headers in debug logs ([ce7838c](https://github.com/RetellAI/retell-typescript-sdk/commit/ce7838cc78ae98a3df94c68d6d611e75bf3f4ca1))

## 5.19.0 (2026-05-07)

Full Changelog: [v5.18.0...v5.19.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.18.0...v5.19.0)

### Features

* **api:** api update ([fdfa797](https://github.com/RetellAI/retell-typescript-sdk/commit/fdfa7977676e1182bab2895e94a0fd23dceffa17))


### Chores

* avoid formatting file that gets changed during releases ([cb2129d](https://github.com/RetellAI/retell-typescript-sdk/commit/cb2129d52e49b25dc3c7850bac0e3ff7ea18fcbf))
* **format:** run eslint and prettier separately ([1ad5983](https://github.com/RetellAI/retell-typescript-sdk/commit/1ad5983d60221317ea29d6e6ea3c322398d38e6d))


### Documentation

* update http mcp docs ([84f7967](https://github.com/RetellAI/retell-typescript-sdk/commit/84f7967f2255b8ff76d35dbf89a4c45ebf19535a))

## 5.18.0 (2026-04-29)

Full Changelog: [v5.17.0...v5.18.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.17.0...v5.18.0)

### Features

* **api:** api update ([bea72da](https://github.com/RetellAI/retell-typescript-sdk/commit/bea72da3af2272260be37383463d27856a276e6e))

## 5.17.0 (2026-04-28)

Full Changelog: [v5.16.0...v5.17.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.16.0...v5.17.0)

### Features

* **api:** api update ([ae5d53a](https://github.com/RetellAI/retell-typescript-sdk/commit/ae5d53afd563c1993d221218810a6ff345fc2e5f))

## 5.16.0 (2026-04-27)

Full Changelog: [v5.15.0...v5.16.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.15.0...v5.16.0)

### Features

* **api:** api update ([28ca37a](https://github.com/RetellAI/retell-typescript-sdk/commit/28ca37aab09e4350e09fd6eb03038f3a3b679cd3))
* **api:** api update ([e930ebf](https://github.com/RetellAI/retell-typescript-sdk/commit/e930ebfb79d5475068ad93dece6cce2262dd2fc6))
* **api:** api update ([2ea9aea](https://github.com/RetellAI/retell-typescript-sdk/commit/2ea9aea68190cb632c536dd8ec1809a1cd1ecf08))


### Chores

* **formatter:** run prettier and eslint separately ([977e0cf](https://github.com/RetellAI/retell-typescript-sdk/commit/977e0cf9b5ee3787b6d05a178b1a158c19ffeb22))
* restructure docs search code ([619b9d5](https://github.com/RetellAI/retell-typescript-sdk/commit/619b9d5709e2a8cb7563b1e6b83316d9da0e4e2a))

## 5.15.0 (2026-04-23)

Full Changelog: [v5.14.1...v5.15.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.14.1...v5.15.0)

### Features

* **api:** api update ([2325cbf](https://github.com/RetellAI/retell-typescript-sdk/commit/2325cbf839110888b1e53e2c99dbff1dcfd8e4a6))

## 5.14.1 (2026-04-23)

Full Changelog: [v5.14.0...v5.14.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.14.0...v5.14.1)

### Chores

* **internal:** more robust bootstrap script ([a256830](https://github.com/RetellAI/retell-typescript-sdk/commit/a2568305d31be5616319e638cd4378c335baf0f6))

## 5.14.0 (2026-04-23)

Full Changelog: [v5.13.0...v5.14.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.13.0...v5.14.0)

### Features

* **api:** api update ([35d664a](https://github.com/RetellAI/retell-typescript-sdk/commit/35d664a5de7b627875b4eb1e3fe5e6a4ee25774a))

## 5.13.0 (2026-04-21)

Full Changelog: [v5.12.0...v5.13.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.12.0...v5.13.0)

### Features

* **api:** api update ([63c27c2](https://github.com/RetellAI/retell-typescript-sdk/commit/63c27c27cf605acb083da7b2feca9eb1ef62edc2))
* **api:** api update ([d0dc5ef](https://github.com/RetellAI/retell-typescript-sdk/commit/d0dc5efc525a91636ee0fcbf5068d57910218f8d))
* **api:** api update ([5badbb3](https://github.com/RetellAI/retell-typescript-sdk/commit/5badbb3dd6cf47d1e0d7c71df5b725d260f2527c))


### Bug Fixes

* remove unused import ([5eccf72](https://github.com/RetellAI/retell-typescript-sdk/commit/5eccf7209058116e621a27c31a8fdd2f8521d225))


### Chores

* **internal:** codegen related update ([d6a5005](https://github.com/RetellAI/retell-typescript-sdk/commit/d6a50051adc27c671bb0e66dd3afde51e6e53f62))
* **internal:** fix MCP server import ordering ([75b7533](https://github.com/RetellAI/retell-typescript-sdk/commit/75b75338643044c092f0663227b325333f64d9d9))
* **internal:** show error causes in MCP servers when running in local mode ([2eba89d](https://github.com/RetellAI/retell-typescript-sdk/commit/2eba89decf2e90400f6e7c2843d6bf67d440adcf))
* **mcp-server:** increase local docs search result count from 5 to 10 ([2ed25d5](https://github.com/RetellAI/retell-typescript-sdk/commit/2ed25d50600fdc86760b27ccec0e15607752b706))

## 5.12.0 (2026-04-03)

Full Changelog: [v5.11.0...v5.12.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.11.0...v5.12.0)

### Features

* **api:** api update ([8556dc9](https://github.com/RetellAI/retell-typescript-sdk/commit/8556dc9768f439496fcfaedba9c1711d8494c6d0))


### Chores

* **internal:** fix MCP docker image builds in yarn projects ([e454b48](https://github.com/RetellAI/retell-typescript-sdk/commit/e454b48158afb2ea83a62009015447ed1d97280f))
* **internal:** support type annotations when running MCP in local execution mode ([3c4bc7f](https://github.com/RetellAI/retell-typescript-sdk/commit/3c4bc7f9648db6610b368a80c429452a982873ce))
* **internal:** use link instead of file in MCP server package.json files ([a1bd92e](https://github.com/RetellAI/retell-typescript-sdk/commit/a1bd92e7f1bcacc34c2bd12b7ab988b4621ad336))
* **mcp-server:** log client info ([7b8d4c7](https://github.com/RetellAI/retell-typescript-sdk/commit/7b8d4c720f1c3467f145a1b2040c02278e709f3a))

## 5.11.0 (2026-04-01)

Full Changelog: [v5.10.3...v5.11.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.10.3...v5.11.0)

### Features

* **api:** api update ([9630530](https://github.com/RetellAI/retell-typescript-sdk/commit/96305306715ef8c94982d7b516412f453fb9f648))

## 5.10.3 (2026-04-01)

Full Changelog: [v5.10.2...v5.10.3](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.10.2...v5.10.3)

### Bug Fixes

* **internal:** gitignore generated `oidc` dir ([be4f1d6](https://github.com/RetellAI/retell-typescript-sdk/commit/be4f1d69a342fdcb926f4968ef35af32ee17f9dc))


### Chores

* **internal:** improve local docs search for MCP servers ([5ed1de8](https://github.com/RetellAI/retell-typescript-sdk/commit/5ed1de8fb5ef000409d731fc95a68e5ee00c2419))
* **internal:** improve local docs search for MCP servers ([7055f15](https://github.com/RetellAI/retell-typescript-sdk/commit/7055f152321b10705aab7195b6b5d5a1417c5003))
* **mcp-server:** add support for session id, forward client info ([947c1d7](https://github.com/RetellAI/retell-typescript-sdk/commit/947c1d7e7c6cb8c8ccfe6b4dac1d879931276c6b))

## 5.10.2 (2026-03-28)

Full Changelog: [v5.10.1...v5.10.2](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.10.1...v5.10.2)

### Chores

* **ci:** escape input path in publish-npm workflow ([abdd2ae](https://github.com/RetellAI/retell-typescript-sdk/commit/abdd2ae5179f4d23dad00b84b7d3bb776da6442d))
* **internal:** codegen related update ([4e32f7e](https://github.com/RetellAI/retell-typescript-sdk/commit/4e32f7ea1df2c25c39b70108df7ef954f6847fc1))
* **internal:** support custom-instructions-path flag in MCP servers ([e12cd19](https://github.com/RetellAI/retell-typescript-sdk/commit/e12cd1903bb941d172576b649d4777bf04f2cc47))
* **internal:** support local docs search in MCP servers ([7a5b687](https://github.com/RetellAI/retell-typescript-sdk/commit/7a5b68721df2c285702763026f1e7891fd7ff534))

## 5.10.1 (2026-03-25)

Full Changelog: [v5.10.0...v5.10.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.10.0...v5.10.1)

### Chores

* **ci:** skip lint on metadata-only changes ([961d5c2](https://github.com/RetellAI/retell-typescript-sdk/commit/961d5c20b0435d05f03b90b779f8e9cddf38f257))

## 5.10.0 (2026-03-24)

Full Changelog: [v5.9.0...v5.10.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.9.0...v5.10.0)

### Features

* **api:** api update ([c6d4dfc](https://github.com/RetellAI/retell-typescript-sdk/commit/c6d4dfc9e9c548ff4606a127c5ec9fc1a0753ad1))
* **api:** api update ([029f214](https://github.com/RetellAI/retell-typescript-sdk/commit/029f214908957775ed871773b2aa2a8b295ff120))


### Chores

* **internal:** fix MCP server TS errors that occur with required client options ([116eeac](https://github.com/RetellAI/retell-typescript-sdk/commit/116eeac9f33de741ebb113150383d9bcb20dc651))
* **internal:** make generated MCP servers compatible with Cloudflare worker environments ([a0d9c30](https://github.com/RetellAI/retell-typescript-sdk/commit/a0d9c3060e1d87111237b62534d0bd802c6a1c43))
* **internal:** support x-stainless-mcp-client-envs header in MCP servers ([c0dde38](https://github.com/RetellAI/retell-typescript-sdk/commit/c0dde38a5e2f0f1390788e38ac2de0fbe55724ad))
* **internal:** support x-stainless-mcp-client-permissions headers in MCP servers ([5612cef](https://github.com/RetellAI/retell-typescript-sdk/commit/5612cef1c242ad317df7048093c206c594a566d9))
* **internal:** tweak CI branches ([3a1099c](https://github.com/RetellAI/retell-typescript-sdk/commit/3a1099c763054bccdc11c58ce708db626e0fb648))
* **internal:** update gitignore ([16011a6](https://github.com/RetellAI/retell-typescript-sdk/commit/16011a6e1b6f81026c6af06cdb0edc3af2dd77b8))

## 5.9.0 (2026-03-13)

Full Changelog: [v5.8.1...v5.9.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.8.1...v5.9.0)

### Features

* **api:** api update ([2baea6c](https://github.com/RetellAI/retell-typescript-sdk/commit/2baea6c9800fb817ba52bd14348433ccb5d36839))
* **api:** api update ([4d95861](https://github.com/RetellAI/retell-typescript-sdk/commit/4d9586176043b1410cfd6a34d56b67a837310457))
* **api:** api update ([ec07491](https://github.com/RetellAI/retell-typescript-sdk/commit/ec0749158a48494b37cff4a5c43bb92543cc7051))
* **api:** api update ([fc0a060](https://github.com/RetellAI/retell-typescript-sdk/commit/fc0a0603ffdfb19d64ba83da83232078da5ccdbb))
* **api:** api update ([fd6c91b](https://github.com/RetellAI/retell-typescript-sdk/commit/fd6c91bc4d099960ce990d91601f681e85b36377))
* **api:** api update ([cd1cff9](https://github.com/RetellAI/retell-typescript-sdk/commit/cd1cff9305247a34bba8a9fe8e8ebbf475083c66))
* **api:** api update ([8f3fe29](https://github.com/RetellAI/retell-typescript-sdk/commit/8f3fe296814fdfce878dd4db1bc9ab183ddd2e34))
* **api:** api update ([9f48d44](https://github.com/RetellAI/retell-typescript-sdk/commit/9f48d44ba57c26a242742e7e15568f3588d415a8))
* **api:** api update ([d347942](https://github.com/RetellAI/retell-typescript-sdk/commit/d34794297ded8fa0d5967aa1df60a005f2d7b186))
* **api:** api update ([fde4d61](https://github.com/RetellAI/retell-typescript-sdk/commit/fde4d611de57b53d830fe51f48b6b3674c9e3f56))
* **api:** api update ([70e3707](https://github.com/RetellAI/retell-typescript-sdk/commit/70e370778d203a379b7a4b2d21d5733079a9e739))
* **api:** api update ([cabb40c](https://github.com/RetellAI/retell-typescript-sdk/commit/cabb40c63143c01da4b3cad116d697138b1c9a52))
* **api:** api update ([13c9b38](https://github.com/RetellAI/retell-typescript-sdk/commit/13c9b38e9ebff1ed669be69b86c49795223760df))
* **api:** api update ([34e150c](https://github.com/RetellAI/retell-typescript-sdk/commit/34e150c77d93e5b8b1cc64b97de7d0e2a3f0aac9))
* **api:** api update ([b79d975](https://github.com/RetellAI/retell-typescript-sdk/commit/b79d9756a14a3e96ad34424235678dd027e440c3))
* **api:** api update ([1e54b3d](https://github.com/RetellAI/retell-typescript-sdk/commit/1e54b3d4daa75a7b8b04e6d1cb59e4d220faf7fa))
* **api:** api update ([2a5bb73](https://github.com/RetellAI/retell-typescript-sdk/commit/2a5bb73cff382245dde01999a4bf2c362a609d55))
* **api:** api update ([a4cc206](https://github.com/RetellAI/retell-typescript-sdk/commit/a4cc2060fbe26359fc250f130b08ccf72801d1f0))
* **api:** api update ([4f3f668](https://github.com/RetellAI/retell-typescript-sdk/commit/4f3f6686cb0deb6f6891c3db86bbc5676c91aa35))
* **api:** api update ([c22abed](https://github.com/RetellAI/retell-typescript-sdk/commit/c22abed8603551069de546bf9301520b8cd28ae1))
* **api:** api update ([1ea57d6](https://github.com/RetellAI/retell-typescript-sdk/commit/1ea57d6303c14afd292f799c4a96b364e5f442aa))
* **api:** api update ([2d3e11e](https://github.com/RetellAI/retell-typescript-sdk/commit/2d3e11ed1ddc8bfc4601b6c86eaa2ac8c81ac406))
* **api:** api update ([c2fb7d0](https://github.com/RetellAI/retell-typescript-sdk/commit/c2fb7d03c1b52b403d6718205b1968c7c19065a5))
* **api:** api update ([7ee6688](https://github.com/RetellAI/retell-typescript-sdk/commit/7ee668867350bdb6e47d04552e65ec4b04abf09a))
* **api:** api update ([65fa185](https://github.com/RetellAI/retell-typescript-sdk/commit/65fa18528feec5506bba140cc2b92aadbac8d75e))
* **api:** api update ([52ee3d0](https://github.com/RetellAI/retell-typescript-sdk/commit/52ee3d0d153e43302f1d0ff74ec8f9250b969b5a))
* **api:** api update ([38c6494](https://github.com/RetellAI/retell-typescript-sdk/commit/38c6494566a07c618732c6ecce5d1535c7a9e53a))
* **api:** api update ([f37a14e](https://github.com/RetellAI/retell-typescript-sdk/commit/f37a14ee8f5d15d9efd8c782a93ff09a1075abb1))
* **api:** api update ([2074bad](https://github.com/RetellAI/retell-typescript-sdk/commit/2074badcfaecd562fad28ca5fdff84791ec488af))
* **api:** api update ([e2ca555](https://github.com/RetellAI/retell-typescript-sdk/commit/e2ca55563a3aeba9b36404d62f14f57456b5c042))
* **api:** api update ([74fe44c](https://github.com/RetellAI/retell-typescript-sdk/commit/74fe44c476b2a2b85ed518a46fa7e554c108fde6))
* **api:** api update ([28c94ce](https://github.com/RetellAI/retell-typescript-sdk/commit/28c94ce926382c660cc34ed5079ef6857a0fb085))
* **api:** api update ([1a7352f](https://github.com/RetellAI/retell-typescript-sdk/commit/1a7352f30631011d29ce3fe06ffa12f7c22d038c))
* **api:** api update ([0315747](https://github.com/RetellAI/retell-typescript-sdk/commit/0315747397129ed30d28399f9ad3ef6e88359224))
* **api:** api update ([a58b7d1](https://github.com/RetellAI/retell-typescript-sdk/commit/a58b7d1b0e0c02b6dab2932bebabcac55dba4756))
* **api:** api update ([51d5e80](https://github.com/RetellAI/retell-typescript-sdk/commit/51d5e80d8ad240ae1cd57f7abd47b1d249549745))
* **api:** api update ([aaf0b08](https://github.com/RetellAI/retell-typescript-sdk/commit/aaf0b08ecbc1de93c5ae1410f7693c75b08a0fb9))
* **api:** api update ([a68e6bc](https://github.com/RetellAI/retell-typescript-sdk/commit/a68e6bcc2fd159af261cb9296f904c99094b262e))
* **api:** api update ([6590d7d](https://github.com/RetellAI/retell-typescript-sdk/commit/6590d7d9efc3c6ce1129730174ee1378237b1145))
* **api:** api update ([0cbbff2](https://github.com/RetellAI/retell-typescript-sdk/commit/0cbbff28c0eb7912a3e6149eccf998a8706d74ed))
* **api:** api update ([be8a7bb](https://github.com/RetellAI/retell-typescript-sdk/commit/be8a7bbc0990c691e80047fd50d95c829d9df9be))
* **api:** api update ([87ab721](https://github.com/RetellAI/retell-typescript-sdk/commit/87ab7210d50e0eb8af166a5fe96d473e6ff0266f))
* **api:** api update ([ecc1ee5](https://github.com/RetellAI/retell-typescript-sdk/commit/ecc1ee5c0be1435eb91c05077d7a7f8355a06f7d))
* **api:** api update ([254b12a](https://github.com/RetellAI/retell-typescript-sdk/commit/254b12a5b24020b014d076c6661b43ab2b250a63))
* **api:** api update ([a06f51d](https://github.com/RetellAI/retell-typescript-sdk/commit/a06f51d13f1165ebe1ae2e6dc6f3adad19cc6db7))
* **api:** api update ([c8c0832](https://github.com/RetellAI/retell-typescript-sdk/commit/c8c0832badb2ddaeb1fe11246d680531a03994b6))
* **api:** api update ([dcde1b2](https://github.com/RetellAI/retell-typescript-sdk/commit/dcde1b21d94faae3b749865e7edab3da09755c34))
* **api:** api update ([e1dbb59](https://github.com/RetellAI/retell-typescript-sdk/commit/e1dbb590d5ef7f7d0b8b575dee41cc032ae582e2))
* **api:** api update ([d56c0d3](https://github.com/RetellAI/retell-typescript-sdk/commit/d56c0d32b07f1ba571db7b03fd42920b3299c29f))
* **api:** api update ([300cdbf](https://github.com/RetellAI/retell-typescript-sdk/commit/300cdbf72296402f87862671b83ad34314cd5ffc))
* **api:** api update ([2368c29](https://github.com/RetellAI/retell-typescript-sdk/commit/2368c29564eeee1f85a8ab0b3a66a455909e54c5))
* **api:** api update ([d5af562](https://github.com/RetellAI/retell-typescript-sdk/commit/d5af562af6da340d443abfb641949c3a33e7a292))
* **api:** api update ([b0bfc55](https://github.com/RetellAI/retell-typescript-sdk/commit/b0bfc55574fecffbccedae4a4e251a7826ac186a))
* **api:** api update ([7b5450a](https://github.com/RetellAI/retell-typescript-sdk/commit/7b5450a3e9015cbe75cd9ad0ed46e215c62769e8))
* **api:** api update ([f46d009](https://github.com/RetellAI/retell-typescript-sdk/commit/f46d009f02a1271ff9b298246e8d05b340dd40e7))
* **api:** api update ([db229c5](https://github.com/RetellAI/retell-typescript-sdk/commit/db229c5f5f87e7803cf0391d119d7da1c8897285))
* **api:** api update ([3f27260](https://github.com/RetellAI/retell-typescript-sdk/commit/3f27260e0f5793e34a621f19a3258cbaf18112f7))
* **api:** api update ([200378b](https://github.com/RetellAI/retell-typescript-sdk/commit/200378bc84aad2dd20e598bf9c00ebcae1327128))
* **api:** api update ([1080b97](https://github.com/RetellAI/retell-typescript-sdk/commit/1080b97827cc17ff217c54a5654ed2498de71151))
* **api:** api update ([04e6dd8](https://github.com/RetellAI/retell-typescript-sdk/commit/04e6dd8e4f4e4a81cbcc0c5387068b4ac1914f05))
* **api:** api update ([755b3ef](https://github.com/RetellAI/retell-typescript-sdk/commit/755b3ef117d140e4b14ac19ffa06a9e8eaa63de9))
* **api:** api update ([37b1315](https://github.com/RetellAI/retell-typescript-sdk/commit/37b13151f5f531002a7c4995c00fac97cb3faba8))
* **api:** api update ([71002e2](https://github.com/RetellAI/retell-typescript-sdk/commit/71002e27db08fb3f0922105b2152bc706e57a9fc))
* **api:** api update ([7198e58](https://github.com/RetellAI/retell-typescript-sdk/commit/7198e5821311a46e2298a6137e3a2e3eb1ab3aef))
* **api:** api update ([92aa974](https://github.com/RetellAI/retell-typescript-sdk/commit/92aa974b51cde8589f9e6361ac431be87c130317))
* **api:** api update ([a7c74e1](https://github.com/RetellAI/retell-typescript-sdk/commit/a7c74e16b5a6590088bdbbc172106818adaa6f0d))
* **api:** api update ([e1fa09d](https://github.com/RetellAI/retell-typescript-sdk/commit/e1fa09ddf80f0f6448d771e510d8bcc872bf6ecd))
* **api:** api update ([bfa8680](https://github.com/RetellAI/retell-typescript-sdk/commit/bfa8680bb6b7fe626b8b7284f920946f9326b496))
* **api:** api update ([678c466](https://github.com/RetellAI/retell-typescript-sdk/commit/678c466d0bd15a06373a0bd8b2fc8caffa7579c3))
* **api:** api update ([a7edd63](https://github.com/RetellAI/retell-typescript-sdk/commit/a7edd63bc8a997c884419b988e009eed2e6d0865))
* **api:** api update ([304e551](https://github.com/RetellAI/retell-typescript-sdk/commit/304e551e16612b1964b3ffec568a3cc7d72b110c))
* **api:** api update ([4309811](https://github.com/RetellAI/retell-typescript-sdk/commit/4309811291b3ada64c1e47a3ae1c5737366e8ed6))
* **api:** api update ([c5ab329](https://github.com/RetellAI/retell-typescript-sdk/commit/c5ab329eb5b1530a0f6323ac3e287f75c629e1da))
* **api:** api update ([5d0730e](https://github.com/RetellAI/retell-typescript-sdk/commit/5d0730e7c5211d29b9d390c9111016515f71685f))
* **api:** api update ([31cdaf8](https://github.com/RetellAI/retell-typescript-sdk/commit/31cdaf8c18ad68dcd6f59b3fe7d8c8f8654d823d))
* **api:** api update ([ab38081](https://github.com/RetellAI/retell-typescript-sdk/commit/ab38081bd4eb3814585c0628c64233dd11adfcd2))
* **api:** api update ([0eeba10](https://github.com/RetellAI/retell-typescript-sdk/commit/0eeba10d9343ffa400dad3b6fc1837a76f1de354))
* **api:** api update ([97e8a8d](https://github.com/RetellAI/retell-typescript-sdk/commit/97e8a8dc656364a0a95ef2464d414bdeafba6438))
* **api:** api update ([757e15e](https://github.com/RetellAI/retell-typescript-sdk/commit/757e15e6338baaf63ef41b5d2a11a3ac37f96c11))
* **api:** api update ([59eb1ce](https://github.com/RetellAI/retell-typescript-sdk/commit/59eb1ce3f86d705b0d1f86a1bbe29ce810d78a8f))
* **api:** api update ([07fe7d2](https://github.com/RetellAI/retell-typescript-sdk/commit/07fe7d2354a93ea8dc4fca8186e935fc8f5ea95a))
* **api:** api update ([8b16279](https://github.com/RetellAI/retell-typescript-sdk/commit/8b162792e7178d7929fb717eceb50b66d3ba21e7))
* **api:** api update ([8a4a778](https://github.com/RetellAI/retell-typescript-sdk/commit/8a4a778bb6e0d93e25839ced5027e12cb108d49c))
* **api:** api update ([42afcb7](https://github.com/RetellAI/retell-typescript-sdk/commit/42afcb780b91d9d4758c60c9b2fd4c775df3c8f7))
* **api:** api update ([742f928](https://github.com/RetellAI/retell-typescript-sdk/commit/742f92868799e7ed6478cc65ed9b2ff20c575ac3))
* **api:** api update ([25ce6a5](https://github.com/RetellAI/retell-typescript-sdk/commit/25ce6a546fff5a7d3fd4660ee254bf827ae7fde8))
* **api:** api update ([dd41629](https://github.com/RetellAI/retell-typescript-sdk/commit/dd4162972dc95cb208d1a6062af2784cdcf9c517))
* **api:** api update ([2ac2e1c](https://github.com/RetellAI/retell-typescript-sdk/commit/2ac2e1cc86fcd9eb6961f7df8a298ff1dac1e4df))
* **api:** api update ([de72d25](https://github.com/RetellAI/retell-typescript-sdk/commit/de72d257d1637e7d8b89f455041594276b826ddd))
* **api:** api update ([69ff272](https://github.com/RetellAI/retell-typescript-sdk/commit/69ff2721bbb2dd212e30a40dab996a15e6ca2389))
* **api:** api update ([952933a](https://github.com/RetellAI/retell-typescript-sdk/commit/952933a077a96d8ab0c96ba4ad3f943e38a9d94c))
* **api:** api update ([61ffd2c](https://github.com/RetellAI/retell-typescript-sdk/commit/61ffd2cc7be57d5a8e7ec99e9a904ff81151120a))
* **api:** api update ([bd2c1fa](https://github.com/RetellAI/retell-typescript-sdk/commit/bd2c1fa9a47078eceebc2dfbcc396763a69d068c))
* **api:** api update ([cca90be](https://github.com/RetellAI/retell-typescript-sdk/commit/cca90be461e627f16174ce57dd47fc4f7f665a63))
* **api:** api update ([6ae1c5f](https://github.com/RetellAI/retell-typescript-sdk/commit/6ae1c5fabad1f77818abd43e9189f1733245f92f))
* **api:** api update ([0c63f31](https://github.com/RetellAI/retell-typescript-sdk/commit/0c63f31f34875f568829806965aaa17e9638565c))
* **api:** api update ([2606d0d](https://github.com/RetellAI/retell-typescript-sdk/commit/2606d0d393e676acecb32ba6bc53807dea5a414b))
* **api:** api update ([46c8648](https://github.com/RetellAI/retell-typescript-sdk/commit/46c8648ea2fa65bf910733887ac1423a787df3ed))
* **api:** api update ([be1eebf](https://github.com/RetellAI/retell-typescript-sdk/commit/be1eebfc82c9388e9531765fb87a91c62e7247f1))
* **api:** api update ([d160248](https://github.com/RetellAI/retell-typescript-sdk/commit/d1602488c5fe14b7627f9b38c029751f648c4b6b))
* **api:** api update ([9a718b9](https://github.com/RetellAI/retell-typescript-sdk/commit/9a718b9dff4e53b76f09d98efb7641e6c26d7b3a))
* **api:** api update ([1b3da08](https://github.com/RetellAI/retell-typescript-sdk/commit/1b3da0895257c3e2a19b01f427d4aa63326eb95f))
* **api:** api update ([fe0958f](https://github.com/RetellAI/retell-typescript-sdk/commit/fe0958f7b237e3cad14a40f82c45e495c7228b37))
* **api:** api update ([74f2352](https://github.com/RetellAI/retell-typescript-sdk/commit/74f2352b32cc83d8d5a5382e5e2b8b0d43668e92))
* **api:** api update ([2180c2c](https://github.com/RetellAI/retell-typescript-sdk/commit/2180c2cdeb53efac15ee8c1f898cb1a2e7eb6d14))
* **api:** api update ([2733586](https://github.com/RetellAI/retell-typescript-sdk/commit/27335864766a88b06640e594d9990f81107dbe60))
* **api:** api update ([89ad1db](https://github.com/RetellAI/retell-typescript-sdk/commit/89ad1db5c4e10b24d52df3dd2a67c54117af3eb5))
* **api:** api update ([24a8feb](https://github.com/RetellAI/retell-typescript-sdk/commit/24a8feb61adea92ec2d6bb352cea218dec5ee56e))
* **api:** api update ([c98d913](https://github.com/RetellAI/retell-typescript-sdk/commit/c98d913529faf666bafe408f98e8a5d236d83308))
* **api:** api update ([3e25b7e](https://github.com/RetellAI/retell-typescript-sdk/commit/3e25b7e1cedf8841a1556ff1e297e7b1c609b6fd))
* **api:** api update ([a47993c](https://github.com/RetellAI/retell-typescript-sdk/commit/a47993cbfd7a2bcded1220ec932ee03f49c1a73c))
* **api:** api update ([1f3b3e3](https://github.com/RetellAI/retell-typescript-sdk/commit/1f3b3e3590abb0b77431b89a91c6da82f0ba8ed0))
* **api:** api update ([397bdf0](https://github.com/RetellAI/retell-typescript-sdk/commit/397bdf013dbcebff1b75329d9855d83c139aab5f))
* **api:** api update ([a74e7bd](https://github.com/RetellAI/retell-typescript-sdk/commit/a74e7bd24f9654dfc36b694ffbb3fa138ee8a1b3))
* **api:** api update ([4d474bd](https://github.com/RetellAI/retell-typescript-sdk/commit/4d474bd69ba13622738a001ec879dbcbe8a7370a))
* **api:** api update ([ca2e08b](https://github.com/RetellAI/retell-typescript-sdk/commit/ca2e08b1daee6db444caf0a729dc9ba60f7e54dc))
* **api:** api update ([c4a2766](https://github.com/RetellAI/retell-typescript-sdk/commit/c4a2766d3a75d7cacfaac72485513c13436c7993))
* **api:** api update ([dca0ee6](https://github.com/RetellAI/retell-typescript-sdk/commit/dca0ee697a906c7646c57623101a20d5590f13bf))
* **api:** api update ([434bf73](https://github.com/RetellAI/retell-typescript-sdk/commit/434bf73b9f2e3da8fcf2913f0d1cb7c5846da418))
* **api:** api update ([b1368a8](https://github.com/RetellAI/retell-typescript-sdk/commit/b1368a8f252e7f4fad172b875daae2442aa167cf))
* **api:** api update ([c368819](https://github.com/RetellAI/retell-typescript-sdk/commit/c36881925b1ad17364267b59a98ecaf743399c76))
* **api:** api update ([4edbd26](https://github.com/RetellAI/retell-typescript-sdk/commit/4edbd26024a4aec27b767ef333d0d6165eecec64))
* **api:** api update ([b1d6c3b](https://github.com/RetellAI/retell-typescript-sdk/commit/b1d6c3b5d705c55e08f17cb558a7815f22800a71))
* **api:** api update ([d163d35](https://github.com/RetellAI/retell-typescript-sdk/commit/d163d35387cf32bf88b5a89db3e3752660a24c03))
* **client:** add support for endpoint-specific base URLs ([eaeabe7](https://github.com/RetellAI/retell-typescript-sdk/commit/eaeabe731d1eafd3681d8a4aa537b53e23a3d9b7))
* **webhooks:** add client-level verify and sign functions. ([59d9d0b](https://github.com/RetellAI/retell-typescript-sdk/commit/59d9d0ba8a7bdaec88d93c4b64b3d4ff7c642696))


### Bug Fixes

* **ci:** release-doctor — report correct token name ([381c609](https://github.com/RetellAI/retell-typescript-sdk/commit/381c609079d059d309d3020121a96f699048ce4e))
* **client:** don't send `Content-Type` for bodyless methods ([86aa850](https://github.com/RetellAI/retell-typescript-sdk/commit/86aa850130f91a16283d9dfc1c5e7cfc1e8682c4))
* **client:** preserve URL params already embedded in path ([62f7eec](https://github.com/RetellAI/retell-typescript-sdk/commit/62f7eec03122905a1232e5d44717c031661035e6))
* coerce nullable values to undefined ([3d5ddab](https://github.com/RetellAI/retell-typescript-sdk/commit/3d5ddab956ce7bbdb53b2ad7883759f0e7786fe2))
* **docs/contributing:** correct pnpm link command ([72520eb](https://github.com/RetellAI/retell-typescript-sdk/commit/72520ebd565992efc46e4c41cb8bb8da51ce227e))
* **mcp:** add missing import in server.ts ([3b77c8b](https://github.com/RetellAI/retell-typescript-sdk/commit/3b77c8b0686f5878377dc1541e23791166720e7e))
* publish script — handle NPM errors correctly ([74e157b](https://github.com/RetellAI/retell-typescript-sdk/commit/74e157beca1fb029c18aa6878639c1ed172e3690))
* **tests:** fix invalid test value ([3c3999f](https://github.com/RetellAI/retell-typescript-sdk/commit/3c3999f867dd3a6dea595b80d80c3d95690f2975))
* **uploads:** JSON-stringify non-file arrays/objects in multipart form data ([3c7ec88](https://github.com/RetellAI/retell-typescript-sdk/commit/3c7ec88357f0b9189162b59bdcc8501c50063a34))


### Performance Improvements

* faster formatting ([1f72e9f](https://github.com/RetellAI/retell-typescript-sdk/commit/1f72e9ff921a2ff4198451a9b4a4112705088a9b))


### Chores

* break long lines in snippets into multiline ([7b3fb89](https://github.com/RetellAI/retell-typescript-sdk/commit/7b3fb895144e2ab9764d002ef4fccbddaec3d28f))
* ci build action ([14b63f9](https://github.com/RetellAI/retell-typescript-sdk/commit/14b63f99c7333510d50aa4c1ca391e3384875528))
* **ci:** bump node version for release workflows ([7947f74](https://github.com/RetellAI/retell-typescript-sdk/commit/7947f74e5f0f55713ebee3759e84cf6c92c57bb7))
* **ci:** enable for pull requests ([7fdd99b](https://github.com/RetellAI/retell-typescript-sdk/commit/7fdd99bba7522e2144f0331e19b63d5ce4b99854))
* **ci:** only run for pushes and fork pull requests ([1572bc0](https://github.com/RetellAI/retell-typescript-sdk/commit/1572bc037d23bae149d1a3926317d4b45f16f916))
* **ci:** skip uploading artifacts on stainless-internal branches ([ed577aa](https://github.com/RetellAI/retell-typescript-sdk/commit/ed577aaa80b30058f9c88667e4ba353f12eb0649))
* **ci:** upgrade `actions/github-script` ([6912978](https://github.com/RetellAI/retell-typescript-sdk/commit/6912978cda7b6bea7b7772b2c7178194c222cdb4))
* **client:** do not parse responses with empty content-length ([8d4c4ef](https://github.com/RetellAI/retell-typescript-sdk/commit/8d4c4ef3c0b9ed126d3792e59062bcaac435dea3))
* configure new SDK language ([98e2855](https://github.com/RetellAI/retell-typescript-sdk/commit/98e2855f4c6ca5f131c2aaa31f759452cccf23ab))
* **deps:** update dependency node-fetch to v2.6.13 ([5fd4292](https://github.com/RetellAI/retell-typescript-sdk/commit/5fd4292f057355fe2971677c81b9e80f8175c774))
* do not install brew dependencies in ./scripts/bootstrap by default ([779bd74](https://github.com/RetellAI/retell-typescript-sdk/commit/779bd740209327997ec1338738101fa65d6fe112))
* **docs:** grammar improvements ([907a718](https://github.com/RetellAI/retell-typescript-sdk/commit/907a7182ca7ea5b6c6da906836d0ecfc2c13949b))
* **docs:** use top-level-await in example snippets ([5796338](https://github.com/RetellAI/retell-typescript-sdk/commit/579633888761a2171676253a067a1f7616cc9d2d))
* improve publish-npm script --latest tag logic ([91b5313](https://github.com/RetellAI/retell-typescript-sdk/commit/91b5313504566820da426276dc487edb123c22d9))
* **internal:** bump @modelcontextprotocol/sdk, @hono/node-server, and minimatch ([2365185](https://github.com/RetellAI/retell-typescript-sdk/commit/2365185039625e654c002c34f21e61ea875cc3fb))
* **internal:** codegen related update ([63cba93](https://github.com/RetellAI/retell-typescript-sdk/commit/63cba9340a76fdd2b4b1609f20adbc72c4eaeff7))
* **internal:** codegen related update ([c760731](https://github.com/RetellAI/retell-typescript-sdk/commit/c760731408ee2f81c788f182bae288ddedeee5f0))
* **internal:** codegen related update ([978c3f8](https://github.com/RetellAI/retell-typescript-sdk/commit/978c3f8f4fcb4603f521c08220c2227deb83d80a))
* **internal:** configure MCP Server hosting ([b56cb80](https://github.com/RetellAI/retell-typescript-sdk/commit/b56cb80fbc44f96062f58378b5fc421608bb29a6))
* **internal:** fix incremental formatting in some cases ([f390932](https://github.com/RetellAI/retell-typescript-sdk/commit/f390932c746402e93b69fb52be36f2a869d1dded))
* **internal:** formatting change ([5f6c667](https://github.com/RetellAI/retell-typescript-sdk/commit/5f6c667d3717341484f03464c40e1617d7927b59))
* **internal:** ignore .eslintcache ([786157f](https://github.com/RetellAI/retell-typescript-sdk/commit/786157ffd64047b53761f824a1a38c5cedb65131))
* **internal:** make base APIResource abstract ([0d933ef](https://github.com/RetellAI/retell-typescript-sdk/commit/0d933ef59161679e93fbe5766a33f6e9f118241f))
* **internal:** move publish config ([9e4f257](https://github.com/RetellAI/retell-typescript-sdk/commit/9e4f25739c62bd58b6ebf23a591740fc00f463dd))
* **internal:** move stringifyQuery implementation to internal function ([5a2ed72](https://github.com/RetellAI/retell-typescript-sdk/commit/5a2ed72501742ee2136be6c6b8cc50223c0af973))
* **internal:** remove .eslintcache ([3df6057](https://github.com/RetellAI/retell-typescript-sdk/commit/3df60572f0b8b9a368779ab104a4075d92ace35e))
* **internal:** remove deprecated `compilerOptions.baseUrl` from tsconfig.json ([1509c31](https://github.com/RetellAI/retell-typescript-sdk/commit/1509c3139278aaad2d0bf34d55c2819cfde1f17d))
* **internal:** remove mock server code ([d00f4a5](https://github.com/RetellAI/retell-typescript-sdk/commit/d00f4a58901d6de131379a8fc071182f8dee2f08))
* **internal:** remove redundant imports config ([ced1122](https://github.com/RetellAI/retell-typescript-sdk/commit/ced112282ea4205ebada372b0b1fcfc8b57ba825))
* **internal:** update `actions/checkout` version ([9dec125](https://github.com/RetellAI/retell-typescript-sdk/commit/9dec1251e28ffd2ef643ea12d17873aa0853ba94))
* **internal:** update comment in script ([8843d03](https://github.com/RetellAI/retell-typescript-sdk/commit/8843d03acfa578f94d6413422e216abd5b583140))
* **internal:** update dependencies to address dependabot vulnerabilities ([d752a7b](https://github.com/RetellAI/retell-typescript-sdk/commit/d752a7b6f72c4f1f0bf53c985c118ac2deda6c74))
* **internal:** use npm pack for build uploads ([fcbadcf](https://github.com/RetellAI/retell-typescript-sdk/commit/fcbadcfdeec94d9befcb31dd1e8b1f92e96b0097))
* make some internal functions async ([6a01ac6](https://github.com/RetellAI/retell-typescript-sdk/commit/6a01ac612f855e1c5489631c63667c716cb4692a))
* **mcp-server:** improve instructions ([e8c90ca](https://github.com/RetellAI/retell-typescript-sdk/commit/e8c90ca8ffe74eb9bf0ba74d156cb31d4c2b61f4))
* mention unit type in timeout docs ([cdbafef](https://github.com/RetellAI/retell-typescript-sdk/commit/cdbafef4a2b97417116dea9ff3416ac9df3a0712))
* sync repo ([f0f6d67](https://github.com/RetellAI/retell-typescript-sdk/commit/f0f6d67d11686a6b127705bba44be00dc41e055f))
* **tests:** disable tests with false negative ([82c6830](https://github.com/RetellAI/retell-typescript-sdk/commit/82c6830d67959c6ca5ccc4cdf42e9006b6dbd248))
* update @stainless-api/prism-cli to v5.15.0 ([4305fa0](https://github.com/RetellAI/retell-typescript-sdk/commit/4305fa07ac5a9ccb84314d60c1999bcc454138a0))
* update CI script ([b39561c](https://github.com/RetellAI/retell-typescript-sdk/commit/b39561c5380e94ab63a80b6b7beec93171847544))
* update mock server docs ([d2b8c9a](https://github.com/RetellAI/retell-typescript-sdk/commit/d2b8c9acc1e02b3b87a14317f7d7955dc43897c2))
* update placeholder string ([f88e427](https://github.com/RetellAI/retell-typescript-sdk/commit/f88e4271fed575b0e847d5916ebf667c3f83f1e8))


### Documentation

* add examples to tsdocs ([ddddc01](https://github.com/RetellAI/retell-typescript-sdk/commit/ddddc01844b95a96f34119e902711a7a72684c10))


### Refactors

* **types:** replace Record with mapped types ([55f2a96](https://github.com/RetellAI/retell-typescript-sdk/commit/55f2a9672b2d3a70bf6cd8aa16eb57811cf127b7))

## 5.8.1 (2026-03-12)

Full Changelog: [v5.8.0...v5.8.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.8.0...v5.8.1)

### Chores

* **internal:** bump @modelcontextprotocol/sdk, @hono/node-server, and minimatch ([2365185](https://github.com/RetellAI/retell-typescript-sdk/commit/2365185039625e654c002c34f21e61ea875cc3fb))
* **internal:** configure MCP Server hosting ([b56cb80](https://github.com/RetellAI/retell-typescript-sdk/commit/b56cb80fbc44f96062f58378b5fc421608bb29a6))
* **internal:** update dependencies to address dependabot vulnerabilities ([d752a7b](https://github.com/RetellAI/retell-typescript-sdk/commit/d752a7b6f72c4f1f0bf53c985c118ac2deda6c74))

## 5.8.0 (2026-03-09)

Full Changelog: [v5.7.1...v5.8.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.7.1...v5.8.0)

### Features

* **api:** api update ([8e7cad1](https://github.com/RetellAI/retell-typescript-sdk/commit/8e7cad1af73b0e2a981731662aaa2aeab1717145))
* **api:** api update ([4d95861](https://github.com/RetellAI/retell-typescript-sdk/commit/4d9586176043b1410cfd6a34d56b67a837310457))
* **api:** api update ([ec07491](https://github.com/RetellAI/retell-typescript-sdk/commit/ec0749158a48494b37cff4a5c43bb92543cc7051))
* **api:** api update ([fc0a060](https://github.com/RetellAI/retell-typescript-sdk/commit/fc0a0603ffdfb19d64ba83da83232078da5ccdbb))
* **api:** api update ([fd6c91b](https://github.com/RetellAI/retell-typescript-sdk/commit/fd6c91bc4d099960ce990d91601f681e85b36377))
* **api:** api update ([cd1cff9](https://github.com/RetellAI/retell-typescript-sdk/commit/cd1cff9305247a34bba8a9fe8e8ebbf475083c66))
* **api:** api update ([8f3fe29](https://github.com/RetellAI/retell-typescript-sdk/commit/8f3fe296814fdfce878dd4db1bc9ab183ddd2e34))
* **api:** api update ([9f48d44](https://github.com/RetellAI/retell-typescript-sdk/commit/9f48d44ba57c26a242742e7e15568f3588d415a8))
* **api:** api update ([d347942](https://github.com/RetellAI/retell-typescript-sdk/commit/d34794297ded8fa0d5967aa1df60a005f2d7b186))
* **api:** api update ([fde4d61](https://github.com/RetellAI/retell-typescript-sdk/commit/fde4d611de57b53d830fe51f48b6b3674c9e3f56))
* **api:** api update ([70e3707](https://github.com/RetellAI/retell-typescript-sdk/commit/70e370778d203a379b7a4b2d21d5733079a9e739))
* **api:** api update ([cabb40c](https://github.com/RetellAI/retell-typescript-sdk/commit/cabb40c63143c01da4b3cad116d697138b1c9a52))
* **api:** api update ([13c9b38](https://github.com/RetellAI/retell-typescript-sdk/commit/13c9b38e9ebff1ed669be69b86c49795223760df))
* **api:** api update ([34e150c](https://github.com/RetellAI/retell-typescript-sdk/commit/34e150c77d93e5b8b1cc64b97de7d0e2a3f0aac9))
* **api:** api update ([b79d975](https://github.com/RetellAI/retell-typescript-sdk/commit/b79d9756a14a3e96ad34424235678dd027e440c3))
* **api:** api update ([1e54b3d](https://github.com/RetellAI/retell-typescript-sdk/commit/1e54b3d4daa75a7b8b04e6d1cb59e4d220faf7fa))
* **api:** api update ([2a5bb73](https://github.com/RetellAI/retell-typescript-sdk/commit/2a5bb73cff382245dde01999a4bf2c362a609d55))
* **api:** api update ([a4cc206](https://github.com/RetellAI/retell-typescript-sdk/commit/a4cc2060fbe26359fc250f130b08ccf72801d1f0))
* **api:** api update ([4f3f668](https://github.com/RetellAI/retell-typescript-sdk/commit/4f3f6686cb0deb6f6891c3db86bbc5676c91aa35))
* **api:** api update ([c22abed](https://github.com/RetellAI/retell-typescript-sdk/commit/c22abed8603551069de546bf9301520b8cd28ae1))
* **api:** api update ([1ea57d6](https://github.com/RetellAI/retell-typescript-sdk/commit/1ea57d6303c14afd292f799c4a96b364e5f442aa))
* **api:** api update ([2d3e11e](https://github.com/RetellAI/retell-typescript-sdk/commit/2d3e11ed1ddc8bfc4601b6c86eaa2ac8c81ac406))
* **api:** api update ([c2fb7d0](https://github.com/RetellAI/retell-typescript-sdk/commit/c2fb7d03c1b52b403d6718205b1968c7c19065a5))
* **api:** api update ([7ee6688](https://github.com/RetellAI/retell-typescript-sdk/commit/7ee668867350bdb6e47d04552e65ec4b04abf09a))
* **api:** api update ([65fa185](https://github.com/RetellAI/retell-typescript-sdk/commit/65fa18528feec5506bba140cc2b92aadbac8d75e))
* **api:** api update ([52ee3d0](https://github.com/RetellAI/retell-typescript-sdk/commit/52ee3d0d153e43302f1d0ff74ec8f9250b969b5a))
* **api:** api update ([38c6494](https://github.com/RetellAI/retell-typescript-sdk/commit/38c6494566a07c618732c6ecce5d1535c7a9e53a))
* **api:** api update ([f37a14e](https://github.com/RetellAI/retell-typescript-sdk/commit/f37a14ee8f5d15d9efd8c782a93ff09a1075abb1))
* **api:** api update ([2074bad](https://github.com/RetellAI/retell-typescript-sdk/commit/2074badcfaecd562fad28ca5fdff84791ec488af))
* **api:** api update ([e2ca555](https://github.com/RetellAI/retell-typescript-sdk/commit/e2ca55563a3aeba9b36404d62f14f57456b5c042))
* **api:** api update ([74fe44c](https://github.com/RetellAI/retell-typescript-sdk/commit/74fe44c476b2a2b85ed518a46fa7e554c108fde6))
* **api:** api update ([28c94ce](https://github.com/RetellAI/retell-typescript-sdk/commit/28c94ce926382c660cc34ed5079ef6857a0fb085))
* **api:** api update ([1a7352f](https://github.com/RetellAI/retell-typescript-sdk/commit/1a7352f30631011d29ce3fe06ffa12f7c22d038c))
* **api:** api update ([0315747](https://github.com/RetellAI/retell-typescript-sdk/commit/0315747397129ed30d28399f9ad3ef6e88359224))
* **api:** api update ([a58b7d1](https://github.com/RetellAI/retell-typescript-sdk/commit/a58b7d1b0e0c02b6dab2932bebabcac55dba4756))
* **api:** api update ([51d5e80](https://github.com/RetellAI/retell-typescript-sdk/commit/51d5e80d8ad240ae1cd57f7abd47b1d249549745))
* **api:** api update ([aaf0b08](https://github.com/RetellAI/retell-typescript-sdk/commit/aaf0b08ecbc1de93c5ae1410f7693c75b08a0fb9))
* **api:** api update ([a68e6bc](https://github.com/RetellAI/retell-typescript-sdk/commit/a68e6bcc2fd159af261cb9296f904c99094b262e))
* **api:** api update ([6590d7d](https://github.com/RetellAI/retell-typescript-sdk/commit/6590d7d9efc3c6ce1129730174ee1378237b1145))
* **api:** api update ([0cbbff2](https://github.com/RetellAI/retell-typescript-sdk/commit/0cbbff28c0eb7912a3e6149eccf998a8706d74ed))
* **api:** api update ([be8a7bb](https://github.com/RetellAI/retell-typescript-sdk/commit/be8a7bbc0990c691e80047fd50d95c829d9df9be))
* **api:** api update ([87ab721](https://github.com/RetellAI/retell-typescript-sdk/commit/87ab7210d50e0eb8af166a5fe96d473e6ff0266f))
* **api:** api update ([ecc1ee5](https://github.com/RetellAI/retell-typescript-sdk/commit/ecc1ee5c0be1435eb91c05077d7a7f8355a06f7d))
* **api:** api update ([254b12a](https://github.com/RetellAI/retell-typescript-sdk/commit/254b12a5b24020b014d076c6661b43ab2b250a63))
* **api:** api update ([a06f51d](https://github.com/RetellAI/retell-typescript-sdk/commit/a06f51d13f1165ebe1ae2e6dc6f3adad19cc6db7))
* **api:** api update ([c8c0832](https://github.com/RetellAI/retell-typescript-sdk/commit/c8c0832badb2ddaeb1fe11246d680531a03994b6))
* **api:** api update ([dcde1b2](https://github.com/RetellAI/retell-typescript-sdk/commit/dcde1b21d94faae3b749865e7edab3da09755c34))
* **api:** api update ([e1dbb59](https://github.com/RetellAI/retell-typescript-sdk/commit/e1dbb590d5ef7f7d0b8b575dee41cc032ae582e2))
* **api:** api update ([d56c0d3](https://github.com/RetellAI/retell-typescript-sdk/commit/d56c0d32b07f1ba571db7b03fd42920b3299c29f))
* **api:** api update ([300cdbf](https://github.com/RetellAI/retell-typescript-sdk/commit/300cdbf72296402f87862671b83ad34314cd5ffc))
* **api:** api update ([2368c29](https://github.com/RetellAI/retell-typescript-sdk/commit/2368c29564eeee1f85a8ab0b3a66a455909e54c5))
* **api:** api update ([d5af562](https://github.com/RetellAI/retell-typescript-sdk/commit/d5af562af6da340d443abfb641949c3a33e7a292))
* **api:** api update ([b0bfc55](https://github.com/RetellAI/retell-typescript-sdk/commit/b0bfc55574fecffbccedae4a4e251a7826ac186a))
* **api:** api update ([7b5450a](https://github.com/RetellAI/retell-typescript-sdk/commit/7b5450a3e9015cbe75cd9ad0ed46e215c62769e8))
* **api:** api update ([f46d009](https://github.com/RetellAI/retell-typescript-sdk/commit/f46d009f02a1271ff9b298246e8d05b340dd40e7))
* **api:** api update ([db229c5](https://github.com/RetellAI/retell-typescript-sdk/commit/db229c5f5f87e7803cf0391d119d7da1c8897285))
* **api:** api update ([3f27260](https://github.com/RetellAI/retell-typescript-sdk/commit/3f27260e0f5793e34a621f19a3258cbaf18112f7))
* **api:** api update ([200378b](https://github.com/RetellAI/retell-typescript-sdk/commit/200378bc84aad2dd20e598bf9c00ebcae1327128))
* **api:** api update ([1080b97](https://github.com/RetellAI/retell-typescript-sdk/commit/1080b97827cc17ff217c54a5654ed2498de71151))
* **api:** api update ([04e6dd8](https://github.com/RetellAI/retell-typescript-sdk/commit/04e6dd8e4f4e4a81cbcc0c5387068b4ac1914f05))
* **api:** api update ([755b3ef](https://github.com/RetellAI/retell-typescript-sdk/commit/755b3ef117d140e4b14ac19ffa06a9e8eaa63de9))
* **api:** api update ([37b1315](https://github.com/RetellAI/retell-typescript-sdk/commit/37b13151f5f531002a7c4995c00fac97cb3faba8))
* **api:** api update ([71002e2](https://github.com/RetellAI/retell-typescript-sdk/commit/71002e27db08fb3f0922105b2152bc706e57a9fc))
* **api:** api update ([7198e58](https://github.com/RetellAI/retell-typescript-sdk/commit/7198e5821311a46e2298a6137e3a2e3eb1ab3aef))
* **api:** api update ([92aa974](https://github.com/RetellAI/retell-typescript-sdk/commit/92aa974b51cde8589f9e6361ac431be87c130317))
* **api:** api update ([a7c74e1](https://github.com/RetellAI/retell-typescript-sdk/commit/a7c74e16b5a6590088bdbbc172106818adaa6f0d))
* **api:** api update ([e1fa09d](https://github.com/RetellAI/retell-typescript-sdk/commit/e1fa09ddf80f0f6448d771e510d8bcc872bf6ecd))
* **api:** api update ([bfa8680](https://github.com/RetellAI/retell-typescript-sdk/commit/bfa8680bb6b7fe626b8b7284f920946f9326b496))
* **api:** api update ([678c466](https://github.com/RetellAI/retell-typescript-sdk/commit/678c466d0bd15a06373a0bd8b2fc8caffa7579c3))
* **api:** api update ([a7edd63](https://github.com/RetellAI/retell-typescript-sdk/commit/a7edd63bc8a997c884419b988e009eed2e6d0865))
* **api:** api update ([304e551](https://github.com/RetellAI/retell-typescript-sdk/commit/304e551e16612b1964b3ffec568a3cc7d72b110c))
* **api:** api update ([4309811](https://github.com/RetellAI/retell-typescript-sdk/commit/4309811291b3ada64c1e47a3ae1c5737366e8ed6))
* **api:** api update ([c5ab329](https://github.com/RetellAI/retell-typescript-sdk/commit/c5ab329eb5b1530a0f6323ac3e287f75c629e1da))
* **api:** api update ([5d0730e](https://github.com/RetellAI/retell-typescript-sdk/commit/5d0730e7c5211d29b9d390c9111016515f71685f))
* **api:** api update ([31cdaf8](https://github.com/RetellAI/retell-typescript-sdk/commit/31cdaf8c18ad68dcd6f59b3fe7d8c8f8654d823d))
* **api:** api update ([ab38081](https://github.com/RetellAI/retell-typescript-sdk/commit/ab38081bd4eb3814585c0628c64233dd11adfcd2))
* **api:** api update ([0eeba10](https://github.com/RetellAI/retell-typescript-sdk/commit/0eeba10d9343ffa400dad3b6fc1837a76f1de354))
* **api:** api update ([97e8a8d](https://github.com/RetellAI/retell-typescript-sdk/commit/97e8a8dc656364a0a95ef2464d414bdeafba6438))
* **api:** api update ([757e15e](https://github.com/RetellAI/retell-typescript-sdk/commit/757e15e6338baaf63ef41b5d2a11a3ac37f96c11))
* **api:** api update ([59eb1ce](https://github.com/RetellAI/retell-typescript-sdk/commit/59eb1ce3f86d705b0d1f86a1bbe29ce810d78a8f))
* **api:** api update ([07fe7d2](https://github.com/RetellAI/retell-typescript-sdk/commit/07fe7d2354a93ea8dc4fca8186e935fc8f5ea95a))
* **api:** api update ([8b16279](https://github.com/RetellAI/retell-typescript-sdk/commit/8b162792e7178d7929fb717eceb50b66d3ba21e7))
* **api:** api update ([8a4a778](https://github.com/RetellAI/retell-typescript-sdk/commit/8a4a778bb6e0d93e25839ced5027e12cb108d49c))
* **api:** api update ([42afcb7](https://github.com/RetellAI/retell-typescript-sdk/commit/42afcb780b91d9d4758c60c9b2fd4c775df3c8f7))
* **api:** api update ([742f928](https://github.com/RetellAI/retell-typescript-sdk/commit/742f92868799e7ed6478cc65ed9b2ff20c575ac3))
* **api:** api update ([25ce6a5](https://github.com/RetellAI/retell-typescript-sdk/commit/25ce6a546fff5a7d3fd4660ee254bf827ae7fde8))
* **api:** api update ([dd41629](https://github.com/RetellAI/retell-typescript-sdk/commit/dd4162972dc95cb208d1a6062af2784cdcf9c517))
* **api:** api update ([2ac2e1c](https://github.com/RetellAI/retell-typescript-sdk/commit/2ac2e1cc86fcd9eb6961f7df8a298ff1dac1e4df))
* **api:** api update ([de72d25](https://github.com/RetellAI/retell-typescript-sdk/commit/de72d257d1637e7d8b89f455041594276b826ddd))
* **api:** api update ([69ff272](https://github.com/RetellAI/retell-typescript-sdk/commit/69ff2721bbb2dd212e30a40dab996a15e6ca2389))
* **api:** api update ([952933a](https://github.com/RetellAI/retell-typescript-sdk/commit/952933a077a96d8ab0c96ba4ad3f943e38a9d94c))
* **api:** api update ([61ffd2c](https://github.com/RetellAI/retell-typescript-sdk/commit/61ffd2cc7be57d5a8e7ec99e9a904ff81151120a))
* **api:** api update ([bd2c1fa](https://github.com/RetellAI/retell-typescript-sdk/commit/bd2c1fa9a47078eceebc2dfbcc396763a69d068c))
* **api:** api update ([cca90be](https://github.com/RetellAI/retell-typescript-sdk/commit/cca90be461e627f16174ce57dd47fc4f7f665a63))
* **api:** api update ([6ae1c5f](https://github.com/RetellAI/retell-typescript-sdk/commit/6ae1c5fabad1f77818abd43e9189f1733245f92f))
* **api:** api update ([0c63f31](https://github.com/RetellAI/retell-typescript-sdk/commit/0c63f31f34875f568829806965aaa17e9638565c))
* **api:** api update ([2606d0d](https://github.com/RetellAI/retell-typescript-sdk/commit/2606d0d393e676acecb32ba6bc53807dea5a414b))
* **api:** api update ([46c8648](https://github.com/RetellAI/retell-typescript-sdk/commit/46c8648ea2fa65bf910733887ac1423a787df3ed))
* **api:** api update ([be1eebf](https://github.com/RetellAI/retell-typescript-sdk/commit/be1eebfc82c9388e9531765fb87a91c62e7247f1))
* **api:** api update ([d160248](https://github.com/RetellAI/retell-typescript-sdk/commit/d1602488c5fe14b7627f9b38c029751f648c4b6b))
* **api:** api update ([9a718b9](https://github.com/RetellAI/retell-typescript-sdk/commit/9a718b9dff4e53b76f09d98efb7641e6c26d7b3a))
* **api:** api update ([1b3da08](https://github.com/RetellAI/retell-typescript-sdk/commit/1b3da0895257c3e2a19b01f427d4aa63326eb95f))
* **api:** api update ([fe0958f](https://github.com/RetellAI/retell-typescript-sdk/commit/fe0958f7b237e3cad14a40f82c45e495c7228b37))
* **api:** api update ([74f2352](https://github.com/RetellAI/retell-typescript-sdk/commit/74f2352b32cc83d8d5a5382e5e2b8b0d43668e92))
* **api:** api update ([2180c2c](https://github.com/RetellAI/retell-typescript-sdk/commit/2180c2cdeb53efac15ee8c1f898cb1a2e7eb6d14))
* **api:** api update ([2733586](https://github.com/RetellAI/retell-typescript-sdk/commit/27335864766a88b06640e594d9990f81107dbe60))
* **api:** api update ([89ad1db](https://github.com/RetellAI/retell-typescript-sdk/commit/89ad1db5c4e10b24d52df3dd2a67c54117af3eb5))
* **api:** api update ([24a8feb](https://github.com/RetellAI/retell-typescript-sdk/commit/24a8feb61adea92ec2d6bb352cea218dec5ee56e))
* **api:** api update ([c98d913](https://github.com/RetellAI/retell-typescript-sdk/commit/c98d913529faf666bafe408f98e8a5d236d83308))
* **api:** api update ([3e25b7e](https://github.com/RetellAI/retell-typescript-sdk/commit/3e25b7e1cedf8841a1556ff1e297e7b1c609b6fd))
* **api:** api update ([a47993c](https://github.com/RetellAI/retell-typescript-sdk/commit/a47993cbfd7a2bcded1220ec932ee03f49c1a73c))
* **api:** api update ([1f3b3e3](https://github.com/RetellAI/retell-typescript-sdk/commit/1f3b3e3590abb0b77431b89a91c6da82f0ba8ed0))
* **api:** api update ([397bdf0](https://github.com/RetellAI/retell-typescript-sdk/commit/397bdf013dbcebff1b75329d9855d83c139aab5f))
* **api:** api update ([a74e7bd](https://github.com/RetellAI/retell-typescript-sdk/commit/a74e7bd24f9654dfc36b694ffbb3fa138ee8a1b3))
* **api:** api update ([4d474bd](https://github.com/RetellAI/retell-typescript-sdk/commit/4d474bd69ba13622738a001ec879dbcbe8a7370a))
* **api:** api update ([ca2e08b](https://github.com/RetellAI/retell-typescript-sdk/commit/ca2e08b1daee6db444caf0a729dc9ba60f7e54dc))
* **api:** api update ([c4a2766](https://github.com/RetellAI/retell-typescript-sdk/commit/c4a2766d3a75d7cacfaac72485513c13436c7993))
* **api:** api update ([dca0ee6](https://github.com/RetellAI/retell-typescript-sdk/commit/dca0ee697a906c7646c57623101a20d5590f13bf))
* **api:** api update ([434bf73](https://github.com/RetellAI/retell-typescript-sdk/commit/434bf73b9f2e3da8fcf2913f0d1cb7c5846da418))
* **api:** api update ([b1368a8](https://github.com/RetellAI/retell-typescript-sdk/commit/b1368a8f252e7f4fad172b875daae2442aa167cf))
* **api:** api update ([c368819](https://github.com/RetellAI/retell-typescript-sdk/commit/c36881925b1ad17364267b59a98ecaf743399c76))
* **api:** api update ([4edbd26](https://github.com/RetellAI/retell-typescript-sdk/commit/4edbd26024a4aec27b767ef333d0d6165eecec64))
* **api:** api update ([b1d6c3b](https://github.com/RetellAI/retell-typescript-sdk/commit/b1d6c3b5d705c55e08f17cb558a7815f22800a71))
* **api:** api update ([d163d35](https://github.com/RetellAI/retell-typescript-sdk/commit/d163d35387cf32bf88b5a89db3e3752660a24c03))
* **api:** api update ([b9972c0](https://github.com/RetellAI/retell-typescript-sdk/commit/b9972c0e8c880f6b6a11f1133a587a244c24071d))
* **api:** api update ([45934c8](https://github.com/RetellAI/retell-typescript-sdk/commit/45934c838c3d6580f812159bc4b4c02df291aadc))
* **api:** api update ([fd4bed5](https://github.com/RetellAI/retell-typescript-sdk/commit/fd4bed5d0164cf8acda62e75967645c096c257f4))
* **api:** api update ([18725eb](https://github.com/RetellAI/retell-typescript-sdk/commit/18725ebcc5929d41583468bbaabd8148a23087df))
* **client:** add support for endpoint-specific base URLs ([eaeabe7](https://github.com/RetellAI/retell-typescript-sdk/commit/eaeabe731d1eafd3681d8a4aa537b53e23a3d9b7))
* **webhooks:** add client-level verify and sign functions. ([59d9d0b](https://github.com/RetellAI/retell-typescript-sdk/commit/59d9d0ba8a7bdaec88d93c4b64b3d4ff7c642696))


### Bug Fixes

* **ci:** release-doctor — report correct token name ([381c609](https://github.com/RetellAI/retell-typescript-sdk/commit/381c609079d059d309d3020121a96f699048ce4e))
* **client:** don't send `Content-Type` for bodyless methods ([86aa850](https://github.com/RetellAI/retell-typescript-sdk/commit/86aa850130f91a16283d9dfc1c5e7cfc1e8682c4))
* **client:** preserve URL params already embedded in path ([62f7eec](https://github.com/RetellAI/retell-typescript-sdk/commit/62f7eec03122905a1232e5d44717c031661035e6))
* coerce nullable values to undefined ([3d5ddab](https://github.com/RetellAI/retell-typescript-sdk/commit/3d5ddab956ce7bbdb53b2ad7883759f0e7786fe2))
* **docs/contributing:** correct pnpm link command ([72520eb](https://github.com/RetellAI/retell-typescript-sdk/commit/72520ebd565992efc46e4c41cb8bb8da51ce227e))
* **mcp:** add missing import in server.ts ([3b77c8b](https://github.com/RetellAI/retell-typescript-sdk/commit/3b77c8b0686f5878377dc1541e23791166720e7e))
* publish script — handle NPM errors correctly ([74e157b](https://github.com/RetellAI/retell-typescript-sdk/commit/74e157beca1fb029c18aa6878639c1ed172e3690))
* **tests:** fix invalid test value ([3c3999f](https://github.com/RetellAI/retell-typescript-sdk/commit/3c3999f867dd3a6dea595b80d80c3d95690f2975))
* **uploads:** JSON-stringify non-file arrays/objects in multipart form data ([3c7ec88](https://github.com/RetellAI/retell-typescript-sdk/commit/3c7ec88357f0b9189162b59bdcc8501c50063a34))


### Performance Improvements

* faster formatting ([1f72e9f](https://github.com/RetellAI/retell-typescript-sdk/commit/1f72e9ff921a2ff4198451a9b4a4112705088a9b))


### Chores

* break long lines in snippets into multiline ([7b3fb89](https://github.com/RetellAI/retell-typescript-sdk/commit/7b3fb895144e2ab9764d002ef4fccbddaec3d28f))
* ci build action ([14b63f9](https://github.com/RetellAI/retell-typescript-sdk/commit/14b63f99c7333510d50aa4c1ca391e3384875528))
* **ci:** bump node version for release workflows ([7947f74](https://github.com/RetellAI/retell-typescript-sdk/commit/7947f74e5f0f55713ebee3759e84cf6c92c57bb7))
* **ci:** enable for pull requests ([7fdd99b](https://github.com/RetellAI/retell-typescript-sdk/commit/7fdd99bba7522e2144f0331e19b63d5ce4b99854))
* **ci:** only run for pushes and fork pull requests ([1572bc0](https://github.com/RetellAI/retell-typescript-sdk/commit/1572bc037d23bae149d1a3926317d4b45f16f916))
* **ci:** skip uploading artifacts on stainless-internal branches ([ed577aa](https://github.com/RetellAI/retell-typescript-sdk/commit/ed577aaa80b30058f9c88667e4ba353f12eb0649))
* **ci:** upgrade `actions/github-script` ([6912978](https://github.com/RetellAI/retell-typescript-sdk/commit/6912978cda7b6bea7b7772b2c7178194c222cdb4))
* **client:** do not parse responses with empty content-length ([8d4c4ef](https://github.com/RetellAI/retell-typescript-sdk/commit/8d4c4ef3c0b9ed126d3792e59062bcaac435dea3))
* configure new SDK language ([98e2855](https://github.com/RetellAI/retell-typescript-sdk/commit/98e2855f4c6ca5f131c2aaa31f759452cccf23ab))
* **deps:** update dependency node-fetch to v2.6.13 ([5fd4292](https://github.com/RetellAI/retell-typescript-sdk/commit/5fd4292f057355fe2971677c81b9e80f8175c774))
* do not install brew dependencies in ./scripts/bootstrap by default ([779bd74](https://github.com/RetellAI/retell-typescript-sdk/commit/779bd740209327997ec1338738101fa65d6fe112))
* **docs:** grammar improvements ([907a718](https://github.com/RetellAI/retell-typescript-sdk/commit/907a7182ca7ea5b6c6da906836d0ecfc2c13949b))
* **docs:** use top-level-await in example snippets ([5796338](https://github.com/RetellAI/retell-typescript-sdk/commit/579633888761a2171676253a067a1f7616cc9d2d))
* improve publish-npm script --latest tag logic ([91b5313](https://github.com/RetellAI/retell-typescript-sdk/commit/91b5313504566820da426276dc487edb123c22d9))
* **internal:** codegen related update ([63cba93](https://github.com/RetellAI/retell-typescript-sdk/commit/63cba9340a76fdd2b4b1609f20adbc72c4eaeff7))
* **internal:** codegen related update ([c760731](https://github.com/RetellAI/retell-typescript-sdk/commit/c760731408ee2f81c788f182bae288ddedeee5f0))
* **internal:** codegen related update ([978c3f8](https://github.com/RetellAI/retell-typescript-sdk/commit/978c3f8f4fcb4603f521c08220c2227deb83d80a))
* **internal:** fix incremental formatting in some cases ([f390932](https://github.com/RetellAI/retell-typescript-sdk/commit/f390932c746402e93b69fb52be36f2a869d1dded))
* **internal:** formatting change ([5f6c667](https://github.com/RetellAI/retell-typescript-sdk/commit/5f6c667d3717341484f03464c40e1617d7927b59))
* **internal:** ignore .eslintcache ([786157f](https://github.com/RetellAI/retell-typescript-sdk/commit/786157ffd64047b53761f824a1a38c5cedb65131))
* **internal:** make base APIResource abstract ([0d933ef](https://github.com/RetellAI/retell-typescript-sdk/commit/0d933ef59161679e93fbe5766a33f6e9f118241f))
* **internal:** move publish config ([9e4f257](https://github.com/RetellAI/retell-typescript-sdk/commit/9e4f25739c62bd58b6ebf23a591740fc00f463dd))
* **internal:** move stringifyQuery implementation to internal function ([5a2ed72](https://github.com/RetellAI/retell-typescript-sdk/commit/5a2ed72501742ee2136be6c6b8cc50223c0af973))
* **internal:** remove .eslintcache ([3df6057](https://github.com/RetellAI/retell-typescript-sdk/commit/3df60572f0b8b9a368779ab104a4075d92ace35e))
* **internal:** remove deprecated `compilerOptions.baseUrl` from tsconfig.json ([1509c31](https://github.com/RetellAI/retell-typescript-sdk/commit/1509c3139278aaad2d0bf34d55c2819cfde1f17d))
* **internal:** remove mock server code ([d00f4a5](https://github.com/RetellAI/retell-typescript-sdk/commit/d00f4a58901d6de131379a8fc071182f8dee2f08))
* **internal:** remove redundant imports config ([ced1122](https://github.com/RetellAI/retell-typescript-sdk/commit/ced112282ea4205ebada372b0b1fcfc8b57ba825))
* **internal:** update `actions/checkout` version ([9dec125](https://github.com/RetellAI/retell-typescript-sdk/commit/9dec1251e28ffd2ef643ea12d17873aa0853ba94))
* **internal:** update comment in script ([8843d03](https://github.com/RetellAI/retell-typescript-sdk/commit/8843d03acfa578f94d6413422e216abd5b583140))
* **internal:** use npm pack for build uploads ([fcbadcf](https://github.com/RetellAI/retell-typescript-sdk/commit/fcbadcfdeec94d9befcb31dd1e8b1f92e96b0097))
* make some internal functions async ([6a01ac6](https://github.com/RetellAI/retell-typescript-sdk/commit/6a01ac612f855e1c5489631c63667c716cb4692a))
* **mcp-server:** improve instructions ([f320dd5](https://github.com/RetellAI/retell-typescript-sdk/commit/f320dd52695c1080b72f7238c16981b01f73701a))
* mention unit type in timeout docs ([cdbafef](https://github.com/RetellAI/retell-typescript-sdk/commit/cdbafef4a2b97417116dea9ff3416ac9df3a0712))
* sync repo ([f0f6d67](https://github.com/RetellAI/retell-typescript-sdk/commit/f0f6d67d11686a6b127705bba44be00dc41e055f))
* **tests:** disable tests with false negative ([82c6830](https://github.com/RetellAI/retell-typescript-sdk/commit/82c6830d67959c6ca5ccc4cdf42e9006b6dbd248))
* update @stainless-api/prism-cli to v5.15.0 ([4305fa0](https://github.com/RetellAI/retell-typescript-sdk/commit/4305fa07ac5a9ccb84314d60c1999bcc454138a0))
* update CI script ([b39561c](https://github.com/RetellAI/retell-typescript-sdk/commit/b39561c5380e94ab63a80b6b7beec93171847544))
* update mock server docs ([d2b8c9a](https://github.com/RetellAI/retell-typescript-sdk/commit/d2b8c9acc1e02b3b87a14317f7d7955dc43897c2))
* update placeholder string ([f88e427](https://github.com/RetellAI/retell-typescript-sdk/commit/f88e4271fed575b0e847d5916ebf667c3f83f1e8))


### Documentation

* add examples to tsdocs ([ddddc01](https://github.com/RetellAI/retell-typescript-sdk/commit/ddddc01844b95a96f34119e902711a7a72684c10))
* **readme:** fix typo ([e0035e6](https://github.com/RetellAI/retell-typescript-sdk/commit/e0035e67eccfa4d8b9c2bb96476e4e628ed573f1))


### Refactors

* **types:** replace Record with mapped types ([55f2a96](https://github.com/RetellAI/retell-typescript-sdk/commit/55f2a9672b2d3a70bf6cd8aa16eb57811cf127b7))

## 5.7.1 (2026-03-07)

Full Changelog: [v5.7.0...v5.7.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.7.0...v5.7.1)

### Bug Fixes

* **client:** preserve URL params already embedded in path ([e18ae2f](https://github.com/RetellAI/retell-typescript-sdk/commit/e18ae2f3cae23dc9452a69a0b8ae6c57b196b5e1))


### Chores

* **ci:** skip uploading artifacts on stainless-internal branches ([ed05dfc](https://github.com/RetellAI/retell-typescript-sdk/commit/ed05dfc0b06be01fe715c4428f0c19923dace6fa))
* **internal:** codegen related update ([63f6b0b](https://github.com/RetellAI/retell-typescript-sdk/commit/63f6b0bf0a1aec6a57ba46543b91455dbd8a8e19))
* update placeholder string ([a92fc9e](https://github.com/RetellAI/retell-typescript-sdk/commit/a92fc9ecdce486dd2e83342e30e370a2093fbbdc))

## 5.7.0 (2026-03-05)

Full Changelog: [v5.6.0...v5.7.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.6.0...v5.7.0)

### Features

* **api:** api update ([890c3cd](https://github.com/RetellAI/retell-typescript-sdk/commit/890c3cd4b115b7efb3e7e5a224af7e2681c34ade))

## 5.6.0 (2026-03-04)

Full Changelog: [v5.5.0...v5.6.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.5.0...v5.6.0)

### Features

* **api:** api update ([bcbd7b7](https://github.com/RetellAI/retell-typescript-sdk/commit/bcbd7b7db9f4ea6e9032b214dd0d29ffe7387d0d))


### Bug Fixes

* **mcp:** add missing import in server.ts ([496b041](https://github.com/RetellAI/retell-typescript-sdk/commit/496b041723be88eb49834918b462ab6ae0f5421d))


### Chores

* configure new SDK language ([7a0e14e](https://github.com/RetellAI/retell-typescript-sdk/commit/7a0e14e53d23ab047baefc79bb705daab5b2a640))
* **internal:** move stringifyQuery implementation to internal function ([4e06ab7](https://github.com/RetellAI/retell-typescript-sdk/commit/4e06ab798482641573bc97cf3844244c7f992c1f))

## 5.5.0 (2026-02-26)

Full Changelog: [v5.4.0...v5.5.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.4.0...v5.5.0)

### Features

* **api:** api update ([859621a](https://github.com/RetellAI/retell-typescript-sdk/commit/859621a6419a52b011dafe1655eb93fb669fd486))

## 5.4.0 (2026-02-24)

Full Changelog: [v5.3.1...v5.4.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.3.1...v5.4.0)

### Features

* **api:** api update ([0815263](https://github.com/RetellAI/retell-typescript-sdk/commit/0815263c3d4e89834b84251da55df8be3790d8d4))

## 5.3.1 (2026-02-24)

Full Changelog: [v5.3.0...v5.3.1](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.3.0...v5.3.1)

### Bug Fixes

* **docs/contributing:** correct pnpm link command ([9a47cf7](https://github.com/RetellAI/retell-typescript-sdk/commit/9a47cf7aadb60aa0b73710ba14b7707043ff5c39))

## 5.3.0 (2026-02-23)

Full Changelog: [v5.2.0...v5.3.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.2.0...v5.3.0)

### Features

* **api:** api update ([5c96e8e](https://github.com/RetellAI/retell-typescript-sdk/commit/5c96e8e8bf0c42662c759a203d2a934c1fc91161))


### Chores

* **internal:** remove mock server code ([40ff158](https://github.com/RetellAI/retell-typescript-sdk/commit/40ff158cf648dc61496c31d6ba4a1ca3370287f8))
* update mock server docs ([ecc9884](https://github.com/RetellAI/retell-typescript-sdk/commit/ecc98843c0cb84305f2fdf947ce2ca490b6aebda))

## 5.2.0 (2026-02-19)

Full Changelog: [v5.1.0...v5.2.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.1.0...v5.2.0)

### Features

* **webhooks:** add client-level verify and sign functions. ([3b709b2](https://github.com/RetellAI/retell-typescript-sdk/commit/3b709b2e4980d75060b0d10a103c2f8d5ec9016c))

## 5.1.0 (2026-02-18)

Full Changelog: [v5.0.0...v5.1.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v5.0.0...v5.1.0)

### Features

* **api:** api update ([4008e7a](https://github.com/RetellAI/retell-typescript-sdk/commit/4008e7a251c4d406324158a6f863591e6dc682b1))

## 5.0.0 (2026-02-17)

Full Changelog: [v4.78.0...v5.0.0](https://github.com/RetellAI/retell-typescript-sdk/compare/v4.78.0...v5.0.0)

### Features

* **api:** api update ([9f48d44](https://github.com/RetellAI/retell-typescript-sdk/commit/9f48d44ba57c26a242742e7e15568f3588d415a8))


### Chores

* sync repo ([f0f6d67](https://github.com/RetellAI/retell-typescript-sdk/commit/f0f6d67d11686a6b127705bba44be00dc41e055f))

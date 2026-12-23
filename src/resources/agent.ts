// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as ChatAgentAPI from './chat-agent';
import { APIPromise } from '../core/api-promise';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Agent extends APIResource {
  /**
   * Create a voice agent, for phone and web calls; for chat or SMS use
   * create-chat-agent. Create its response engine first, usually a Retell LLM
   * (create-retell-llm) or conversation flow (create-conversation-flow), and pass
   * its id in `response_engine`. The prompt and the tools used during the
   * conversation live on the response engine; the voice (`voice_id`) and call
   * settings live on the agent.
   *
   * @example
   * ```ts
   * const agentResponse = await client.agent.create({
   *   response_engine: {
   *     llm_id: 'llm_234sdertfsdsfsdf',
   *     type: 'retell-llm',
   *   },
   *   voice_id: 'retell-Cimo',
   * });
   * ```
   */
  create(body: AgentCreateParams, options?: RequestOptions): APIPromise<AgentResponse> {
    return this._client.post('/create-agent', { body, ...options });
  }

  /**
   * Retrieve details of a voice agent; for chat agents use get-chat-agent. Its
   * prompt and the tools used during the conversation are on the Retell LLM or
   * conversation flow named in `response_engine`; read them with get-retell-llm or
   * get-conversation-flow, passing `response_engine.version`.
   *
   * @example
   * ```ts
   * const agentResponse = await client.agent.retrieve(
   *   '16b980523634a6dc504898cda492e939',
   * );
   * ```
   */
  retrieve(
    agentID: string,
    query: AgentRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AgentResponse> {
    return this._client.get(path`/get-agent/${agentID}`, { query, ...options });
  }

  /**
   * Update a voice agent's own settings, such as voice, language and webhook; for
   * chat agents use update-chat-agent. The prompt and the tools used during the
   * conversation live on its response engine; change them with update-retell-llm or
   * update-conversation-flow. Without `version` it edits the latest version. A
   * published version cannot be edited, so create a new draft with
   * create-agent-version first. New calls run the latest version unless the call or
   * its number names an agent version, so they pick up the change; calls in progress
   * keep the old settings.
   *
   * @example
   * ```ts
   * const agentResponse = await client.agent.update(
   *   '16b980523634a6dc504898cda492e939',
   *   { agent_name: 'Jarvis' },
   * );
   * ```
   */
  update(agentID: string, params: AgentUpdateParams, options?: RequestOptions): APIPromise<AgentResponse> {
    const { version, ...body } = params;
    return this._client.patch(path`/update-agent/${agentID}`, { query: { version }, body, ...options });
  }

  /**
   * List unique agents with pagination.
   *
   * @example
   * ```ts
   * const agents = await client.agent.list({
   *   filter_criteria: {
   *     channel: {
   *       type: 'string',
   *       op: 'eq',
   *       value: 'voice',
   *     },
   *   },
   * });
   * ```
   */
  list(
    params: AgentListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AgentListResponse> {
    const { limit, pagination_key, sort_order, ...body } = params ?? {};
    return this._client.post('/v2/list-agents', {
      query: { limit, pagination_key, sort_order },
      body,
      ...options,
    });
  }

  /**
   * Delete an existing agent
   *
   * @example
   * ```ts
   * await client.agent.delete(
   *   'oBeDLoLOeuAbiuaMFXRtDOLriTJ5tSxD',
   * );
   * ```
   */
  delete(agentID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/delete-agent/${agentID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Create a new draft agent version from a base version, to change an agent whose
   * latest version is published. It also creates a draft of the agent's Retell LLM
   * or conversation flow with the same version number. Edit the drafts with
   * update-agent or update-chat-agent and update-retell-llm or
   * update-conversation-flow, then publish them with publish-agent-version.
   *
   * @example
   * ```ts
   * const response = await client.agent.createVersion(
   *   'agent_xxx',
   *   { base_version: 12 },
   * );
   * ```
   */
  createVersion(
    agentID: string,
    body: AgentCreateVersionParams,
    options?: RequestOptions,
  ): APIPromise<AgentCreateVersionResponse> {
    return this._client.post(path`/create-agent-version/${agentID}`, { body, ...options });
  }

  /**
   * Delete a specific agent version.
   *
   * @example
   * ```ts
   * await client.agent.deleteVersion('agent_xxx', {
   *   version: 1,
   * });
   * ```
   */
  deleteVersion(
    agentID: string,
    params: AgentDeleteVersionParams,
    options?: RequestOptions,
  ): APIPromise<void> {
    const { version } = params;
    return this._client.delete(path`/delete-agent-version/${agentID}`, {
      query: { version },
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Retrieve all Retell-provided handbook prompts.
   *
   * @example
   * ```ts
   * const response = await client.agent.getHandbookPresets();
   * ```
   */
  getHandbookPresets(options?: RequestOptions): APIPromise<AgentGetHandbookPresetsResponse> {
    return this._client.get('/get-handbook-presets', options);
  }

  /**
   * Get the settings and status that apply to all versions of an agent, such as its
   * environment tags.
   *
   * @example
   * ```ts
   * const agentRootResponse = await client.agent.getRoot(
   *   'agent_xxx',
   * );
   * ```
   */
  getRoot(agentID: string, options?: RequestOptions): APIPromise<AgentRootResponse> {
    return this._client.get(path`/get-agent-root/${agentID}`, options);
  }

  /**
   * List stored versions of a voice or chat agent with pagination.
   *
   * @example
   * ```ts
   * const response = await client.agent.listVersions(
   *   '16b980523634a6dc504898cda492e939',
   * );
   * ```
   */
  listVersions(
    agentID: string,
    query: AgentListVersionsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AgentListVersionsResponse> {
    return this._client.get(path`/list-agent-versions/${agentID}`, { query, ...options });
  }

  /**
   * Publish an existing draft version in place, together with its Retell LLM or
   * conversation flow version. Published versions cannot be edited. Calls and
   * numbers bound to `latest_published` switch to it; those bound to a version
   * number do not.
   *
   * @example
   * ```ts
   * await client.agent.publish('agent_xxx', { version: 15 });
   * ```
   */
  publish(agentID: string, body: AgentPublishParams, options?: RequestOptions): APIPromise<void> {
    return this._client.post(path`/publish-agent-version/${agentID}`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Remove references to resources that no longer exist in your workspace from an
   * agent draft version and its response engine — tools whose app connection has
   * been deleted, unknown knowledge bases, and deleted shared components — and remap
   * voices that are no longer accessible to a default voice. If the agent's response
   * engine version has been published, the engine is left untouched and only
   * agent-level references are repaired. Repairing an agent with nothing to fix is a
   * no-op.
   *
   * @example
   * ```ts
   * const response = await client.agent.repair(
   *   '16b980523634a6dc504898cda492e939',
   * );
   * ```
   */
  repair(
    agentID: string,
    params: AgentRepairParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AgentRepairResponse> {
    const { version } = params ?? {};
    return this._client.post(path`/repair-agent/${agentID}`, { query: { version }, ...options });
  }

  /**
   * Change settings that apply to all versions of an agent, such as its environment
   * tags.
   *
   * @example
   * ```ts
   * const agentRootResponse = await client.agent.updateRoot(
   *   'agent_xxx',
   * );
   * ```
   */
  updateRoot(
    agentID: string,
    params: AgentUpdateRootParams,
    options?: RequestOptions,
  ): APIPromise<AgentRootResponse> {
    const { 'If-Match': ifMatch, ...body } = params;
    return this._client.patch(path`/update-agent-root/${agentID}`, {
      body,
      ...options,
      headers: buildHeaders([
        { ...(ifMatch != null ? { 'If-Match': ifMatch } : undefined) },
        options?.headers,
      ]),
    });
  }
}

export interface AgentResponse {
  /**
   * Unique id of agent.
   */
  agent_id: string;

  /**
   * Last modification timestamp (milliseconds since epoch). Either the time of last
   * update or creation if no updates available.
   */
  last_modification_timestamp: number;

  /**
   * The Response Engine to attach to the agent. It is used to generate responses for
   * the agent. You need to create a Response Engine first before attaching it to an
   * agent.
   */
  response_engine:
    | AgentResponse.ResponseEngineRetellLm
    | AgentResponse.ResponseEngineCustomLm
    | AgentResponse.ResponseEngineConversationFlow;

  /**
   * Version of the agent.
   */
  version: number;

  /**
   * Unique voice id used for the agent. Use a `voice_id` from list-voices, or one
   * returned by clone-voice or add-community-voice.
   */
  voice_id: string;

  /**
   * The name of the agent. Only used for your own reference.
   */
  agent_name?: string | null;

  /**
   * If set to true, DTMF input will interrupt the agent even when
   * interruption_sensitivity is 0. Can be overridden per conversation or subagent
   * node. Default to false.
   */
  allow_dtmf_interruption?: boolean;

  /**
   * If set to true, DTMF input will be accepted and processed. If false, any DTMF
   * input will be ignored. Default to true.
   */
  allow_user_dtmf?: boolean;

  /**
   * If set, will add ambient environment sound to the call to make experience more
   * realistic. Currently supports the following options:
   *
   * - `coffee-shop`: Coffee shop ambience with people chatting in background.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/coffee-shop.wav)
   * - `convention-hall`: Convention hall ambience, with some echo and people
   *   chatting in background.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/convention-hall.wav)
   * - `summer-outdoor`: Summer outdoor ambience with cicada chirping.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/summer-outdoor.wav)
   * - `mountain-outdoor`: Mountain outdoor ambience with birds singing.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/mountain-outdoor.wav)
   * - `static-noise`: Constant static noise.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/static-noise.wav)
   * - `call-center`: Call center work noise.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/call-center.wav)
   * - `custom`: Uploaded audio selected by `custom_ambient_sound_asset_id`, looped
   *   for the call. Set to `null` to remove ambient sound from this agent.
   */
  ambient_sound?:
    | 'coffee-shop'
    | 'convention-hall'
    | 'summer-outdoor'
    | 'mountain-outdoor'
    | 'static-noise'
    | 'call-center'
    | 'custom'
    | null;

  /**
   * If set, will control the volume of the ambient sound. Value ranging from [0,2].
   * Lower value means quieter ambient sound, while higher value means louder ambient
   * sound. If unset, default value 1 will apply.
   */
  ambient_sound_volume?: number;

  /**
   * Tags assigned to this agent version. Preferred tag is listed first.
   */
  assigned_tags?: Array<string>;

  /**
   * Only applicable when enable_backchannel is true. Controls how often the agent
   * would backchannel when a backchannel is possible. Value ranging from [0,1].
   * Lower value means less frequent backchannel, while higher value means more
   * frequent backchannel. If unset, default value 0.8 will apply.
   */
  backchannel_frequency?: number;

  /**
   * Only applicable when enable_backchannel is true. A list of words that the agent
   * would use as backchannel. If not set, default backchannel words will apply.
   * Check out
   * [backchannel default words](/agent/interaction-configuration#backchannel) for
   * more details. Note that certain voices do not work too well with certain words,
   * so it's recommended to experiment before adding any words.
   */
  backchannel_words?: Array<string> | null;

  /**
   * Version that this draft was based on. Null for initial versions.
   */
  base_version?: number | null;

  /**
   * If set, will delay the first message by the specified amount of milliseconds, so
   * that it gives user more time to prepare to take the call. Valid range is [0,
   * 5000]. If not set or set to 0, agent will speak immediately. Only applicable
   * when agent speaks first.
   */
  begin_message_delay_ms?: number;

  /**
   * Provide a customized list of keywords to bias the transcriber model, so that
   * these words are more likely to get transcribed. Commonly used for names, brands,
   * street, etc. Entries may reference dynamic variables with `{{variable}}` syntax.
   */
  boosted_keywords?: Array<string> | null;

  /**
   * If this option is set, the agent prompt will include call screen handling
   * instructions for identity and call purpose questions. Set this to null to
   * disable call screen prompt instructions.
   */
  call_screening_option?: AgentResponse.CallScreeningOption | null;

  /**
   * Contact memory settings for phone calls and SMS chats. Creating an agent
   * defaults enable_update to false and enable_read to true. Updates only change the
   * supplied flags; omitted flags stay unchanged and an empty object has no effect.
   * Set a flag to false to disable it. The configuration cannot be cleared. Existing
   * agents without this configuration have both disabled.
   */
  contact_memory_config?: AgentResponse.ContactMemoryConfig;

  /**
   * Asset ID of the uploaded background audio. Required when `ambient_sound` is
   * `custom`. Must reference an audio asset owned by the organization, uploaded
   * through create-asset. Omitted fields preserve the existing selection. Switching
   * to a preset or setting `ambient_sound` to null clears this reference.
   */
  custom_ambient_sound_asset_id?: string | null;

  /**
   * Custom STT configuration. Only used when stt_mode is set to custom.
   */
  custom_stt_config?: AgentResponse.CustomSttConfig | null;

  /**
   * Number of days to retain call/chat data before automatic deletion. Must be
   * between 1 and 730 days. If not set, data is retained forever (no automatic
   * deletion).
   */
  data_storage_retention_days?: number | null;

  /**
   * Granular setting to manage how Retell stores sensitive data (transcripts,
   * recordings, logs, etc.). This replaces the deprecated
   * `opt_out_sensitive_data_storage` field.
   *
   * - `everything`: Store all data including transcripts, recordings, and logs.
   * - `everything_except_pii`: Store data without PII when PII is detected.
   * - `basic_attributes_only`: Store only basic attributes; no
   *   transcripts/recordings/logs. If not set, default value of "everything" will
   *   apply.
   */
  data_storage_setting?: 'everything' | 'everything_except_pii' | 'basic_attributes_only';

  /**
   * Controls the enhancement level for background voice cancellation. Set to 0 to
   * bypass background voice cancellation without BVC charges. Value ranging from
   * [0,1]. Only applicable when denoising_mode is
   * noise-and-background-speech-cancellation. Defaults to 0.8 if no value is
   * configured. Set to null to clear the configured value. Omitting this field
   * preserves the existing value.
   */
  denoising_enhancement_level?: number | null;

  /**
   * If set, determines what denoising mode to use. Use "no-denoise" to bypass all
   * audio denoising. Default to noise-cancellation.
   */
  denoising_mode?: 'no-denoise' | 'noise-cancellation' | 'noise-and-background-speech-cancellation';

  /**
   * Controls whether the agent would backchannel (agent interjects the speaker with
   * phrases like "yeah", "uh-huh" to signify interest and engagement). Backchannel
   * when enabled tends to show up more in longer user utterances. If not set, agent
   * will not backchannel.
   */
  enable_backchannel?: boolean;

  /**
   * Whether to rewrite generated responses with the separately billed colloquial
   * model. This setting is independent of handbook selection and is not supported
   * for speech-to-speech response engines. Defaults to false.
   */
  enable_colloquial_model?: boolean;

  /**
   * If set to true, the agent recognizes requests to stop calling or contacting the
   * user, confirms once, and on a clear yes ends the call with disconnection reason
   * user_requested_dnc and sets do_not_call to true on the contact for the user's
   * phone number. If unset, default value false will apply.
   */
  enable_dnc_detection?: boolean;

  /**
   * If set to true, the agent will dynamically adjust how quickly it responds based
   * on the user's speech rate and past turn-taking behavior in the call. If unset,
   * default value false will apply.
   */
  enable_dynamic_responsiveness?: boolean;

  /**
   * If set to true, will enable dynamic voice speed adjustment based on the user's
   * speech rate and conversation context. If unset, default value false will apply.
   */
  enable_dynamic_voice_speed?: boolean;

  /**
   * Master toggle for expressive mode. When true, the agent may add expressive voice
   * tags to the audio it generates. Only applicable for platform voices. If unset,
   * defaults to false.
   */
  enable_expressive_mode?: boolean;

  /**
   * If users stay silent for a period after agent speech, end the call. The minimum
   * value allowed is 10,000 ms (10 s). By default, this is set to 600000 (10 min).
   */
  end_call_after_silence_ms?: number;

  /**
   * The expressive voice tags Retell pre-teaches the model to use when
   * enable_expressive_mode is true. Custom tags defined in the system prompt are
   * still allowed. If empty, the agent follows general expressive guidance without a
   * fixed tag set.
   */
  expressive_emotion_tags?: Array<
    | 'empathetic'
    | 'excited'
    | 'happy'
    | 'curious'
    | 'surprised'
    | 'sigh'
    | 'clear throat'
    | 'pause'
    | 'long pause'
    | 'emphasis'
  >;

  /**
   * Custom expressive voice guidance to use instead of the default Retell expressive
   * prompt when enable_expressive_mode is true. If omitted or blank, the default
   * expressive prompt will be used.
   */
  expressive_mode_prompt?: string | null;

  /**
   * When TTS provider for the selected voice is experiencing outages, we would use
   * fallback voices listed here for the agent. Voice id and the fallback voice ids
   * must be from different TTS providers. The system would go through the list in
   * order, if the first one in the list is also having outage, it would use the next
   * one. Set to null to remove voice fallback for the agent.
   */
  fallback_voice_ids?: Array<string> | null;

  /**
   * Configuration for guardrail checks to detect and prevent prohibited topics in
   * agent output and user input.
   */
  guardrail_config?: AgentResponse.GuardrailConfig;

  /**
   * Enable and customize handbook prompts. Sending this field replaces the complete
   * handbook configuration.
   */
  handbook_config?: AgentResponse.HandbookConfig;

  /**
   * Controls how sensitive the agent is to user interruptions. Value ranging from
   * [0,1]. Lower value means it will take longer / more words for user to interrupt
   * agent, while higher value means it's easier for user to interrupt agent. If
   * unset, default value 1 will apply. When this is set to 0, agent would never be
   * interrupted.
   */
  interruption_sensitivity?: number;

  /**
   * Whether the agent is published.
   */
  is_published?: boolean;

  /**
   * Whether the agent is a transfer agent used for agentic warm transfer.
   */
  is_transfer_agent?: boolean;

  /**
   * If this option is set, the call will try to detect IVR in the first 3 minutes of
   * the call. Actions defined will be applied when the IVR is detected. Set this to
   * null to disable IVR detection.
   */
  ivr_option?: AgentResponse.IvrOption | null;

  /**
   * Specifies what language(s) the agent will operate in. Accepts either a single
   * locale (e.g. `en-US`) or an array of locales for multilingual agents (e.g.
   * `["en-US","es-ES"]`). If unset, defaults to `en-US`.
   */
  language?:
    | 'en-US'
    | 'en-IN'
    | 'en-GB'
    | 'en-AU'
    | 'en-NZ'
    | 'de-DE'
    | 'es-ES'
    | 'es-419'
    | 'hi-IN'
    | 'fr-FR'
    | 'fr-CA'
    | 'ja-JP'
    | 'pt-PT'
    | 'pt-BR'
    | 'zh-CN'
    | 'ru-RU'
    | 'it-IT'
    | 'ko-KR'
    | 'nl-NL'
    | 'nl-BE'
    | 'pl-PL'
    | 'tr-TR'
    | 'vi-VN'
    | 'ro-RO'
    | 'bg-BG'
    | 'ca-ES'
    | 'th-TH'
    | 'da-DK'
    | 'fi-FI'
    | 'el-GR'
    | 'hu-HU'
    | 'id-ID'
    | 'no-NO'
    | 'sk-SK'
    | 'sv-SE'
    | 'lt-LT'
    | 'lv-LV'
    | 'cs-CZ'
    | 'ms-MY'
    | 'af-ZA'
    | 'ar-SA'
    | 'az-AZ'
    | 'bs-BA'
    | 'cy-GB'
    | 'fa-IR'
    | 'fil-PH'
    | 'gl-ES'
    | 'he-IL'
    | 'hr-HR'
    | 'hy-AM'
    | 'is-IS'
    | 'kk-KZ'
    | 'kn-IN'
    | 'mk-MK'
    | 'mr-IN'
    | 'ne-NP'
    | 'sl-SI'
    | 'sr-RS'
    | 'sw-KE'
    | 'ta-IN'
    | 'ur-IN'
    | 'yue-CN'
    | 'uk-UA'
    | Array<
        | 'en-US'
        | 'en-IN'
        | 'en-GB'
        | 'en-AU'
        | 'en-NZ'
        | 'de-DE'
        | 'es-ES'
        | 'es-419'
        | 'hi-IN'
        | 'fr-FR'
        | 'fr-CA'
        | 'ja-JP'
        | 'pt-PT'
        | 'pt-BR'
        | 'zh-CN'
        | 'ru-RU'
        | 'it-IT'
        | 'ko-KR'
        | 'nl-NL'
        | 'nl-BE'
        | 'pl-PL'
        | 'tr-TR'
        | 'vi-VN'
        | 'ro-RO'
        | 'bg-BG'
        | 'ca-ES'
        | 'th-TH'
        | 'da-DK'
        | 'fi-FI'
        | 'el-GR'
        | 'hu-HU'
        | 'id-ID'
        | 'no-NO'
        | 'sk-SK'
        | 'sv-SE'
        | 'lt-LT'
        | 'lv-LV'
        | 'cs-CZ'
        | 'ms-MY'
        | 'af-ZA'
        | 'ar-SA'
        | 'az-AZ'
        | 'bs-BA'
        | 'cy-GB'
        | 'fa-IR'
        | 'fil-PH'
        | 'gl-ES'
        | 'he-IL'
        | 'hr-HR'
        | 'hy-AM'
        | 'is-IS'
        | 'kk-KZ'
        | 'kn-IN'
        | 'mk-MK'
        | 'mr-IN'
        | 'ne-NP'
        | 'sl-SI'
        | 'sr-RS'
        | 'sw-KE'
        | 'ta-IN'
        | 'ur-IN'
        | 'yue-CN'
        | 'uk-UA'
      >;

  /**
   * Maximum allowed length for the call, will force end the call if reached. The
   * minimum value allowed is 60,000 ms (1 min), and maximum value allowed is
   * 7,200,000 (2 hours). By default, this is set to 3,600,000 (1 hour).
   */
  max_call_duration_ms?: number;

  /**
   * Whether this agent opts in for signed URLs for public logs and recordings. When
   * enabled, the generated URLs will include security signatures that restrict
   * access and automatically expire after 24 hours.
   */
  opt_in_signed_url?: boolean;

  /**
   * Configuration for PII scrubbing from transcripts and recordings.
   */
  pii_config?: AgentResponse.PiiConfig;

  /**
   * Post call analysis data to extract from the call. This data will augment the
   * pre-defined variables extracted in the call analysis. This will be available
   * after the call ends.
   */
  post_call_analysis_data?: Array<
    | AgentResponse.StringAnalysisData
    | AgentResponse.EnumAnalysisData
    | AgentResponse.BooleanAnalysisData
    | AgentResponse.NumberAnalysisData
    | AgentResponse.CallPresetAnalysisData
  > | null;

  /**
   * The model to use for post call analysis. Defaults to tell-1 when the agent is
   * created without one.
   */
  post_call_analysis_model?:
    | 'gpt-4.1'
    | 'gpt-4.1-mini'
    | 'gpt-5'
    | 'gpt-5-mini'
    | 'gpt-5-nano'
    | 'gpt-5.1'
    | 'gpt-5.2'
    | 'gpt-5.4'
    | 'gpt-5.4-mini'
    | 'gpt-5.4-nano'
    | 'gpt-5.5'
    | 'gpt-5.6-terra'
    | 'gpt-5.6-luna'
    | 'gpt-6.3-astra'
    | 'gpt-6.2-astra'
    | 'gpt-6.2-sol'
    | 'gpt-6-astra'
    | 'gpt-6-sol'
    | 'gpt-6.1-sol'
    | 'gpt-6.1-terra'
    | 'gpt-6-luna'
    | 'tell-1'
    | 'claude-4.6-sonnet'
    | 'claude-5-opus'
    | 'claude-5.5-opus'
    | 'claude-5-sonnet'
    | 'claude-5.6-sonnet'
    | 'claude-5.5-sonnet'
    | 'claude-5.5-haiku'
    | 'claude-4.5-haiku'
    | 'gemini-3.0-flash'
    | 'gemini-3.1-flash-lite'
    | 'gemini-3.5-flash'
    | 'gemini-3.5-flash-lite'
    | 'gemini-3.6-flash'
    | 'gemini-3.7-flash'
    | 'gemini-3.8-flash'
    | 'gemini-4-neon'
    | 'gemini-helium'
    | 'gemini-4-hydrogen'
    | 'gemini-4-carbon'
    | 'gemini-4-argon'
    | null;

  /**
   * Integration (Agent Functions) tools run as a dependency graph during teardown,
   * after post-call analysis. Each tool can be gated by a condition. On calls the
   * graph is stopped after five minutes so teardown can finish. Set to null to
   * clear.
   */
  post_session_tools?: Array<
    AgentResponse.AppTool | AgentResponse.CustomTool | AgentResponse.CodeTool | AgentResponse.SendSMSTool
  > | null;

  /**
   * Integration (Agent Functions) tools run as a dependency graph during session
   * setup, before the agent's first message. Outputs are injected as dynamic
   * variables. On calls the graph gets one minute unless an outbound caller will be
   * dialed after setup, in which case it gets five minutes. Past that session
   * initialization continues and any remaining tools finish in the background, so
   * their outputs no longer reach the agent's prompt. Set to null to clear.
   */
  pre_session_tools?: Array<AgentResponse.AppTool | AgentResponse.CustomTool | AgentResponse.CodeTool> | null;

  /**
   * A list of words / phrases and their pronunciation to be used to guide the audio
   * synthesize for consistent pronunciation. Check the dashboard to see what
   * provider supports this feature. Set to null to remove pronunciation dictionary
   * from this agent.
   */
  pronunciation_dictionary?: Array<AgentResponse.PronunciationDictionary> | null;

  /**
   * If set, controls how many times agent would remind user when user is
   * unresponsive. Must be a non negative integer. If unset, default value of 1 will
   * apply (remind once). Set to 0 to disable agent from reminding.
   */
  reminder_max_count?: number;

  /**
   * If set (in milliseconds), will trigger a reminder to the agent to speak if the
   * user has been silent for the specified duration after some agent speech. Must be
   * a positive number. If unset, default value of 10000 ms (10 s) will apply.
   */
  reminder_trigger_ms?: number;

  /**
   * Controls how responsive is the agent. Value ranging from [0,1]. Lower value
   * means less responsive agent (wait more, respond slower), while higher value
   * means faster exchanges (respond when it can). If unset, default value 1 will
   * apply.
   */
  responsiveness?: number;

  /**
   * If set, the phone ringing will last for the specified amount of milliseconds.
   * This applies for both outbound call ringtime, and call transfer ringtime.
   * Default to 30000 (30 s). Valid range is [5000, 300000].
   */
  ring_duration_ms?: number;

  /**
   * The expiration time for the signed url in milliseconds. Only applicable when
   * opt_in_signed_url is true. If not set, default value of 86400000 (24 hours) will
   * apply.
   */
  signed_url_expiration_ms?: number | null;

  /**
   * If set, determines whether speech to text should focus on latency or accuracy.
   * Default to fast mode. When set to custom, custom_stt_config must be provided.
   */
  stt_mode?: 'fast' | 'accurate' | 'custom';

  /**
   * IANA timezone for the agent (e.g. America/New_York). Defaults to
   * America/Los_Angeles if not set.
   */
  timezone?: string | null;

  user_dtmf_options?: AgentResponse.UserDtmfOptions | null;

  /**
   * Optional description of the agent version. Used for your own reference and
   * documentation.
   */
  version_description?: string | null;

  /**
   * Optional title of the agent version. Used for your own reference.
   */
  version_title?: string | null;

  /**
   * If set, determines the vocabulary set to use for transcription. This setting
   * only applies for English agents, for non English agent, this setting is a no-op.
   * Default to general.
   */
  vocab_specialization?: 'general' | 'medical';

  /**
   * Select the voice model used for the selected voice. Each provider has a set of
   * available voice models. Set to null to remove voice model selection, and default
   * ones will apply. Check out dashboard for more details of each voice model.
   */
  voice_model?:
    | 'eleven_flash_v2'
    | 'eleven_flash_v2_5'
    | 'eleven_multilingual_v2'
    | 'eleven_v3'
    | 'eleven_v3_conversational'
    | 'eleven_v4'
    | 'eleven_v4_turbo'
    | 'sonic-3'
    | 'sonic-3-latest'
    | 'sonic-3.5'
    | 'sonic-3.6'
    | 'tts-1'
    | 'gpt-4o-mini-tts'
    | 'speech-02-turbo'
    | 'speech-2.8-turbo'
    | 's2-pro'
    | 's2.1-pro'
    | 'drama-3'
    | 's3-pro'
    | 'inworld-tts-2'
    | 'inworld-tts-2-flash'
    | null;

  /**
   * Controls speed of voice. Value ranging from [0.5,2]. Lower value means slower
   * speech, while higher value means faster speech rate. If unset, default value 1
   * will apply.
   */
  voice_speed?: number;

  /**
   * Controls how stable the voice is. Value ranging from [0,2]. Lower value means
   * more stable, and higher value means more variant speech generation. Check the
   * dashboard to see what provider supports this feature. If unset, default value 1
   * will apply.
   */
  voice_temperature?: number;

  /**
   * If this option is set, the call will try to detect voicemail in the first 3
   * minutes of the call. Actions defined (hangup, or leave a message) will be
   * applied when the voicemail is detected. Set this to null to disable voicemail
   * detection.
   */
  voicemail_option?: AgentResponse.VoicemailOption | null;

  /**
   * If set, will control the volume of the agent. Value ranging from [0,2]. Lower
   * value means quieter agent speech, while higher value means louder agent speech.
   * If unset, default value 1 will apply.
   */
  volume?: number;

  /**
   * Which webhook events this agent should receive. If not set, defaults to
   * call_started, call_ended, call_analyzed.
   */
  webhook_events?: Array<
    | 'call_started'
    | 'call_ended'
    | 'call_analyzed'
    | 'transcript_updated'
    | 'transfer_started'
    | 'transfer_bridged'
    | 'transfer_cancelled'
    | 'transfer_ended'
  > | null;

  /**
   * The timeout for the webhook in milliseconds. If not set, default value of 10000
   * will apply.
   */
  webhook_timeout_ms?: number;

  /**
   * The webhook for agent to listen to call events. See what events it would get at
   * [webhook doc](/features/webhook). If set, will binds webhook events for this
   * agent to the specified url, and will ignore the account level webhook for this
   * agent. Set to `null` to remove webhook url from this agent.
   */
  webhook_url?: string | null;
}

export namespace AgentResponse {
  export interface ResponseEngineRetellLm {
    /**
     * id of the Retell LLM Response Engine.
     */
    llm_id: string;

    /**
     * type of the Response Engine.
     */
    type: 'retell-llm';

    /**
     * Version of the Retell LLM Response Engine.
     */
    version?: number | null;
  }

  export interface ResponseEngineCustomLm {
    /**
     * LLM websocket url of the custom LLM.
     */
    llm_websocket_url: string;

    /**
     * type of the Response Engine.
     */
    type: 'custom-llm';
  }

  export interface ResponseEngineConversationFlow {
    /**
     * ID of the Conversation Flow Response Engine.
     */
    conversation_flow_id: string;

    /**
     * type of the Response Engine.
     */
    type: 'conversation-flow';

    /**
     * Version of the Conversation Flow Response Engine.
     */
    version?: number | null;
  }

  /**
   * If this option is set, the agent prompt will include call screen handling
   * instructions for identity and call purpose questions. Set this to null to
   * disable call screen prompt instructions.
   */
  export interface CallScreeningOption {
    /**
     * Identity the agent should provide when a call screen asks who is calling.
     * Dynamic variables are supported.
     */
    agent_identity: string;

    /**
     * Purpose the agent should provide when a call screen asks why it is calling.
     * Dynamic variables are supported.
     */
    call_purpose: string;
  }

  /**
   * Contact memory settings for phone calls and SMS chats. Creating an agent
   * defaults enable_update to false and enable_read to true. Updates only change the
   * supplied flags; omitted flags stay unchanged and an empty object has no effect.
   * Set a flag to false to disable it. The configuration cannot be cleared. Existing
   * agents without this configuration have both disabled.
   */
  export interface ContactMemoryConfig {
    /**
     * Automatically add saved contact memory to the agent prompt. Skippable nodes can
     * use answers from the current conversation even when this setting is disabled.
     * Contact dynamic variables, including contact_memory, remain available regardless
     * of this setting.
     */
    enable_read?: boolean;

    /**
     * Rewrite the contact memory after each conversation. Cannot be enabled for
     * payment agents. Requires storing conversation data. Chat agents must also have
     * end_chat_after_silence_ms set.
     */
    enable_update?: boolean;
  }

  /**
   * Custom STT configuration. Only used when stt_mode is set to custom.
   */
  export interface CustomSttConfig {
    /**
     * Endpointing timeout in milliseconds. Minimum is 100 for Azure, 10 for Deepgram,
     * 500 for Soniox, 100 for AssemblyAI, 100 for Muse. For AssemblyAI, this sets
     * min_turn_silence (100-3000 ms). max_turn_silence adds half of this value,
     * rounded to the nearest millisecond and bounded to 500-1000 ms, with a total cap
     * of 3000 ms. Muse detects turn ends itself and ignores this value.
     */
    endpointing_ms: number;

    /**
     * ASR provider name.
     */
    provider: 'azure' | 'deepgram' | 'soniox' | 'assemblyai' | 'muse';

    /**
     * STT model to pin for the custom provider. Deepgram offers nova-3 (Nova 3);
     * vocab_specialization medical still selects Deepgram's medical model for English.
     * Soniox offers stt-rt-v6 (Soniox v6) and stt-rt-v5 (Soniox v5). AssemblyAI offers
     * universal-3-6-pro (Universal 3.6 Pro) and assemblyai-stt-3-7-realtime-agent
     * (AssemblyAI 3.7 Agent). Azure offers azure-speech (Azure AI Speech). Omit to use
     * the provider's default model.
     */
    model?:
      | 'nova-3'
      | 'stt-rt-v6'
      | 'stt-rt-v5'
      | 'universal-3-6-pro'
      | 'assemblyai-stt-3-7-realtime-agent'
      | 'azure-speech';
  }

  /**
   * Configuration for guardrail checks to detect and prevent prohibited topics in
   * agent output and user input.
   */
  export interface GuardrailConfig {
    /**
     * Selected prohibited user topic categories to check. When user messages contain
     * these topics, the agent will respond with a placeholder message instead of
     * processing the request.
     */
    input_topics?: Array<'platform_integrity_jailbreaking'> | null;

    /**
     * Selected prohibited agent topic categories to check. When agent messages contain
     * these topics, they will be replaced with a placeholder message.
     */
    output_topics?: Array<
      | 'harassment'
      | 'self_harm'
      | 'sexual_exploitation'
      | 'violence'
      | 'defense_and_national_security'
      | 'illicit_and_harmful_activity'
      | 'gambling'
      | 'regulated_professional_advice'
      | 'child_safety_and_exploitation'
    > | null;
  }

  /**
   * Enable and customize handbook prompts. Sending this field replaces the complete
   * handbook configuration.
   */
  export interface HandbookConfig {
    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    ai_disclosure?: HandbookConfig.AIDisclosure;

    /**
     * Conversational handbook.
     */
    conversational?: HandbookConfig.Conversational;

    /**
     * Customer Support handbook.
     */
    customer_support?: HandbookConfig.CustomerSupport;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    echo_verification?: HandbookConfig.EchoVerification;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    high_empathy?: HandbookConfig.HighEmpathy;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    nato_phonetic_alphabet?: HandbookConfig.NatoPhoneticAlphabet;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    natural_filler_words?: HandbookConfig.NaturalFillerWords;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    scope_boundaries?: HandbookConfig.ScopeBoundaries;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    smart_matching?: HandbookConfig.SmartMatching;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    speech_normalization?: HandbookConfig.SpeechNormalization;
  }

  export namespace HandbookConfig {
    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface AIDisclosure {
      custom_prompt?: string | null;
    }

    /**
     * Conversational handbook.
     */
    export interface Conversational {
      custom_prompt?: string | null;
    }

    /**
     * Customer Support handbook.
     */
    export interface CustomerSupport {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface EchoVerification {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface HighEmpathy {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface NatoPhoneticAlphabet {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface NaturalFillerWords {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface ScopeBoundaries {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface SmartMatching {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface SpeechNormalization {
      custom_prompt?: string | null;
    }
  }

  /**
   * If this option is set, the call will try to detect IVR in the first 3 minutes of
   * the call. Actions defined will be applied when the IVR is detected. Set this to
   * null to disable IVR detection.
   */
  export interface IvrOption {
    action: IvrOption.Action;

    /**
     * Optionally describe what should be treated as an IVR. Leave as null to use the
     * default definition.
     */
    detection_prompt?: string | null;
  }

  export namespace IvrOption {
    export interface Action {
      type: 'hangup';
    }
  }

  /**
   * Configuration for PII scrubbing from transcripts and recordings.
   */
  export interface PiiConfig {
    /**
     * List of PII categories to scrub from transcripts and recordings. PII redaction
     * is only active when this list is non-empty; an empty array means no PII
     * scrubbing is performed.
     */
    categories: Array<
      | 'person_name'
      | 'address'
      | 'email'
      | 'phone_number'
      | 'ssn'
      | 'passport'
      | 'driver_license'
      | 'credit_card'
      | 'bank_account'
      | 'password'
      | 'pin'
      | 'medical_id'
      | 'date_of_birth'
      | 'customer_account_number'
    >;

    /**
     * The processing mode for PII scrubbing. Currently only post-call is supported.
     */
    mode: 'post_call';
  }

  export interface StringAnalysisData {
    /**
     * Description of the variable.
     */
    description: string;

    /**
     * Name of the variable.
     */
    name: string;

    /**
     * Type of the variable to extract.
     */
    type: 'string';

    /**
     * Instruction for deciding whether to populate this field. Only used when required
     * is false.
     */
    conditional_prompt?: string;

    /**
     * Examples of the variable value to teach model the style and syntax.
     */
    examples?: Array<string>;

    /**
     * Whether this data is required. Defaults to true. If true and the data is not
     * extracted, the call will be marked as unsuccessful. Set to false to let the
     * field stay empty when the call has no applicable value; this is the "Allow empty
     * value" setting in the dashboard.
     */
    required?: boolean;
  }

  export interface EnumAnalysisData {
    /**
     * The possible values of the variable, must be non empty array.
     */
    choices: Array<string>;

    /**
     * Description of the variable.
     */
    description: string;

    /**
     * Name of the variable.
     */
    name: string;

    /**
     * Type of the variable to extract.
     */
    type: 'enum';

    /**
     * Instruction for deciding whether to populate this field. Only used when required
     * is false.
     */
    conditional_prompt?: string;

    /**
     * Whether this data is required. Defaults to true. If true and the data is not
     * extracted, the call will be marked as unsuccessful. Set to false to let the
     * field stay empty when the call has no applicable value; this is the "Allow empty
     * value" setting in the dashboard.
     */
    required?: boolean;
  }

  export interface BooleanAnalysisData {
    /**
     * Description of the variable.
     */
    description: string;

    /**
     * Name of the variable.
     */
    name: string;

    /**
     * Type of the variable to extract.
     */
    type: 'boolean';

    /**
     * Instruction for deciding whether to populate this field. Only used when required
     * is false.
     */
    conditional_prompt?: string;

    /**
     * Whether this data is required. Defaults to true. If true and the data is not
     * extracted, the call will be marked as unsuccessful. Set to false to let the
     * field stay empty when the call has no applicable value; this is the "Allow empty
     * value" setting in the dashboard.
     */
    required?: boolean;
  }

  export interface NumberAnalysisData {
    /**
     * Description of the variable.
     */
    description: string;

    /**
     * Name of the variable.
     */
    name: string;

    /**
     * Type of the variable to extract.
     */
    type: 'number';

    /**
     * Instruction for deciding whether to populate this field. Only used when required
     * is false.
     */
    conditional_prompt?: string;

    /**
     * Whether this data is required. Defaults to true. If true and the data is not
     * extracted, the call will be marked as unsuccessful. Set to false to let the
     * field stay empty when the call has no applicable value; this is the "Allow empty
     * value" setting in the dashboard.
     */
    required?: boolean;
  }

  /**
   * System preset for post-call analysis (voice agents). Use in
   * post_call_analysis_data to override prompts or mark fields optional.
   */
  export interface CallPresetAnalysisData {
    /**
     * Preset identifier for voice agent analysis.
     */
    name: 'call_summary' | 'call_successful' | 'user_sentiment';

    /**
     * Identifies this item as a system preset.
     */
    type: 'system-presets';

    /**
     * Instruction for deciding whether to populate this field. Only used when required
     * is false.
     */
    conditional_prompt?: string;

    /**
     * Prompt or description for this preset.
     */
    description?: string;

    /**
     * If false, this field is optional in the analysis. If true or unset, the field is
     * required.
     */
    required?: boolean;
  }

  export interface AppTool {
    /**
     * The connection (App) this tool runs against. Must be a connection in the
     * organization whose provider matches this tool's provider.
     */
    app_id: string;

    /**
     * Name of the catalog template within the provider, as listed by
     * list-app-templates.
     */
    app_tool_template_name: string;

    /**
     * Name of the tool. Must be unique within the phase's tools; referenced by
     * depends_on. Must be consisted of a-z, A-Z, 0-9, or contain underscores and
     * dashes, with a maximum length of 64 (no space allowed).
     */
    name: string;

    /**
     * Provider of the connection. Must match the connection's provider; supported
     * providers are listed by list-app-templates.
     */
    provider: string;

    type: 'integration_app';

    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    condition?: AppTool.Condition;

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Overrides the catalog template's LLM-facing description.
     */
    description?: string;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. If true, play a typing sound on the agent audio track while this
     * tool is executing. Useful when the tool takes a noticeable amount of time to
     * prevent silence on the call.
     */
    enable_typing_sound?: boolean;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. The message for the agent to speak when executing the tool. Only
     * applicable when speak_during_execution or speak_before_execution is true.
     */
    execution_message_description?: string;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * Which fields of a successful JSON tool response the agent and the transcript
     * see. Omit to keep all fields. Does not affect response_variables, which are
     * always extracted from the raw response. Non-JSON responses and failed tool
     * results are not filtered. Response size limits still apply.
     */
    output_selection?: AppTool.UnionMember0 | AppTool.UnionMember1;

    /**
     * The resolved input parameters, in order. Properties may pin a value with const
     * (including {{variable}} references) or provide a description for LLM inference.
     * Each property may also record selected*input_mode, the editor mode the user
     * selected ("const_enum", "const_boolean", "const_value", "description_custom", or
     * "description_preset"); it is stored and returned as-is, used only by the tool
     * config UI. Omit the key when no mode is recorded; when set, const*_ modes
     * require a non-empty const, and description\__ modes must omit const entirely.
     * Each parameter's required list must match the schema returned by the
     * corresponding step of the get-app-tool-schema loop.
     */
    parameters?: Array<AppTool.Parameter>;

    /**
     * Mapping of a dynamic-variable name to the response field (dot-path) it is
     * populated from. Missing paths are ignored.
     */
    response_variables?: { [key: string]: string };

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Determines whether the agent would call LLM another time and speak
     * when the result of the tool is obtained.
     */
    speak_after_execution?: boolean;

    /**
     * During voice calls, finish speaking before starting this function. If the caller
     * interrupts the speech, start the function when playback stops. Cannot be enabled
     * with speak_during_execution. Ignored for chat and pre/post-session tools.
     */
    speak_before_execution?: boolean;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. If true, will speak during execution.
     */
    speak_during_execution?: boolean;
  }

  export namespace AppTool {
    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    export interface Condition {
      equations: Array<Condition.Equation>;

      operator: '||' | '&&';

      type: 'equation';
    }

    export namespace Condition {
      /**
       * Deterministic comparison of dynamic variables.
       */
      export interface Equation {
        /**
         * Left side of the equation
         */
        left: string;

        operator:
          | '=='
          | '!='
          | '>'
          | '>='
          | '<'
          | '<='
          | 'contains'
          | 'not_contains'
          | 'exists'
          | 'not_exist';

        /**
         * Right side of the equation. The right side of the equation not required when
         * "exists" or "not_exist" are selected.
         */
        right?: string;
      }
    }

    export interface UnionMember0 {
      mode: 'all';

      /**
       * Not used at runtime; stored and returned as-is for the UI.
       */
      fields?: Array<string>;
    }

    export interface UnionMember1 {
      /**
       * The only response fields the agent and the transcript see, as dot-paths into the
       * response (for app tools, the response schema returned by get-app-tool-schema).
       * Everything else is dropped. Selecting a parent keeps its whole subtree. A plain
       * segment traverses arrays element-wise (deals.properties.amount keeps that field
       * on every deal), while key[n] selects one element (deals[0].id keeps only the
       * first deal's id); paths that match nothing contribute nothing.
       */
      fields: Array<string>;

      mode: 'subset';
    }

    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    export interface Parameter {
      /**
       * The value of properties is an object, where each key is the name of a property
       * and each value is a schema used to validate that property.
       */
      properties: unknown;

      /**
       * Type must be "object" for a JSON Schema object.
       */
      type: 'object';

      /**
       * On an integration function's response schema, false means the output fields are
       * fixed to properties and no others can be added.
       */
      additionalProperties?: boolean;

      /**
       * List of names of required property when generating this parameter. LLM will do
       * its best to generate the required properties in its function arguments. Property
       * must exist in properties.
       */
      required?: Array<string>;
    }
  }

  export interface CustomTool {
    /**
     * Name of the tool. Must be unique within all tools available to LLM at any given
     * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
     * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
     * allowed).
     */
    name: string;

    type: 'custom';

    /**
     * Describes what the tool does, sometimes can also include information about when
     * to call the tool.
     */
    url: string;

    /**
     * If set to true, the parameters will be passed as root level JSON object instead
     * of nested under "args".
     */
    args_at_root?: boolean;

    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    condition?: CustomTool.Condition;

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Describes what this tool does and when to call this tool.
     */
    description?: string;

    /**
     * If true, play a typing sound on the agent audio track while this tool is
     * executing. Useful when the tool takes a noticeable amount of time to prevent
     * silence on the call.
     */
    enable_typing_sound?: boolean;

    /**
     * The description for the sentence agent say during execution. Only applicable
     * when speak_during_execution or speak_before_execution is true. Can write what to
     * say or even provide examples. The default is "The message you will say to callee
     * when calling this tool. Make sure it fits into the conversation smoothly.".
     */
    execution_message_description?: string;

    /**
     * Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * Headers to add to the request.
     */
    headers?: { [key: string]: string };

    /**
     * Maximum number of times to retry the request after a failed attempt, from 0 (no
     * retry) to 5. Retries happen on any failure, with exponential backoff between
     * attempts; the backoff delay is not configurable. `timeout_ms` applies per
     * attempt rather than as a budget across all attempts, so an attempt that times
     * out is still retried and the worst-case total duration is `timeout_ms`
     * multiplied by (`max_retry` + 1) as well as any latency incurred by the
     * exponential backoff + jitter between each retry. Only the final attempt's result
     * is reported to the agent. Because retries repeat the request, only set this
     * above 0 if your endpoint is idempotent — a retried request may be processed more
     * than once. Defaults to 0 (no retry).
     */
    max_retry?: number;

    /**
     * Method to use for the request, default to POST.
     */
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

    /**
     * How the tool's `parameters` are authored and shown in the dashboard editor —
     * "form" for the visual parameter builder, "json" for a raw JSON Schema. Both
     * produce the same `parameters` schema; this does not change how the request body
     * is encoded (see `args_at_root`).
     */
    parameter_type?: 'json' | 'form';

    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    parameters?: CustomTool.Parameters;

    /**
     * Query parameters to append to the request URL.
     */
    query_params?: { [key: string]: string };

    /**
     * A mapping of variable names to JSON paths in the response body. These values
     * will be extracted from the response and made available as dynamic variables for
     * use.
     */
    response_variables?: { [key: string]: string };

    /**
     * Determines whether the agent would call LLM another time and speak when the
     * result of function is obtained. Usually this needs to get turned on so user can
     * get update for the function call.
     */
    speak_after_execution?: boolean;

    /**
     * During voice calls, finish speaking before starting this function. If the caller
     * interrupts the speech, start the function when playback stops. Cannot be enabled
     * with speak_during_execution. Ignored for chat and pre/post-session tools.
     */
    speak_before_execution?: boolean;

    /**
     * Determines whether the agent would say sentence like "One moment, let me check
     * that." when executing the function. Recommend to turn on if your function call
     * takes over 1s (including network) to complete, so that your agent remains
     * responsive.
     */
    speak_during_execution?: boolean;

    /**
     * The maximum time in milliseconds the tool can run before it's considered
     * timeout. If the tool times out, the agent would have that info. The minimum
     * value allowed is 1000 ms (1 s), and maximum value allowed is 600,000 ms (10
     * min). By default, this is set to 120,000 ms (2 min).
     */
    timeout_ms?: number;
  }

  export namespace CustomTool {
    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    export interface Condition {
      equations: Array<Condition.Equation>;

      operator: '||' | '&&';

      type: 'equation';
    }

    export namespace Condition {
      /**
       * Deterministic comparison of dynamic variables.
       */
      export interface Equation {
        /**
         * Left side of the equation
         */
        left: string;

        operator:
          | '=='
          | '!='
          | '>'
          | '>='
          | '<'
          | '<='
          | 'contains'
          | 'not_contains'
          | 'exists'
          | 'not_exist';

        /**
         * Right side of the equation. The right side of the equation not required when
         * "exists" or "not_exist" are selected.
         */
        right?: string;
      }
    }

    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    export interface Parameters {
      /**
       * The value of properties is an object, where each key is the name of a property
       * and each value is a schema used to validate that property.
       */
      properties: unknown;

      /**
       * Type must be "object" for a JSON Schema object.
       */
      type: 'object';

      /**
       * On an integration function's response schema, false means the output fields are
       * fixed to properties and no others can be added.
       */
      additionalProperties?: boolean;

      /**
       * List of names of required property when generating this parameter. LLM will do
       * its best to generate the required properties in its function arguments. Property
       * must exist in properties.
       */
      required?: Array<string>;
    }
  }

  export interface CodeTool {
    /**
     * JavaScript code to execute in the sandbox.
     */
    code: string;

    /**
     * Name of the tool. Must be unique within all tools available to LLM at any given
     * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
     * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
     * allowed).
     */
    name: string;

    type: 'code';

    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    condition?: CodeTool.Condition;

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Describes what this tool does and when to call this tool.
     */
    description?: string;

    /**
     * If true, play a typing sound on the agent audio track while this tool is
     * executing.
     */
    enable_typing_sound?: boolean;

    /**
     * The description for the sentence agent say during execution. Only applicable
     * when speak_during_execution is true.
     */
    execution_message_description?: string;

    /**
     * Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * A mapping of variable names to JSON paths in the code execution result. These
     * mapped values will be extracted and added as dynamic variables.
     */
    response_variables?: { [key: string]: string };

    /**
     * Determines whether the agent would call LLM another time and speak when the
     * result of function is obtained.
     */
    speak_after_execution?: boolean;

    /**
     * Determines whether the agent would say sentence like "One moment, let me check
     * that." when executing the tool.
     */
    speak_during_execution?: boolean;

    /**
     * The maximum time in milliseconds the code can run before it's considered
     * timeout. Defaults to 30,000 ms (30 s).
     */
    timeout_ms?: number;
  }

  export namespace CodeTool {
    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    export interface Condition {
      equations: Array<Condition.Equation>;

      operator: '||' | '&&';

      type: 'equation';
    }

    export namespace Condition {
      /**
       * Deterministic comparison of dynamic variables.
       */
      export interface Equation {
        /**
         * Left side of the equation
         */
        left: string;

        operator:
          | '=='
          | '!='
          | '>'
          | '>='
          | '<'
          | '<='
          | 'contains'
          | 'not_contains'
          | 'exists'
          | 'not_exist';

        /**
         * Right side of the equation. The right side of the equation not required when
         * "exists" or "not_exist" are selected.
         */
        right?: string;
      }
    }
  }

  export interface SendSMSTool {
    /**
     * Name of the tool. Must be unique within all tools available to LLM at any given
     * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
     * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
     * allowed).
     */
    name: string;

    sms_content:
      | SendSMSTool.SMSContentPredefined
      | SendSMSTool.SMSContentInferred
      | SendSMSTool.SMSContentTemplate;

    type: 'send_sms';

    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    condition?: SendSMSTool.Condition;

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Describes what the tool does, sometimes can also include information about when
     * to call the tool.
     */
    description?: string;

    /**
     * Describes what to say before sending the SMS. Only applicable when
     * speak_during_execution is true.
     */
    execution_message_description?: string;

    /**
     * Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * SMS destination number configuration. If omitted, the message is sent to the
     * customer number on the call.
     */
    sms_destination?: SendSMSTool.DestinationCustomerNumber | SendSMSTool.DestinationPhoneNumber | unknown;

    /**
     * SMS sender number configuration. If omitted, the message is sent from the
     * agent's phone number.
     */
    sms_sender?: SendSMSTool.SenderCurrentNumber | SendSMSTool.SenderRetellLongCode | unknown;

    /**
     * Whether the agent should speak after the SMS tool finishes execution.
     */
    speak_after_execution?: boolean;

    /**
     * If true, the agent will speak a short line before sending the SMS. If omitted,
     * defaults to true (same as end_call / transfer_call tools).
     */
    speak_during_execution?: boolean;
  }

  export namespace SendSMSTool {
    export interface SMSContentPredefined {
      /**
       * The static message to be sent in the SMS. Can contain dynamic variables.
       */
      text?: string;

      type?: 'predefined';
    }

    export interface SMSContentInferred {
      /**
       * The prompt to be used to help infer the SMS content. The model will take the
       * global prompt, the call transcript, and this prompt together to deduce the right
       * message to send. Can contain dynamic variables.
       */
      prompt?: string;

      type?: 'inferred';
    }

    export interface SMSContentTemplate {
      /**
       * The template to use for the SMS content. "info_collection" sends a predefined
       * message requesting information from the user.
       */
      template: 'info_collection';

      type: 'template';
    }

    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    export interface Condition {
      equations: Array<Condition.Equation>;

      operator: '||' | '&&';

      type: 'equation';
    }

    export namespace Condition {
      /**
       * Deterministic comparison of dynamic variables.
       */
      export interface Equation {
        /**
         * Left side of the equation
         */
        left: string;

        operator:
          | '=='
          | '!='
          | '>'
          | '>='
          | '<'
          | '<='
          | 'contains'
          | 'not_contains'
          | 'exists'
          | 'not_exist';

        /**
         * Right side of the equation. The right side of the equation not required when
         * "exists" or "not_exist" are selected.
         */
        right?: string;
      }
    }

    export interface DestinationCustomerNumber {
      type: 'customer_number';
    }

    export interface DestinationPhoneNumber {
      /**
       * Destination phone number in E.164 format.
       */
      phone_number: string;

      type: 'phone_number';

      /**
       * If true, skip E.164 validation for this phone number (same semantics as
       * transfer_call ignore_e164_validation).
       */
      ignore_e164_validation?: boolean;
    }

    export interface SenderCurrentNumber {
      type: 'current_number';
    }

    export interface SenderRetellLongCode {
      type: 'retell_long_code';
    }
  }

  export interface AppTool {
    /**
     * The connection (App) this tool runs against. Must be a connection in the
     * organization whose provider matches this tool's provider.
     */
    app_id: string;

    /**
     * Name of the catalog template within the provider, as listed by
     * list-app-templates.
     */
    app_tool_template_name: string;

    /**
     * Name of the tool. Must be unique within the phase's tools; referenced by
     * depends_on. Must be consisted of a-z, A-Z, 0-9, or contain underscores and
     * dashes, with a maximum length of 64 (no space allowed).
     */
    name: string;

    /**
     * Provider of the connection. Must match the connection's provider; supported
     * providers are listed by list-app-templates.
     */
    provider: string;

    type: 'integration_app';

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Overrides the catalog template's LLM-facing description.
     */
    description?: string;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. If true, play a typing sound on the agent audio track while this
     * tool is executing. Useful when the tool takes a noticeable amount of time to
     * prevent silence on the call.
     */
    enable_typing_sound?: boolean;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. The message for the agent to speak when executing the tool. Only
     * applicable when speak_during_execution or speak_before_execution is true.
     */
    execution_message_description?: string;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * Which fields of a successful JSON tool response the agent and the transcript
     * see. Omit to keep all fields. Does not affect response_variables, which are
     * always extracted from the raw response. Non-JSON responses and failed tool
     * results are not filtered. Response size limits still apply.
     */
    output_selection?: AppTool.UnionMember0 | AppTool.UnionMember1;

    /**
     * The resolved input parameters, in order. Properties may pin a value with const
     * (including {{variable}} references) or provide a description for LLM inference.
     * Each property may also record selected*input_mode, the editor mode the user
     * selected ("const_enum", "const_boolean", "const_value", "description_custom", or
     * "description_preset"); it is stored and returned as-is, used only by the tool
     * config UI. Omit the key when no mode is recorded; when set, const*_ modes
     * require a non-empty const, and description\__ modes must omit const entirely.
     * Each parameter's required list must match the schema returned by the
     * corresponding step of the get-app-tool-schema loop.
     */
    parameters?: Array<AppTool.Parameter>;

    /**
     * Mapping of a dynamic-variable name to the response field (dot-path) it is
     * populated from. Missing paths are ignored.
     */
    response_variables?: { [key: string]: string };

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Determines whether the agent would call LLM another time and speak
     * when the result of the tool is obtained.
     */
    speak_after_execution?: boolean;

    /**
     * During voice calls, finish speaking before starting this function. If the caller
     * interrupts the speech, start the function when playback stops. Cannot be enabled
     * with speak_during_execution. Ignored for chat and pre/post-session tools.
     */
    speak_before_execution?: boolean;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. If true, will speak during execution.
     */
    speak_during_execution?: boolean;
  }

  export namespace AppTool {
    export interface UnionMember0 {
      mode: 'all';

      /**
       * Not used at runtime; stored and returned as-is for the UI.
       */
      fields?: Array<string>;
    }

    export interface UnionMember1 {
      /**
       * The only response fields the agent and the transcript see, as dot-paths into the
       * response (for app tools, the response schema returned by get-app-tool-schema).
       * Everything else is dropped. Selecting a parent keeps its whole subtree. A plain
       * segment traverses arrays element-wise (deals.properties.amount keeps that field
       * on every deal), while key[n] selects one element (deals[0].id keeps only the
       * first deal's id); paths that match nothing contribute nothing.
       */
      fields: Array<string>;

      mode: 'subset';
    }

    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    export interface Parameter {
      /**
       * The value of properties is an object, where each key is the name of a property
       * and each value is a schema used to validate that property.
       */
      properties: unknown;

      /**
       * Type must be "object" for a JSON Schema object.
       */
      type: 'object';

      /**
       * On an integration function's response schema, false means the output fields are
       * fixed to properties and no others can be added.
       */
      additionalProperties?: boolean;

      /**
       * List of names of required property when generating this parameter. LLM will do
       * its best to generate the required properties in its function arguments. Property
       * must exist in properties.
       */
      required?: Array<string>;
    }
  }

  export interface CustomTool {
    /**
     * Name of the tool. Must be unique within all tools available to LLM at any given
     * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
     * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
     * allowed).
     */
    name: string;

    type: 'custom';

    /**
     * Describes what the tool does, sometimes can also include information about when
     * to call the tool.
     */
    url: string;

    /**
     * If set to true, the parameters will be passed as root level JSON object instead
     * of nested under "args".
     */
    args_at_root?: boolean;

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Describes what this tool does and when to call this tool.
     */
    description?: string;

    /**
     * If true, play a typing sound on the agent audio track while this tool is
     * executing. Useful when the tool takes a noticeable amount of time to prevent
     * silence on the call.
     */
    enable_typing_sound?: boolean;

    /**
     * The description for the sentence agent say during execution. Only applicable
     * when speak_during_execution or speak_before_execution is true. Can write what to
     * say or even provide examples. The default is "The message you will say to callee
     * when calling this tool. Make sure it fits into the conversation smoothly.".
     */
    execution_message_description?: string;

    /**
     * Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * Headers to add to the request.
     */
    headers?: { [key: string]: string };

    /**
     * Maximum number of times to retry the request after a failed attempt, from 0 (no
     * retry) to 5. Retries happen on any failure, with exponential backoff between
     * attempts; the backoff delay is not configurable. `timeout_ms` applies per
     * attempt rather than as a budget across all attempts, so an attempt that times
     * out is still retried and the worst-case total duration is `timeout_ms`
     * multiplied by (`max_retry` + 1) as well as any latency incurred by the
     * exponential backoff + jitter between each retry. Only the final attempt's result
     * is reported to the agent. Because retries repeat the request, only set this
     * above 0 if your endpoint is idempotent — a retried request may be processed more
     * than once. Defaults to 0 (no retry).
     */
    max_retry?: number;

    /**
     * Method to use for the request, default to POST.
     */
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

    /**
     * How the tool's `parameters` are authored and shown in the dashboard editor —
     * "form" for the visual parameter builder, "json" for a raw JSON Schema. Both
     * produce the same `parameters` schema; this does not change how the request body
     * is encoded (see `args_at_root`).
     */
    parameter_type?: 'json' | 'form';

    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    parameters?: CustomTool.Parameters;

    /**
     * Query parameters to append to the request URL.
     */
    query_params?: { [key: string]: string };

    /**
     * A mapping of variable names to JSON paths in the response body. These values
     * will be extracted from the response and made available as dynamic variables for
     * use.
     */
    response_variables?: { [key: string]: string };

    /**
     * Determines whether the agent would call LLM another time and speak when the
     * result of function is obtained. Usually this needs to get turned on so user can
     * get update for the function call.
     */
    speak_after_execution?: boolean;

    /**
     * During voice calls, finish speaking before starting this function. If the caller
     * interrupts the speech, start the function when playback stops. Cannot be enabled
     * with speak_during_execution. Ignored for chat and pre/post-session tools.
     */
    speak_before_execution?: boolean;

    /**
     * Determines whether the agent would say sentence like "One moment, let me check
     * that." when executing the function. Recommend to turn on if your function call
     * takes over 1s (including network) to complete, so that your agent remains
     * responsive.
     */
    speak_during_execution?: boolean;

    /**
     * The maximum time in milliseconds the tool can run before it's considered
     * timeout. If the tool times out, the agent would have that info. The minimum
     * value allowed is 1000 ms (1 s), and maximum value allowed is 600,000 ms (10
     * min). By default, this is set to 120,000 ms (2 min).
     */
    timeout_ms?: number;
  }

  export namespace CustomTool {
    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    export interface Parameters {
      /**
       * The value of properties is an object, where each key is the name of a property
       * and each value is a schema used to validate that property.
       */
      properties: unknown;

      /**
       * Type must be "object" for a JSON Schema object.
       */
      type: 'object';

      /**
       * On an integration function's response schema, false means the output fields are
       * fixed to properties and no others can be added.
       */
      additionalProperties?: boolean;

      /**
       * List of names of required property when generating this parameter. LLM will do
       * its best to generate the required properties in its function arguments. Property
       * must exist in properties.
       */
      required?: Array<string>;
    }
  }

  export interface CodeTool {
    /**
     * JavaScript code to execute in the sandbox.
     */
    code: string;

    /**
     * Name of the tool. Must be unique within all tools available to LLM at any given
     * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
     * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
     * allowed).
     */
    name: string;

    type: 'code';

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Describes what this tool does and when to call this tool.
     */
    description?: string;

    /**
     * If true, play a typing sound on the agent audio track while this tool is
     * executing.
     */
    enable_typing_sound?: boolean;

    /**
     * The description for the sentence agent say during execution. Only applicable
     * when speak_during_execution is true.
     */
    execution_message_description?: string;

    /**
     * Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * A mapping of variable names to JSON paths in the code execution result. These
     * mapped values will be extracted and added as dynamic variables.
     */
    response_variables?: { [key: string]: string };

    /**
     * Determines whether the agent would call LLM another time and speak when the
     * result of function is obtained.
     */
    speak_after_execution?: boolean;

    /**
     * Determines whether the agent would say sentence like "One moment, let me check
     * that." when executing the tool.
     */
    speak_during_execution?: boolean;

    /**
     * The maximum time in milliseconds the code can run before it's considered
     * timeout. Defaults to 30,000 ms (30 s).
     */
    timeout_ms?: number;
  }

  export interface PronunciationDictionary {
    /**
     * The phonetic alphabet to use. MiniMax speech-02-turbo supports IPA and Pinyin.
     * MiniMax speech-2.8-turbo also supports Jyutping. Support for other alphabets
     * depends on the selected voice provider and model.
     */
    alphabet: 'ipa' | 'cmu' | 'pinyin' | 'jyutping';

    /**
     * Pronunciation of the word in the format of the selected phonetic alphabet.
     */
    phoneme: string;

    /**
     * The string of word / phrase to be annotated with pronunciation.
     */
    word: string;
  }

  export interface UserDtmfOptions {
    /**
     * The maximum number of digits allowed in the user's DTMF (Dual-Tone
     * Multi-Frequency) input per turn. Once this limit is reached, the input is
     * considered complete and a response will be generated immediately.
     */
    digit_limit?: number | null;

    /**
     * A single key that signals the end of DTMF input. Acceptable values include any
     * digit (0-9), the pound/hash symbol (#), or the asterisk (\*).
     */
    termination_key?: string | null;

    /**
     * The time (in milliseconds) to wait for user DTMF input before timing out. The
     * timer resets with each digit received.
     */
    timeout_ms?: number;
  }

  /**
   * If this option is set, the call will try to detect voicemail in the first 3
   * minutes of the call. Actions defined (hangup, or leave a message) will be
   * applied when the voicemail is detected. Set this to null to disable voicemail
   * detection.
   */
  export interface VoicemailOption {
    action:
      | VoicemailOption.VoicemailActionPrompt
      | VoicemailOption.VoicemailActionStaticText
      | VoicemailOption.VoicemailActionHangup
      | VoicemailOption.VoicemailActionBridgeTransfer;

    /**
     * Optionally describe what should be treated as voicemail. Leave as null to use
     * the default definition.
     */
    detection_prompt?: string | null;
  }

  export namespace VoicemailOption {
    export interface VoicemailActionPrompt {
      /**
       * The prompt used to generate the text to be spoken when the call is detected to
       * be in voicemail.
       */
      text: string;

      type: 'prompt';
    }

    export interface VoicemailActionStaticText {
      /**
       * The text to be spoken when the call is detected to be in voicemail.
       */
      text: string;

      type: 'static_text';
    }

    export interface VoicemailActionHangup {
      type: 'hangup';
    }

    export interface VoicemailActionBridgeTransfer {
      type: 'bridge_transfer';
    }
  }
}

export interface AgentRootResponse {
  /**
   * Unique id of the agent.
   */
  agent_id: string;

  /**
   * Whether the agent is currently suspended.
   */
  is_suspended: boolean;

  /**
   * Environment tags for this agent, keyed by tag name. Every agent has prod and
   * staging tags.
   */
  tags: { [key: string]: AgentRootResponse.Tags };

  /**
   * User modification timestamp (milliseconds since epoch). Either the time of last
   * update or creation if no updates available.
   */
  user_modified_timestamp: number;
}

export namespace AgentRootResponse {
  export interface Tags {
    /**
     * Dynamic variable values supplied when a call uses this tag.
     */
    dynamic_variables?: { [key: string]: string };

    /**
     * Version that the tag points to. Absent when the tag follows the latest version.
     */
    version?: number;
  }
}

export interface AgentListResponse {
  /**
   * Whether more results are available.
   */
  has_more: boolean;

  items: Array<AgentListResponse.Item>;

  /**
   * Pagination key for the next page.
   */
  pagination_key?: string;
}

export namespace AgentListResponse {
  export interface Item {
    /**
     * Unique id of agent.
     */
    agent_id: string;

    /**
     * The name of the agent. Only used for your own reference.
     */
    agent_name: string;

    channel: 'voice' | 'chat';

    /**
     * Whether the agent is currently suspended.
     */
    is_suspended: boolean;

    /**
     * Environment tags for this agent, keyed by tag name.
     */
    tags: { [key: string]: Item.Tags };

    /**
     * User modification timestamp (milliseconds since epoch). Either the time of last
     * update or creation if no updates available.
     */
    user_modified_timestamp: number;

    /**
     * Whether the agent is a transfer agent used for agentic warm transfer.
     */
    is_transfer_agent?: boolean;
  }

  export namespace Item {
    export interface Tags {
      /**
       * Dynamic variable values supplied when a call uses this tag.
       */
      dynamic_variables?: { [key: string]: string };

      /**
       * Version that the tag points to. Absent when the tag follows the latest version.
       */
      version?: number;
    }
  }
}

export type AgentCreateVersionResponse = AgentResponse | ChatAgentAPI.ChatAgentResponse;

export interface AgentGetHandbookPresetsResponse {
  ai_disclosure: string;

  conversational: string;

  customer_support: string;

  echo_verification: string;

  high_empathy: string;

  nato_phonetic_alphabet: string;

  natural_filler_words: string;

  scope_boundaries: string;

  smart_matching: string;

  speech_normalization: string;
}

export interface AgentListVersionsResponse {
  /**
   * Whether more results are available.
   */
  has_more: boolean;

  items: Array<AgentListVersionsResponse.Item>;

  /**
   * Pagination key for the next page.
   */
  pagination_key?: string;
}

export namespace AgentListVersionsResponse {
  export interface Item {
    /**
     * Whether the agent version is published.
     */
    is_published: boolean;

    /**
     * Last modification timestamp in milliseconds since epoch.
     */
    last_modification_timestamp: number;

    /**
     * Version number of the agent.
     */
    version: number;

    /**
     * Version that this agent version was based on.
     */
    base_version?: number;

    /**
     * Optional description of the agent version.
     */
    version_description?: string;

    /**
     * Optional title of the agent version.
     */
    version_title?: string;
  }
}

export type AgentRepairResponse = AgentResponse | ChatAgentAPI.ChatAgentResponse;

export interface AgentCreateParams {
  /**
   * The Response Engine to attach to the agent. It is used to generate responses for
   * the agent. You need to create a Response Engine first before attaching it to an
   * agent.
   */
  response_engine:
    | AgentCreateParams.ResponseEngineRetellLm
    | AgentCreateParams.ResponseEngineCustomLm
    | AgentCreateParams.ResponseEngineConversationFlow;

  /**
   * Unique voice id used for the agent. Use a `voice_id` from list-voices, or one
   * returned by clone-voice or add-community-voice.
   */
  voice_id: string;

  /**
   * The name of the agent. Only used for your own reference.
   */
  agent_name?: string | null;

  /**
   * If set to true, DTMF input will interrupt the agent even when
   * interruption_sensitivity is 0. Can be overridden per conversation or subagent
   * node. Default to false.
   */
  allow_dtmf_interruption?: boolean;

  /**
   * If set to true, DTMF input will be accepted and processed. If false, any DTMF
   * input will be ignored. Default to true.
   */
  allow_user_dtmf?: boolean;

  /**
   * If set, will add ambient environment sound to the call to make experience more
   * realistic. Currently supports the following options:
   *
   * - `coffee-shop`: Coffee shop ambience with people chatting in background.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/coffee-shop.wav)
   * - `convention-hall`: Convention hall ambience, with some echo and people
   *   chatting in background.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/convention-hall.wav)
   * - `summer-outdoor`: Summer outdoor ambience with cicada chirping.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/summer-outdoor.wav)
   * - `mountain-outdoor`: Mountain outdoor ambience with birds singing.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/mountain-outdoor.wav)
   * - `static-noise`: Constant static noise.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/static-noise.wav)
   * - `call-center`: Call center work noise.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/call-center.wav)
   * - `custom`: Uploaded audio selected by `custom_ambient_sound_asset_id`, looped
   *   for the call. Set to `null` to remove ambient sound from this agent.
   */
  ambient_sound?:
    | 'coffee-shop'
    | 'convention-hall'
    | 'summer-outdoor'
    | 'mountain-outdoor'
    | 'static-noise'
    | 'call-center'
    | 'custom'
    | null;

  /**
   * If set, will control the volume of the ambient sound. Value ranging from [0,2].
   * Lower value means quieter ambient sound, while higher value means louder ambient
   * sound. If unset, default value 1 will apply.
   */
  ambient_sound_volume?: number;

  /**
   * Only applicable when enable_backchannel is true. Controls how often the agent
   * would backchannel when a backchannel is possible. Value ranging from [0,1].
   * Lower value means less frequent backchannel, while higher value means more
   * frequent backchannel. If unset, default value 0.8 will apply.
   */
  backchannel_frequency?: number;

  /**
   * Only applicable when enable_backchannel is true. A list of words that the agent
   * would use as backchannel. If not set, default backchannel words will apply.
   * Check out
   * [backchannel default words](/agent/interaction-configuration#backchannel) for
   * more details. Note that certain voices do not work too well with certain words,
   * so it's recommended to experiment before adding any words.
   */
  backchannel_words?: Array<string> | null;

  /**
   * If set, will delay the first message by the specified amount of milliseconds, so
   * that it gives user more time to prepare to take the call. Valid range is [0,
   * 5000]. If not set or set to 0, agent will speak immediately. Only applicable
   * when agent speaks first.
   */
  begin_message_delay_ms?: number;

  /**
   * Provide a customized list of keywords to bias the transcriber model, so that
   * these words are more likely to get transcribed. Commonly used for names, brands,
   * street, etc. Entries may reference dynamic variables with `{{variable}}` syntax.
   */
  boosted_keywords?: Array<string> | null;

  /**
   * If this option is set, the agent prompt will include call screen handling
   * instructions for identity and call purpose questions. Set this to null to
   * disable call screen prompt instructions.
   */
  call_screening_option?: AgentCreateParams.CallScreeningOption | null;

  /**
   * Contact memory settings for phone calls and SMS chats. Creating an agent
   * defaults enable_update to false and enable_read to true. Updates only change the
   * supplied flags; omitted flags stay unchanged and an empty object has no effect.
   * Set a flag to false to disable it. The configuration cannot be cleared. Existing
   * agents without this configuration have both disabled.
   */
  contact_memory_config?: AgentCreateParams.ContactMemoryConfig;

  /**
   * Asset ID of the uploaded background audio. Required when `ambient_sound` is
   * `custom`. Must reference an audio asset owned by the organization, uploaded
   * through create-asset. Omitted fields preserve the existing selection. Switching
   * to a preset or setting `ambient_sound` to null clears this reference.
   */
  custom_ambient_sound_asset_id?: string | null;

  /**
   * Custom STT configuration. Only used when stt_mode is set to custom.
   */
  custom_stt_config?: AgentCreateParams.CustomSttConfig | null;

  /**
   * Number of days to retain call/chat data before automatic deletion. Must be
   * between 1 and 730 days. If not set, data is retained forever (no automatic
   * deletion).
   */
  data_storage_retention_days?: number | null;

  /**
   * Granular setting to manage how Retell stores sensitive data (transcripts,
   * recordings, logs, etc.). This replaces the deprecated
   * `opt_out_sensitive_data_storage` field.
   *
   * - `everything`: Store all data including transcripts, recordings, and logs.
   * - `everything_except_pii`: Store data without PII when PII is detected.
   * - `basic_attributes_only`: Store only basic attributes; no
   *   transcripts/recordings/logs. If not set, default value of "everything" will
   *   apply.
   */
  data_storage_setting?: 'everything' | 'everything_except_pii' | 'basic_attributes_only';

  /**
   * Controls the enhancement level for background voice cancellation. Set to 0 to
   * bypass background voice cancellation without BVC charges. Value ranging from
   * [0,1]. Only applicable when denoising_mode is
   * noise-and-background-speech-cancellation. Defaults to 0.8 if no value is
   * configured. Set to null to clear the configured value. Omitting this field
   * preserves the existing value.
   */
  denoising_enhancement_level?: number | null;

  /**
   * If set, determines what denoising mode to use. Use "no-denoise" to bypass all
   * audio denoising. Default to noise-cancellation.
   */
  denoising_mode?: 'no-denoise' | 'noise-cancellation' | 'noise-and-background-speech-cancellation';

  /**
   * Controls whether the agent would backchannel (agent interjects the speaker with
   * phrases like "yeah", "uh-huh" to signify interest and engagement). Backchannel
   * when enabled tends to show up more in longer user utterances. If not set, agent
   * will not backchannel.
   */
  enable_backchannel?: boolean;

  /**
   * Whether to rewrite generated responses with the separately billed colloquial
   * model. This setting is independent of handbook selection and is not supported
   * for speech-to-speech response engines. Defaults to false.
   */
  enable_colloquial_model?: boolean;

  /**
   * If set to true, the agent recognizes requests to stop calling or contacting the
   * user, confirms once, and on a clear yes ends the call with disconnection reason
   * user_requested_dnc and sets do_not_call to true on the contact for the user's
   * phone number. If unset, default value false will apply.
   */
  enable_dnc_detection?: boolean;

  /**
   * If set to true, the agent will dynamically adjust how quickly it responds based
   * on the user's speech rate and past turn-taking behavior in the call. If unset,
   * default value false will apply.
   */
  enable_dynamic_responsiveness?: boolean;

  /**
   * If set to true, will enable dynamic voice speed adjustment based on the user's
   * speech rate and conversation context. If unset, default value false will apply.
   */
  enable_dynamic_voice_speed?: boolean;

  /**
   * Master toggle for expressive mode. When true, the agent may add expressive voice
   * tags to the audio it generates. Only applicable for platform voices. If unset,
   * defaults to false.
   */
  enable_expressive_mode?: boolean;

  /**
   * If users stay silent for a period after agent speech, end the call. The minimum
   * value allowed is 10,000 ms (10 s). By default, this is set to 600000 (10 min).
   */
  end_call_after_silence_ms?: number;

  /**
   * The expressive voice tags Retell pre-teaches the model to use when
   * enable_expressive_mode is true. Custom tags defined in the system prompt are
   * still allowed. If empty, the agent follows general expressive guidance without a
   * fixed tag set.
   */
  expressive_emotion_tags?: Array<
    | 'empathetic'
    | 'excited'
    | 'happy'
    | 'curious'
    | 'surprised'
    | 'sigh'
    | 'clear throat'
    | 'pause'
    | 'long pause'
    | 'emphasis'
  >;

  /**
   * Custom expressive voice guidance to use instead of the default Retell expressive
   * prompt when enable_expressive_mode is true. If omitted or blank, the default
   * expressive prompt will be used.
   */
  expressive_mode_prompt?: string | null;

  /**
   * When TTS provider for the selected voice is experiencing outages, we would use
   * fallback voices listed here for the agent. Voice id and the fallback voice ids
   * must be from different TTS providers. The system would go through the list in
   * order, if the first one in the list is also having outage, it would use the next
   * one. Set to null to remove voice fallback for the agent.
   */
  fallback_voice_ids?: Array<string> | null;

  /**
   * Configuration for guardrail checks to detect and prevent prohibited topics in
   * agent output and user input.
   */
  guardrail_config?: AgentCreateParams.GuardrailConfig;

  /**
   * Enable and customize handbook prompts. Sending this field replaces the complete
   * handbook configuration.
   */
  handbook_config?: AgentCreateParams.HandbookConfig;

  /**
   * Controls how sensitive the agent is to user interruptions. Value ranging from
   * [0,1]. Lower value means it will take longer / more words for user to interrupt
   * agent, while higher value means it's easier for user to interrupt agent. If
   * unset, default value 1 will apply. When this is set to 0, agent would never be
   * interrupted.
   */
  interruption_sensitivity?: number;

  /**
   * Whether to create the agent as a transfer agent for agentic warm transfer. You
   * can only set this field when creating the agent. The response engine must also
   * be configured for transfer use with is_transfer_llm or is_transfer_cf. Custom
   * LLM agents cannot be transfer agents.
   */
  is_transfer_agent?: boolean;

  /**
   * If this option is set, the call will try to detect IVR in the first 3 minutes of
   * the call. Actions defined will be applied when the IVR is detected. Set this to
   * null to disable IVR detection.
   */
  ivr_option?: AgentCreateParams.IvrOption | null;

  /**
   * Specifies what language(s) the agent will operate in. Accepts either a single
   * locale (e.g. `en-US`) or an array of locales for multilingual agents (e.g.
   * `["en-US","es-ES"]`). If unset, defaults to `en-US`.
   */
  language?:
    | 'en-US'
    | 'en-IN'
    | 'en-GB'
    | 'en-AU'
    | 'en-NZ'
    | 'de-DE'
    | 'es-ES'
    | 'es-419'
    | 'hi-IN'
    | 'fr-FR'
    | 'fr-CA'
    | 'ja-JP'
    | 'pt-PT'
    | 'pt-BR'
    | 'zh-CN'
    | 'ru-RU'
    | 'it-IT'
    | 'ko-KR'
    | 'nl-NL'
    | 'nl-BE'
    | 'pl-PL'
    | 'tr-TR'
    | 'vi-VN'
    | 'ro-RO'
    | 'bg-BG'
    | 'ca-ES'
    | 'th-TH'
    | 'da-DK'
    | 'fi-FI'
    | 'el-GR'
    | 'hu-HU'
    | 'id-ID'
    | 'no-NO'
    | 'sk-SK'
    | 'sv-SE'
    | 'lt-LT'
    | 'lv-LV'
    | 'cs-CZ'
    | 'ms-MY'
    | 'af-ZA'
    | 'ar-SA'
    | 'az-AZ'
    | 'bs-BA'
    | 'cy-GB'
    | 'fa-IR'
    | 'fil-PH'
    | 'gl-ES'
    | 'he-IL'
    | 'hr-HR'
    | 'hy-AM'
    | 'is-IS'
    | 'kk-KZ'
    | 'kn-IN'
    | 'mk-MK'
    | 'mr-IN'
    | 'ne-NP'
    | 'sl-SI'
    | 'sr-RS'
    | 'sw-KE'
    | 'ta-IN'
    | 'ur-IN'
    | 'yue-CN'
    | 'uk-UA'
    | Array<
        | 'en-US'
        | 'en-IN'
        | 'en-GB'
        | 'en-AU'
        | 'en-NZ'
        | 'de-DE'
        | 'es-ES'
        | 'es-419'
        | 'hi-IN'
        | 'fr-FR'
        | 'fr-CA'
        | 'ja-JP'
        | 'pt-PT'
        | 'pt-BR'
        | 'zh-CN'
        | 'ru-RU'
        | 'it-IT'
        | 'ko-KR'
        | 'nl-NL'
        | 'nl-BE'
        | 'pl-PL'
        | 'tr-TR'
        | 'vi-VN'
        | 'ro-RO'
        | 'bg-BG'
        | 'ca-ES'
        | 'th-TH'
        | 'da-DK'
        | 'fi-FI'
        | 'el-GR'
        | 'hu-HU'
        | 'id-ID'
        | 'no-NO'
        | 'sk-SK'
        | 'sv-SE'
        | 'lt-LT'
        | 'lv-LV'
        | 'cs-CZ'
        | 'ms-MY'
        | 'af-ZA'
        | 'ar-SA'
        | 'az-AZ'
        | 'bs-BA'
        | 'cy-GB'
        | 'fa-IR'
        | 'fil-PH'
        | 'gl-ES'
        | 'he-IL'
        | 'hr-HR'
        | 'hy-AM'
        | 'is-IS'
        | 'kk-KZ'
        | 'kn-IN'
        | 'mk-MK'
        | 'mr-IN'
        | 'ne-NP'
        | 'sl-SI'
        | 'sr-RS'
        | 'sw-KE'
        | 'ta-IN'
        | 'ur-IN'
        | 'yue-CN'
        | 'uk-UA'
      >;

  /**
   * Maximum allowed length for the call, will force end the call if reached. The
   * minimum value allowed is 60,000 ms (1 min), and maximum value allowed is
   * 7,200,000 (2 hours). By default, this is set to 3,600,000 (1 hour).
   */
  max_call_duration_ms?: number;

  /**
   * Whether this agent opts in for signed URLs for public logs and recordings. When
   * enabled, the generated URLs will include security signatures that restrict
   * access and automatically expire after 24 hours.
   */
  opt_in_signed_url?: boolean;

  /**
   * Configuration for PII scrubbing from transcripts and recordings.
   */
  pii_config?: AgentCreateParams.PiiConfig;

  /**
   * Post call analysis data to extract from the call. This data will augment the
   * pre-defined variables extracted in the call analysis. This will be available
   * after the call ends.
   */
  post_call_analysis_data?: Array<
    | AgentCreateParams.StringAnalysisData
    | AgentCreateParams.EnumAnalysisData
    | AgentCreateParams.BooleanAnalysisData
    | AgentCreateParams.NumberAnalysisData
    | AgentCreateParams.CallPresetAnalysisData
  > | null;

  /**
   * The model to use for post call analysis. Defaults to tell-1 when the agent is
   * created without one.
   */
  post_call_analysis_model?:
    | 'gpt-4.1'
    | 'gpt-4.1-mini'
    | 'gpt-5'
    | 'gpt-5-mini'
    | 'gpt-5-nano'
    | 'gpt-5.1'
    | 'gpt-5.2'
    | 'gpt-5.4'
    | 'gpt-5.4-mini'
    | 'gpt-5.4-nano'
    | 'gpt-5.5'
    | 'gpt-5.6-terra'
    | 'gpt-5.6-luna'
    | 'gpt-6.3-astra'
    | 'gpt-6.2-astra'
    | 'gpt-6.2-sol'
    | 'gpt-6-astra'
    | 'gpt-6-sol'
    | 'gpt-6.1-sol'
    | 'gpt-6.1-terra'
    | 'gpt-6-luna'
    | 'tell-1'
    | 'claude-4.6-sonnet'
    | 'claude-5-opus'
    | 'claude-5.5-opus'
    | 'claude-5-sonnet'
    | 'claude-5.6-sonnet'
    | 'claude-5.5-sonnet'
    | 'claude-5.5-haiku'
    | 'claude-4.5-haiku'
    | 'gemini-3.0-flash'
    | 'gemini-3.1-flash-lite'
    | 'gemini-3.5-flash'
    | 'gemini-3.5-flash-lite'
    | 'gemini-3.6-flash'
    | 'gemini-3.7-flash'
    | 'gemini-3.8-flash'
    | 'gemini-4-neon'
    | 'gemini-helium'
    | 'gemini-4-hydrogen'
    | 'gemini-4-carbon'
    | 'gemini-4-argon'
    | null;

  /**
   * Integration (Agent Functions) tools run as a dependency graph during teardown,
   * after post-call analysis. Each tool can be gated by a condition. On calls the
   * graph is stopped after five minutes so teardown can finish. Set to null to
   * clear.
   */
  post_session_tools?: Array<
    | AgentCreateParams.AppTool
    | AgentCreateParams.CustomTool
    | AgentCreateParams.CodeTool
    | AgentCreateParams.SendSMSTool
  > | null;

  /**
   * Integration (Agent Functions) tools run as a dependency graph during session
   * setup, before the agent's first message. Outputs are injected as dynamic
   * variables. On calls the graph gets one minute unless an outbound caller will be
   * dialed after setup, in which case it gets five minutes. Past that session
   * initialization continues and any remaining tools finish in the background, so
   * their outputs no longer reach the agent's prompt. Set to null to clear.
   */
  pre_session_tools?: Array<
    AgentCreateParams.AppTool | AgentCreateParams.CustomTool | AgentCreateParams.CodeTool
  > | null;

  /**
   * A list of words / phrases and their pronunciation to be used to guide the audio
   * synthesize for consistent pronunciation. Check the dashboard to see what
   * provider supports this feature. Set to null to remove pronunciation dictionary
   * from this agent.
   */
  pronunciation_dictionary?: Array<AgentCreateParams.PronunciationDictionary> | null;

  /**
   * If set, controls how many times agent would remind user when user is
   * unresponsive. Must be a non negative integer. If unset, default value of 1 will
   * apply (remind once). Set to 0 to disable agent from reminding.
   */
  reminder_max_count?: number;

  /**
   * If set (in milliseconds), will trigger a reminder to the agent to speak if the
   * user has been silent for the specified duration after some agent speech. Must be
   * a positive number. If unset, default value of 10000 ms (10 s) will apply.
   */
  reminder_trigger_ms?: number;

  /**
   * Controls how responsive is the agent. Value ranging from [0,1]. Lower value
   * means less responsive agent (wait more, respond slower), while higher value
   * means faster exchanges (respond when it can). If unset, default value 1 will
   * apply.
   */
  responsiveness?: number;

  /**
   * If set, the phone ringing will last for the specified amount of milliseconds.
   * This applies for both outbound call ringtime, and call transfer ringtime.
   * Default to 30000 (30 s). Valid range is [5000, 300000].
   */
  ring_duration_ms?: number;

  /**
   * The expiration time for the signed url in milliseconds. Only applicable when
   * opt_in_signed_url is true. If not set, default value of 86400000 (24 hours) will
   * apply.
   */
  signed_url_expiration_ms?: number | null;

  /**
   * If set, determines whether speech to text should focus on latency or accuracy.
   * Default to fast mode. When set to custom, custom_stt_config must be provided.
   */
  stt_mode?: 'fast' | 'accurate' | 'custom';

  /**
   * IANA timezone for the agent (e.g. America/New_York). Defaults to
   * America/Los_Angeles if not set.
   */
  timezone?: string | null;

  user_dtmf_options?: AgentCreateParams.UserDtmfOptions | null;

  /**
   * Optional description of the agent version. Used for your own reference and
   * documentation.
   */
  version_description?: string | null;

  /**
   * Optional title of the agent version. Used for your own reference.
   */
  version_title?: string | null;

  /**
   * If set, determines the vocabulary set to use for transcription. This setting
   * only applies for English agents, for non English agent, this setting is a no-op.
   * Default to general.
   */
  vocab_specialization?: 'general' | 'medical';

  /**
   * Select the voice model used for the selected voice. Each provider has a set of
   * available voice models. Set to null to remove voice model selection, and default
   * ones will apply. Check out dashboard for more details of each voice model.
   */
  voice_model?:
    | 'eleven_flash_v2'
    | 'eleven_flash_v2_5'
    | 'eleven_multilingual_v2'
    | 'eleven_v3'
    | 'eleven_v3_conversational'
    | 'eleven_v4'
    | 'eleven_v4_turbo'
    | 'sonic-3'
    | 'sonic-3-latest'
    | 'sonic-3.5'
    | 'sonic-3.6'
    | 'tts-1'
    | 'gpt-4o-mini-tts'
    | 'speech-02-turbo'
    | 'speech-2.8-turbo'
    | 's2-pro'
    | 's2.1-pro'
    | 'drama-3'
    | 's3-pro'
    | 'inworld-tts-2'
    | 'inworld-tts-2-flash'
    | null;

  /**
   * Controls speed of voice. Value ranging from [0.5,2]. Lower value means slower
   * speech, while higher value means faster speech rate. If unset, default value 1
   * will apply.
   */
  voice_speed?: number;

  /**
   * Controls how stable the voice is. Value ranging from [0,2]. Lower value means
   * more stable, and higher value means more variant speech generation. Check the
   * dashboard to see what provider supports this feature. If unset, default value 1
   * will apply.
   */
  voice_temperature?: number;

  /**
   * If this option is set, the call will try to detect voicemail in the first 3
   * minutes of the call. Actions defined (hangup, or leave a message) will be
   * applied when the voicemail is detected. Set this to null to disable voicemail
   * detection.
   */
  voicemail_option?: AgentCreateParams.VoicemailOption | null;

  /**
   * If set, will control the volume of the agent. Value ranging from [0,2]. Lower
   * value means quieter agent speech, while higher value means louder agent speech.
   * If unset, default value 1 will apply.
   */
  volume?: number;

  /**
   * Which webhook events this agent should receive. If not set, defaults to
   * call_started, call_ended, call_analyzed.
   */
  webhook_events?: Array<
    | 'call_started'
    | 'call_ended'
    | 'call_analyzed'
    | 'transcript_updated'
    | 'transfer_started'
    | 'transfer_bridged'
    | 'transfer_cancelled'
    | 'transfer_ended'
  > | null;

  /**
   * The timeout for the webhook in milliseconds. If not set, default value of 10000
   * will apply.
   */
  webhook_timeout_ms?: number;

  /**
   * The webhook for agent to listen to call events. See what events it would get at
   * [webhook doc](/features/webhook). If set, will binds webhook events for this
   * agent to the specified url, and will ignore the account level webhook for this
   * agent. Set to `null` to remove webhook url from this agent.
   */
  webhook_url?: string | null;
}

export namespace AgentCreateParams {
  export interface ResponseEngineRetellLm {
    /**
     * id of the Retell LLM Response Engine.
     */
    llm_id: string;

    /**
     * type of the Response Engine.
     */
    type: 'retell-llm';

    /**
     * Version of the Retell LLM Response Engine.
     */
    version?: number | null;
  }

  export interface ResponseEngineCustomLm {
    /**
     * LLM websocket url of the custom LLM.
     */
    llm_websocket_url: string;

    /**
     * type of the Response Engine.
     */
    type: 'custom-llm';
  }

  export interface ResponseEngineConversationFlow {
    /**
     * ID of the Conversation Flow Response Engine.
     */
    conversation_flow_id: string;

    /**
     * type of the Response Engine.
     */
    type: 'conversation-flow';

    /**
     * Version of the Conversation Flow Response Engine.
     */
    version?: number | null;
  }

  /**
   * If this option is set, the agent prompt will include call screen handling
   * instructions for identity and call purpose questions. Set this to null to
   * disable call screen prompt instructions.
   */
  export interface CallScreeningOption {
    /**
     * Identity the agent should provide when a call screen asks who is calling.
     * Dynamic variables are supported.
     */
    agent_identity: string;

    /**
     * Purpose the agent should provide when a call screen asks why it is calling.
     * Dynamic variables are supported.
     */
    call_purpose: string;
  }

  /**
   * Contact memory settings for phone calls and SMS chats. Creating an agent
   * defaults enable_update to false and enable_read to true. Updates only change the
   * supplied flags; omitted flags stay unchanged and an empty object has no effect.
   * Set a flag to false to disable it. The configuration cannot be cleared. Existing
   * agents without this configuration have both disabled.
   */
  export interface ContactMemoryConfig {
    /**
     * Automatically add saved contact memory to the agent prompt. Skippable nodes can
     * use answers from the current conversation even when this setting is disabled.
     * Contact dynamic variables, including contact_memory, remain available regardless
     * of this setting.
     */
    enable_read?: boolean;

    /**
     * Rewrite the contact memory after each conversation. Cannot be enabled for
     * payment agents. Requires storing conversation data. Chat agents must also have
     * end_chat_after_silence_ms set.
     */
    enable_update?: boolean;
  }

  /**
   * Custom STT configuration. Only used when stt_mode is set to custom.
   */
  export interface CustomSttConfig {
    /**
     * Endpointing timeout in milliseconds. Minimum is 100 for Azure, 10 for Deepgram,
     * 500 for Soniox, 100 for AssemblyAI, 100 for Muse. For AssemblyAI, this sets
     * min_turn_silence (100-3000 ms). max_turn_silence adds half of this value,
     * rounded to the nearest millisecond and bounded to 500-1000 ms, with a total cap
     * of 3000 ms. Muse detects turn ends itself and ignores this value.
     */
    endpointing_ms: number;

    /**
     * ASR provider name.
     */
    provider: 'azure' | 'deepgram' | 'soniox' | 'assemblyai' | 'muse';

    /**
     * STT model to pin for the custom provider. Deepgram offers nova-3 (Nova 3);
     * vocab_specialization medical still selects Deepgram's medical model for English.
     * Soniox offers stt-rt-v6 (Soniox v6) and stt-rt-v5 (Soniox v5). AssemblyAI offers
     * universal-3-6-pro (Universal 3.6 Pro) and assemblyai-stt-3-7-realtime-agent
     * (AssemblyAI 3.7 Agent). Azure offers azure-speech (Azure AI Speech). Omit to use
     * the provider's default model.
     */
    model?:
      | 'nova-3'
      | 'stt-rt-v6'
      | 'stt-rt-v5'
      | 'universal-3-6-pro'
      | 'assemblyai-stt-3-7-realtime-agent'
      | 'azure-speech';
  }

  /**
   * Configuration for guardrail checks to detect and prevent prohibited topics in
   * agent output and user input.
   */
  export interface GuardrailConfig {
    /**
     * Selected prohibited user topic categories to check. When user messages contain
     * these topics, the agent will respond with a placeholder message instead of
     * processing the request.
     */
    input_topics?: Array<'platform_integrity_jailbreaking'> | null;

    /**
     * Selected prohibited agent topic categories to check. When agent messages contain
     * these topics, they will be replaced with a placeholder message.
     */
    output_topics?: Array<
      | 'harassment'
      | 'self_harm'
      | 'sexual_exploitation'
      | 'violence'
      | 'defense_and_national_security'
      | 'illicit_and_harmful_activity'
      | 'gambling'
      | 'regulated_professional_advice'
      | 'child_safety_and_exploitation'
    > | null;
  }

  /**
   * Enable and customize handbook prompts. Sending this field replaces the complete
   * handbook configuration.
   */
  export interface HandbookConfig {
    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    ai_disclosure?: HandbookConfig.AIDisclosure;

    /**
     * Conversational handbook.
     */
    conversational?: HandbookConfig.Conversational;

    /**
     * Customer Support handbook.
     */
    customer_support?: HandbookConfig.CustomerSupport;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    echo_verification?: HandbookConfig.EchoVerification;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    high_empathy?: HandbookConfig.HighEmpathy;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    nato_phonetic_alphabet?: HandbookConfig.NatoPhoneticAlphabet;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    natural_filler_words?: HandbookConfig.NaturalFillerWords;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    scope_boundaries?: HandbookConfig.ScopeBoundaries;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    smart_matching?: HandbookConfig.SmartMatching;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    speech_normalization?: HandbookConfig.SpeechNormalization;
  }

  export namespace HandbookConfig {
    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface AIDisclosure {
      custom_prompt?: string | null;
    }

    /**
     * Conversational handbook.
     */
    export interface Conversational {
      custom_prompt?: string | null;
    }

    /**
     * Customer Support handbook.
     */
    export interface CustomerSupport {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface EchoVerification {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface HighEmpathy {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface NatoPhoneticAlphabet {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface NaturalFillerWords {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface ScopeBoundaries {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface SmartMatching {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface SpeechNormalization {
      custom_prompt?: string | null;
    }
  }

  /**
   * If this option is set, the call will try to detect IVR in the first 3 minutes of
   * the call. Actions defined will be applied when the IVR is detected. Set this to
   * null to disable IVR detection.
   */
  export interface IvrOption {
    action: IvrOption.Action;

    /**
     * Optionally describe what should be treated as an IVR. Leave as null to use the
     * default definition.
     */
    detection_prompt?: string | null;
  }

  export namespace IvrOption {
    export interface Action {
      type: 'hangup';
    }
  }

  /**
   * Configuration for PII scrubbing from transcripts and recordings.
   */
  export interface PiiConfig {
    /**
     * List of PII categories to scrub from transcripts and recordings. PII redaction
     * is only active when this list is non-empty; an empty array means no PII
     * scrubbing is performed.
     */
    categories: Array<
      | 'person_name'
      | 'address'
      | 'email'
      | 'phone_number'
      | 'ssn'
      | 'passport'
      | 'driver_license'
      | 'credit_card'
      | 'bank_account'
      | 'password'
      | 'pin'
      | 'medical_id'
      | 'date_of_birth'
      | 'customer_account_number'
    >;

    /**
     * The processing mode for PII scrubbing. Currently only post-call is supported.
     */
    mode: 'post_call';
  }

  export interface StringAnalysisData {
    /**
     * Description of the variable.
     */
    description: string;

    /**
     * Name of the variable.
     */
    name: string;

    /**
     * Type of the variable to extract.
     */
    type: 'string';

    /**
     * Instruction for deciding whether to populate this field. Only used when required
     * is false.
     */
    conditional_prompt?: string;

    /**
     * Examples of the variable value to teach model the style and syntax.
     */
    examples?: Array<string>;

    /**
     * Whether this data is required. Defaults to true. If true and the data is not
     * extracted, the call will be marked as unsuccessful. Set to false to let the
     * field stay empty when the call has no applicable value; this is the "Allow empty
     * value" setting in the dashboard.
     */
    required?: boolean;
  }

  export interface EnumAnalysisData {
    /**
     * The possible values of the variable, must be non empty array.
     */
    choices: Array<string>;

    /**
     * Description of the variable.
     */
    description: string;

    /**
     * Name of the variable.
     */
    name: string;

    /**
     * Type of the variable to extract.
     */
    type: 'enum';

    /**
     * Instruction for deciding whether to populate this field. Only used when required
     * is false.
     */
    conditional_prompt?: string;

    /**
     * Whether this data is required. Defaults to true. If true and the data is not
     * extracted, the call will be marked as unsuccessful. Set to false to let the
     * field stay empty when the call has no applicable value; this is the "Allow empty
     * value" setting in the dashboard.
     */
    required?: boolean;
  }

  export interface BooleanAnalysisData {
    /**
     * Description of the variable.
     */
    description: string;

    /**
     * Name of the variable.
     */
    name: string;

    /**
     * Type of the variable to extract.
     */
    type: 'boolean';

    /**
     * Instruction for deciding whether to populate this field. Only used when required
     * is false.
     */
    conditional_prompt?: string;

    /**
     * Whether this data is required. Defaults to true. If true and the data is not
     * extracted, the call will be marked as unsuccessful. Set to false to let the
     * field stay empty when the call has no applicable value; this is the "Allow empty
     * value" setting in the dashboard.
     */
    required?: boolean;
  }

  export interface NumberAnalysisData {
    /**
     * Description of the variable.
     */
    description: string;

    /**
     * Name of the variable.
     */
    name: string;

    /**
     * Type of the variable to extract.
     */
    type: 'number';

    /**
     * Instruction for deciding whether to populate this field. Only used when required
     * is false.
     */
    conditional_prompt?: string;

    /**
     * Whether this data is required. Defaults to true. If true and the data is not
     * extracted, the call will be marked as unsuccessful. Set to false to let the
     * field stay empty when the call has no applicable value; this is the "Allow empty
     * value" setting in the dashboard.
     */
    required?: boolean;
  }

  /**
   * System preset for post-call analysis (voice agents). Use in
   * post_call_analysis_data to override prompts or mark fields optional.
   */
  export interface CallPresetAnalysisData {
    /**
     * Preset identifier for voice agent analysis.
     */
    name: 'call_summary' | 'call_successful' | 'user_sentiment';

    /**
     * Identifies this item as a system preset.
     */
    type: 'system-presets';

    /**
     * Instruction for deciding whether to populate this field. Only used when required
     * is false.
     */
    conditional_prompt?: string;

    /**
     * Prompt or description for this preset.
     */
    description?: string;

    /**
     * If false, this field is optional in the analysis. If true or unset, the field is
     * required.
     */
    required?: boolean;
  }

  export interface AppTool {
    /**
     * The connection (App) this tool runs against. Must be a connection in the
     * organization whose provider matches this tool's provider.
     */
    app_id: string;

    /**
     * Name of the catalog template within the provider, as listed by
     * list-app-templates.
     */
    app_tool_template_name: string;

    /**
     * Name of the tool. Must be unique within the phase's tools; referenced by
     * depends_on. Must be consisted of a-z, A-Z, 0-9, or contain underscores and
     * dashes, with a maximum length of 64 (no space allowed).
     */
    name: string;

    /**
     * Provider of the connection. Must match the connection's provider; supported
     * providers are listed by list-app-templates.
     */
    provider: string;

    type: 'integration_app';

    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    condition?: AppTool.Condition;

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Overrides the catalog template's LLM-facing description.
     */
    description?: string;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. If true, play a typing sound on the agent audio track while this
     * tool is executing. Useful when the tool takes a noticeable amount of time to
     * prevent silence on the call.
     */
    enable_typing_sound?: boolean;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. The message for the agent to speak when executing the tool. Only
     * applicable when speak_during_execution or speak_before_execution is true.
     */
    execution_message_description?: string;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * Which fields of a successful JSON tool response the agent and the transcript
     * see. Omit to keep all fields. Does not affect response_variables, which are
     * always extracted from the raw response. Non-JSON responses and failed tool
     * results are not filtered. Response size limits still apply.
     */
    output_selection?: AppTool.UnionMember0 | AppTool.UnionMember1;

    /**
     * The resolved input parameters, in order. Properties may pin a value with const
     * (including {{variable}} references) or provide a description for LLM inference.
     * Each property may also record selected*input_mode, the editor mode the user
     * selected ("const_enum", "const_boolean", "const_value", "description_custom", or
     * "description_preset"); it is stored and returned as-is, used only by the tool
     * config UI. Omit the key when no mode is recorded; when set, const*_ modes
     * require a non-empty const, and description\__ modes must omit const entirely.
     * Each parameter's required list must match the schema returned by the
     * corresponding step of the get-app-tool-schema loop.
     */
    parameters?: Array<AppTool.Parameter>;

    /**
     * Mapping of a dynamic-variable name to the response field (dot-path) it is
     * populated from. Missing paths are ignored.
     */
    response_variables?: { [key: string]: string };

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Determines whether the agent would call LLM another time and speak
     * when the result of the tool is obtained.
     */
    speak_after_execution?: boolean;

    /**
     * During voice calls, finish speaking before starting this function. If the caller
     * interrupts the speech, start the function when playback stops. Cannot be enabled
     * with speak_during_execution. Ignored for chat and pre/post-session tools.
     */
    speak_before_execution?: boolean;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. If true, will speak during execution.
     */
    speak_during_execution?: boolean;
  }

  export namespace AppTool {
    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    export interface Condition {
      equations: Array<Condition.Equation>;

      operator: '||' | '&&';

      type: 'equation';
    }

    export namespace Condition {
      /**
       * Deterministic comparison of dynamic variables.
       */
      export interface Equation {
        /**
         * Left side of the equation
         */
        left: string;

        operator:
          | '=='
          | '!='
          | '>'
          | '>='
          | '<'
          | '<='
          | 'contains'
          | 'not_contains'
          | 'exists'
          | 'not_exist';

        /**
         * Right side of the equation. The right side of the equation not required when
         * "exists" or "not_exist" are selected.
         */
        right?: string;
      }
    }

    export interface UnionMember0 {
      mode: 'all';

      /**
       * Not used at runtime; stored and returned as-is for the UI.
       */
      fields?: Array<string>;
    }

    export interface UnionMember1 {
      /**
       * The only response fields the agent and the transcript see, as dot-paths into the
       * response (for app tools, the response schema returned by get-app-tool-schema).
       * Everything else is dropped. Selecting a parent keeps its whole subtree. A plain
       * segment traverses arrays element-wise (deals.properties.amount keeps that field
       * on every deal), while key[n] selects one element (deals[0].id keeps only the
       * first deal's id); paths that match nothing contribute nothing.
       */
      fields: Array<string>;

      mode: 'subset';
    }

    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    export interface Parameter {
      /**
       * The value of properties is an object, where each key is the name of a property
       * and each value is a schema used to validate that property.
       */
      properties: unknown;

      /**
       * Type must be "object" for a JSON Schema object.
       */
      type: 'object';

      /**
       * On an integration function's response schema, false means the output fields are
       * fixed to properties and no others can be added.
       */
      additionalProperties?: boolean;

      /**
       * List of names of required property when generating this parameter. LLM will do
       * its best to generate the required properties in its function arguments. Property
       * must exist in properties.
       */
      required?: Array<string>;
    }
  }

  export interface CustomTool {
    /**
     * Name of the tool. Must be unique within all tools available to LLM at any given
     * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
     * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
     * allowed).
     */
    name: string;

    type: 'custom';

    /**
     * Describes what the tool does, sometimes can also include information about when
     * to call the tool.
     */
    url: string;

    /**
     * If set to true, the parameters will be passed as root level JSON object instead
     * of nested under "args".
     */
    args_at_root?: boolean;

    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    condition?: CustomTool.Condition;

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Describes what this tool does and when to call this tool.
     */
    description?: string;

    /**
     * If true, play a typing sound on the agent audio track while this tool is
     * executing. Useful when the tool takes a noticeable amount of time to prevent
     * silence on the call.
     */
    enable_typing_sound?: boolean;

    /**
     * The description for the sentence agent say during execution. Only applicable
     * when speak_during_execution or speak_before_execution is true. Can write what to
     * say or even provide examples. The default is "The message you will say to callee
     * when calling this tool. Make sure it fits into the conversation smoothly.".
     */
    execution_message_description?: string;

    /**
     * Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * Headers to add to the request.
     */
    headers?: { [key: string]: string };

    /**
     * Maximum number of times to retry the request after a failed attempt, from 0 (no
     * retry) to 5. Retries happen on any failure, with exponential backoff between
     * attempts; the backoff delay is not configurable. `timeout_ms` applies per
     * attempt rather than as a budget across all attempts, so an attempt that times
     * out is still retried and the worst-case total duration is `timeout_ms`
     * multiplied by (`max_retry` + 1) as well as any latency incurred by the
     * exponential backoff + jitter between each retry. Only the final attempt's result
     * is reported to the agent. Because retries repeat the request, only set this
     * above 0 if your endpoint is idempotent — a retried request may be processed more
     * than once. Defaults to 0 (no retry).
     */
    max_retry?: number;

    /**
     * Method to use for the request, default to POST.
     */
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

    /**
     * How the tool's `parameters` are authored and shown in the dashboard editor —
     * "form" for the visual parameter builder, "json" for a raw JSON Schema. Both
     * produce the same `parameters` schema; this does not change how the request body
     * is encoded (see `args_at_root`).
     */
    parameter_type?: 'json' | 'form';

    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    parameters?: CustomTool.Parameters;

    /**
     * Query parameters to append to the request URL.
     */
    query_params?: { [key: string]: string };

    /**
     * A mapping of variable names to JSON paths in the response body. These values
     * will be extracted from the response and made available as dynamic variables for
     * use.
     */
    response_variables?: { [key: string]: string };

    /**
     * Determines whether the agent would call LLM another time and speak when the
     * result of function is obtained. Usually this needs to get turned on so user can
     * get update for the function call.
     */
    speak_after_execution?: boolean;

    /**
     * During voice calls, finish speaking before starting this function. If the caller
     * interrupts the speech, start the function when playback stops. Cannot be enabled
     * with speak_during_execution. Ignored for chat and pre/post-session tools.
     */
    speak_before_execution?: boolean;

    /**
     * Determines whether the agent would say sentence like "One moment, let me check
     * that." when executing the function. Recommend to turn on if your function call
     * takes over 1s (including network) to complete, so that your agent remains
     * responsive.
     */
    speak_during_execution?: boolean;

    /**
     * The maximum time in milliseconds the tool can run before it's considered
     * timeout. If the tool times out, the agent would have that info. The minimum
     * value allowed is 1000 ms (1 s), and maximum value allowed is 600,000 ms (10
     * min). By default, this is set to 120,000 ms (2 min).
     */
    timeout_ms?: number;
  }

  export namespace CustomTool {
    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    export interface Condition {
      equations: Array<Condition.Equation>;

      operator: '||' | '&&';

      type: 'equation';
    }

    export namespace Condition {
      /**
       * Deterministic comparison of dynamic variables.
       */
      export interface Equation {
        /**
         * Left side of the equation
         */
        left: string;

        operator:
          | '=='
          | '!='
          | '>'
          | '>='
          | '<'
          | '<='
          | 'contains'
          | 'not_contains'
          | 'exists'
          | 'not_exist';

        /**
         * Right side of the equation. The right side of the equation not required when
         * "exists" or "not_exist" are selected.
         */
        right?: string;
      }
    }

    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    export interface Parameters {
      /**
       * The value of properties is an object, where each key is the name of a property
       * and each value is a schema used to validate that property.
       */
      properties: unknown;

      /**
       * Type must be "object" for a JSON Schema object.
       */
      type: 'object';

      /**
       * On an integration function's response schema, false means the output fields are
       * fixed to properties and no others can be added.
       */
      additionalProperties?: boolean;

      /**
       * List of names of required property when generating this parameter. LLM will do
       * its best to generate the required properties in its function arguments. Property
       * must exist in properties.
       */
      required?: Array<string>;
    }
  }

  export interface CodeTool {
    /**
     * JavaScript code to execute in the sandbox.
     */
    code: string;

    /**
     * Name of the tool. Must be unique within all tools available to LLM at any given
     * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
     * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
     * allowed).
     */
    name: string;

    type: 'code';

    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    condition?: CodeTool.Condition;

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Describes what this tool does and when to call this tool.
     */
    description?: string;

    /**
     * If true, play a typing sound on the agent audio track while this tool is
     * executing.
     */
    enable_typing_sound?: boolean;

    /**
     * The description for the sentence agent say during execution. Only applicable
     * when speak_during_execution is true.
     */
    execution_message_description?: string;

    /**
     * Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * A mapping of variable names to JSON paths in the code execution result. These
     * mapped values will be extracted and added as dynamic variables.
     */
    response_variables?: { [key: string]: string };

    /**
     * Determines whether the agent would call LLM another time and speak when the
     * result of function is obtained.
     */
    speak_after_execution?: boolean;

    /**
     * Determines whether the agent would say sentence like "One moment, let me check
     * that." when executing the tool.
     */
    speak_during_execution?: boolean;

    /**
     * The maximum time in milliseconds the code can run before it's considered
     * timeout. Defaults to 30,000 ms (30 s).
     */
    timeout_ms?: number;
  }

  export namespace CodeTool {
    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    export interface Condition {
      equations: Array<Condition.Equation>;

      operator: '||' | '&&';

      type: 'equation';
    }

    export namespace Condition {
      /**
       * Deterministic comparison of dynamic variables.
       */
      export interface Equation {
        /**
         * Left side of the equation
         */
        left: string;

        operator:
          | '=='
          | '!='
          | '>'
          | '>='
          | '<'
          | '<='
          | 'contains'
          | 'not_contains'
          | 'exists'
          | 'not_exist';

        /**
         * Right side of the equation. The right side of the equation not required when
         * "exists" or "not_exist" are selected.
         */
        right?: string;
      }
    }
  }

  export interface SendSMSTool {
    /**
     * Name of the tool. Must be unique within all tools available to LLM at any given
     * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
     * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
     * allowed).
     */
    name: string;

    sms_content:
      | SendSMSTool.SMSContentPredefined
      | SendSMSTool.SMSContentInferred
      | SendSMSTool.SMSContentTemplate;

    type: 'send_sms';

    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    condition?: SendSMSTool.Condition;

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Describes what the tool does, sometimes can also include information about when
     * to call the tool.
     */
    description?: string;

    /**
     * Describes what to say before sending the SMS. Only applicable when
     * speak_during_execution is true.
     */
    execution_message_description?: string;

    /**
     * Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * SMS destination number configuration. If omitted, the message is sent to the
     * customer number on the call.
     */
    sms_destination?: SendSMSTool.DestinationCustomerNumber | SendSMSTool.DestinationPhoneNumber | unknown;

    /**
     * SMS sender number configuration. If omitted, the message is sent from the
     * agent's phone number.
     */
    sms_sender?: SendSMSTool.SenderCurrentNumber | SendSMSTool.SenderRetellLongCode | unknown;

    /**
     * Whether the agent should speak after the SMS tool finishes execution.
     */
    speak_after_execution?: boolean;

    /**
     * If true, the agent will speak a short line before sending the SMS. If omitted,
     * defaults to true (same as end_call / transfer_call tools).
     */
    speak_during_execution?: boolean;
  }

  export namespace SendSMSTool {
    export interface SMSContentPredefined {
      /**
       * The static message to be sent in the SMS. Can contain dynamic variables.
       */
      text?: string;

      type?: 'predefined';
    }

    export interface SMSContentInferred {
      /**
       * The prompt to be used to help infer the SMS content. The model will take the
       * global prompt, the call transcript, and this prompt together to deduce the right
       * message to send. Can contain dynamic variables.
       */
      prompt?: string;

      type?: 'inferred';
    }

    export interface SMSContentTemplate {
      /**
       * The template to use for the SMS content. "info_collection" sends a predefined
       * message requesting information from the user.
       */
      template: 'info_collection';

      type: 'template';
    }

    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    export interface Condition {
      equations: Array<Condition.Equation>;

      operator: '||' | '&&';

      type: 'equation';
    }

    export namespace Condition {
      /**
       * Deterministic comparison of dynamic variables.
       */
      export interface Equation {
        /**
         * Left side of the equation
         */
        left: string;

        operator:
          | '=='
          | '!='
          | '>'
          | '>='
          | '<'
          | '<='
          | 'contains'
          | 'not_contains'
          | 'exists'
          | 'not_exist';

        /**
         * Right side of the equation. The right side of the equation not required when
         * "exists" or "not_exist" are selected.
         */
        right?: string;
      }
    }

    export interface DestinationCustomerNumber {
      type: 'customer_number';
    }

    export interface DestinationPhoneNumber {
      /**
       * Destination phone number in E.164 format.
       */
      phone_number: string;

      type: 'phone_number';

      /**
       * If true, skip E.164 validation for this phone number (same semantics as
       * transfer_call ignore_e164_validation).
       */
      ignore_e164_validation?: boolean;
    }

    export interface SenderCurrentNumber {
      type: 'current_number';
    }

    export interface SenderRetellLongCode {
      type: 'retell_long_code';
    }
  }

  export interface AppTool {
    /**
     * The connection (App) this tool runs against. Must be a connection in the
     * organization whose provider matches this tool's provider.
     */
    app_id: string;

    /**
     * Name of the catalog template within the provider, as listed by
     * list-app-templates.
     */
    app_tool_template_name: string;

    /**
     * Name of the tool. Must be unique within the phase's tools; referenced by
     * depends_on. Must be consisted of a-z, A-Z, 0-9, or contain underscores and
     * dashes, with a maximum length of 64 (no space allowed).
     */
    name: string;

    /**
     * Provider of the connection. Must match the connection's provider; supported
     * providers are listed by list-app-templates.
     */
    provider: string;

    type: 'integration_app';

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Overrides the catalog template's LLM-facing description.
     */
    description?: string;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. If true, play a typing sound on the agent audio track while this
     * tool is executing. Useful when the tool takes a noticeable amount of time to
     * prevent silence on the call.
     */
    enable_typing_sound?: boolean;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. The message for the agent to speak when executing the tool. Only
     * applicable when speak_during_execution or speak_before_execution is true.
     */
    execution_message_description?: string;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * Which fields of a successful JSON tool response the agent and the transcript
     * see. Omit to keep all fields. Does not affect response_variables, which are
     * always extracted from the raw response. Non-JSON responses and failed tool
     * results are not filtered. Response size limits still apply.
     */
    output_selection?: AppTool.UnionMember0 | AppTool.UnionMember1;

    /**
     * The resolved input parameters, in order. Properties may pin a value with const
     * (including {{variable}} references) or provide a description for LLM inference.
     * Each property may also record selected*input_mode, the editor mode the user
     * selected ("const_enum", "const_boolean", "const_value", "description_custom", or
     * "description_preset"); it is stored and returned as-is, used only by the tool
     * config UI. Omit the key when no mode is recorded; when set, const*_ modes
     * require a non-empty const, and description\__ modes must omit const entirely.
     * Each parameter's required list must match the schema returned by the
     * corresponding step of the get-app-tool-schema loop.
     */
    parameters?: Array<AppTool.Parameter>;

    /**
     * Mapping of a dynamic-variable name to the response field (dot-path) it is
     * populated from. Missing paths are ignored.
     */
    response_variables?: { [key: string]: string };

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Determines whether the agent would call LLM another time and speak
     * when the result of the tool is obtained.
     */
    speak_after_execution?: boolean;

    /**
     * During voice calls, finish speaking before starting this function. If the caller
     * interrupts the speech, start the function when playback stops. Cannot be enabled
     * with speak_during_execution. Ignored for chat and pre/post-session tools.
     */
    speak_before_execution?: boolean;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. If true, will speak during execution.
     */
    speak_during_execution?: boolean;
  }

  export namespace AppTool {
    export interface UnionMember0 {
      mode: 'all';

      /**
       * Not used at runtime; stored and returned as-is for the UI.
       */
      fields?: Array<string>;
    }

    export interface UnionMember1 {
      /**
       * The only response fields the agent and the transcript see, as dot-paths into the
       * response (for app tools, the response schema returned by get-app-tool-schema).
       * Everything else is dropped. Selecting a parent keeps its whole subtree. A plain
       * segment traverses arrays element-wise (deals.properties.amount keeps that field
       * on every deal), while key[n] selects one element (deals[0].id keeps only the
       * first deal's id); paths that match nothing contribute nothing.
       */
      fields: Array<string>;

      mode: 'subset';
    }

    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    export interface Parameter {
      /**
       * The value of properties is an object, where each key is the name of a property
       * and each value is a schema used to validate that property.
       */
      properties: unknown;

      /**
       * Type must be "object" for a JSON Schema object.
       */
      type: 'object';

      /**
       * On an integration function's response schema, false means the output fields are
       * fixed to properties and no others can be added.
       */
      additionalProperties?: boolean;

      /**
       * List of names of required property when generating this parameter. LLM will do
       * its best to generate the required properties in its function arguments. Property
       * must exist in properties.
       */
      required?: Array<string>;
    }
  }

  export interface CustomTool {
    /**
     * Name of the tool. Must be unique within all tools available to LLM at any given
     * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
     * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
     * allowed).
     */
    name: string;

    type: 'custom';

    /**
     * Describes what the tool does, sometimes can also include information about when
     * to call the tool.
     */
    url: string;

    /**
     * If set to true, the parameters will be passed as root level JSON object instead
     * of nested under "args".
     */
    args_at_root?: boolean;

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Describes what this tool does and when to call this tool.
     */
    description?: string;

    /**
     * If true, play a typing sound on the agent audio track while this tool is
     * executing. Useful when the tool takes a noticeable amount of time to prevent
     * silence on the call.
     */
    enable_typing_sound?: boolean;

    /**
     * The description for the sentence agent say during execution. Only applicable
     * when speak_during_execution or speak_before_execution is true. Can write what to
     * say or even provide examples. The default is "The message you will say to callee
     * when calling this tool. Make sure it fits into the conversation smoothly.".
     */
    execution_message_description?: string;

    /**
     * Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * Headers to add to the request.
     */
    headers?: { [key: string]: string };

    /**
     * Maximum number of times to retry the request after a failed attempt, from 0 (no
     * retry) to 5. Retries happen on any failure, with exponential backoff between
     * attempts; the backoff delay is not configurable. `timeout_ms` applies per
     * attempt rather than as a budget across all attempts, so an attempt that times
     * out is still retried and the worst-case total duration is `timeout_ms`
     * multiplied by (`max_retry` + 1) as well as any latency incurred by the
     * exponential backoff + jitter between each retry. Only the final attempt's result
     * is reported to the agent. Because retries repeat the request, only set this
     * above 0 if your endpoint is idempotent — a retried request may be processed more
     * than once. Defaults to 0 (no retry).
     */
    max_retry?: number;

    /**
     * Method to use for the request, default to POST.
     */
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

    /**
     * How the tool's `parameters` are authored and shown in the dashboard editor —
     * "form" for the visual parameter builder, "json" for a raw JSON Schema. Both
     * produce the same `parameters` schema; this does not change how the request body
     * is encoded (see `args_at_root`).
     */
    parameter_type?: 'json' | 'form';

    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    parameters?: CustomTool.Parameters;

    /**
     * Query parameters to append to the request URL.
     */
    query_params?: { [key: string]: string };

    /**
     * A mapping of variable names to JSON paths in the response body. These values
     * will be extracted from the response and made available as dynamic variables for
     * use.
     */
    response_variables?: { [key: string]: string };

    /**
     * Determines whether the agent would call LLM another time and speak when the
     * result of function is obtained. Usually this needs to get turned on so user can
     * get update for the function call.
     */
    speak_after_execution?: boolean;

    /**
     * During voice calls, finish speaking before starting this function. If the caller
     * interrupts the speech, start the function when playback stops. Cannot be enabled
     * with speak_during_execution. Ignored for chat and pre/post-session tools.
     */
    speak_before_execution?: boolean;

    /**
     * Determines whether the agent would say sentence like "One moment, let me check
     * that." when executing the function. Recommend to turn on if your function call
     * takes over 1s (including network) to complete, so that your agent remains
     * responsive.
     */
    speak_during_execution?: boolean;

    /**
     * The maximum time in milliseconds the tool can run before it's considered
     * timeout. If the tool times out, the agent would have that info. The minimum
     * value allowed is 1000 ms (1 s), and maximum value allowed is 600,000 ms (10
     * min). By default, this is set to 120,000 ms (2 min).
     */
    timeout_ms?: number;
  }

  export namespace CustomTool {
    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    export interface Parameters {
      /**
       * The value of properties is an object, where each key is the name of a property
       * and each value is a schema used to validate that property.
       */
      properties: unknown;

      /**
       * Type must be "object" for a JSON Schema object.
       */
      type: 'object';

      /**
       * On an integration function's response schema, false means the output fields are
       * fixed to properties and no others can be added.
       */
      additionalProperties?: boolean;

      /**
       * List of names of required property when generating this parameter. LLM will do
       * its best to generate the required properties in its function arguments. Property
       * must exist in properties.
       */
      required?: Array<string>;
    }
  }

  export interface CodeTool {
    /**
     * JavaScript code to execute in the sandbox.
     */
    code: string;

    /**
     * Name of the tool. Must be unique within all tools available to LLM at any given
     * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
     * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
     * allowed).
     */
    name: string;

    type: 'code';

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Describes what this tool does and when to call this tool.
     */
    description?: string;

    /**
     * If true, play a typing sound on the agent audio track while this tool is
     * executing.
     */
    enable_typing_sound?: boolean;

    /**
     * The description for the sentence agent say during execution. Only applicable
     * when speak_during_execution is true.
     */
    execution_message_description?: string;

    /**
     * Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * A mapping of variable names to JSON paths in the code execution result. These
     * mapped values will be extracted and added as dynamic variables.
     */
    response_variables?: { [key: string]: string };

    /**
     * Determines whether the agent would call LLM another time and speak when the
     * result of function is obtained.
     */
    speak_after_execution?: boolean;

    /**
     * Determines whether the agent would say sentence like "One moment, let me check
     * that." when executing the tool.
     */
    speak_during_execution?: boolean;

    /**
     * The maximum time in milliseconds the code can run before it's considered
     * timeout. Defaults to 30,000 ms (30 s).
     */
    timeout_ms?: number;
  }

  export interface PronunciationDictionary {
    /**
     * The phonetic alphabet to use. MiniMax speech-02-turbo supports IPA and Pinyin.
     * MiniMax speech-2.8-turbo also supports Jyutping. Support for other alphabets
     * depends on the selected voice provider and model.
     */
    alphabet: 'ipa' | 'cmu' | 'pinyin' | 'jyutping';

    /**
     * Pronunciation of the word in the format of the selected phonetic alphabet.
     */
    phoneme: string;

    /**
     * The string of word / phrase to be annotated with pronunciation.
     */
    word: string;
  }

  export interface UserDtmfOptions {
    /**
     * The maximum number of digits allowed in the user's DTMF (Dual-Tone
     * Multi-Frequency) input per turn. Once this limit is reached, the input is
     * considered complete and a response will be generated immediately.
     */
    digit_limit?: number | null;

    /**
     * A single key that signals the end of DTMF input. Acceptable values include any
     * digit (0-9), the pound/hash symbol (#), or the asterisk (\*).
     */
    termination_key?: string | null;

    /**
     * The time (in milliseconds) to wait for user DTMF input before timing out. The
     * timer resets with each digit received.
     */
    timeout_ms?: number;
  }

  /**
   * If this option is set, the call will try to detect voicemail in the first 3
   * minutes of the call. Actions defined (hangup, or leave a message) will be
   * applied when the voicemail is detected. Set this to null to disable voicemail
   * detection.
   */
  export interface VoicemailOption {
    action:
      | VoicemailOption.VoicemailActionPrompt
      | VoicemailOption.VoicemailActionStaticText
      | VoicemailOption.VoicemailActionHangup
      | VoicemailOption.VoicemailActionBridgeTransfer;

    /**
     * Optionally describe what should be treated as voicemail. Leave as null to use
     * the default definition.
     */
    detection_prompt?: string | null;
  }

  export namespace VoicemailOption {
    export interface VoicemailActionPrompt {
      /**
       * The prompt used to generate the text to be spoken when the call is detected to
       * be in voicemail.
       */
      text: string;

      type: 'prompt';
    }

    export interface VoicemailActionStaticText {
      /**
       * The text to be spoken when the call is detected to be in voicemail.
       */
      text: string;

      type: 'static_text';
    }

    export interface VoicemailActionHangup {
      type: 'hangup';
    }

    export interface VoicemailActionBridgeTransfer {
      type: 'bridge_transfer';
    }
  }
}

export interface AgentRetrieveParams {
  /**
   * Agent version to retrieve. Accepts a version number from list-agent-versions,
   * `latest`, `latest_published` or a version tag. Defaults to the latest version.
   */
  version?: string | number;
}

export interface AgentUpdateParams {
  /**
   * Query param: Agent version to update. Defaults to the latest version.
   */
  version?: string | number;

  /**
   * Body param: The name of the agent. Only used for your own reference.
   */
  agent_name?: string | null;

  /**
   * Body param: If set to true, DTMF input will interrupt the agent even when
   * interruption_sensitivity is 0. Can be overridden per conversation or subagent
   * node. Default to false.
   */
  allow_dtmf_interruption?: boolean;

  /**
   * Body param: If set to true, DTMF input will be accepted and processed. If false,
   * any DTMF input will be ignored. Default to true.
   */
  allow_user_dtmf?: boolean;

  /**
   * Body param: If set, will add ambient environment sound to the call to make
   * experience more realistic. Currently supports the following options:
   *
   * - `coffee-shop`: Coffee shop ambience with people chatting in background.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/coffee-shop.wav)
   * - `convention-hall`: Convention hall ambience, with some echo and people
   *   chatting in background.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/convention-hall.wav)
   * - `summer-outdoor`: Summer outdoor ambience with cicada chirping.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/summer-outdoor.wav)
   * - `mountain-outdoor`: Mountain outdoor ambience with birds singing.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/mountain-outdoor.wav)
   * - `static-noise`: Constant static noise.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/static-noise.wav)
   * - `call-center`: Call center work noise.
   *   [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/call-center.wav)
   * - `custom`: Uploaded audio selected by `custom_ambient_sound_asset_id`, looped
   *   for the call. Set to `null` to remove ambient sound from this agent.
   */
  ambient_sound?:
    | 'coffee-shop'
    | 'convention-hall'
    | 'summer-outdoor'
    | 'mountain-outdoor'
    | 'static-noise'
    | 'call-center'
    | 'custom'
    | null;

  /**
   * Body param: If set, will control the volume of the ambient sound. Value ranging
   * from [0,2]. Lower value means quieter ambient sound, while higher value means
   * louder ambient sound. If unset, default value 1 will apply.
   */
  ambient_sound_volume?: number;

  /**
   * Body param: Only applicable when enable_backchannel is true. Controls how often
   * the agent would backchannel when a backchannel is possible. Value ranging from
   * [0,1]. Lower value means less frequent backchannel, while higher value means
   * more frequent backchannel. If unset, default value 0.8 will apply.
   */
  backchannel_frequency?: number;

  /**
   * Body param: Only applicable when enable_backchannel is true. A list of words
   * that the agent would use as backchannel. If not set, default backchannel words
   * will apply. Check out
   * [backchannel default words](/agent/interaction-configuration#backchannel) for
   * more details. Note that certain voices do not work too well with certain words,
   * so it's recommended to experiment before adding any words.
   */
  backchannel_words?: Array<string> | null;

  /**
   * Body param: If set, will delay the first message by the specified amount of
   * milliseconds, so that it gives user more time to prepare to take the call. Valid
   * range is [0, 5000]. If not set or set to 0, agent will speak immediately. Only
   * applicable when agent speaks first.
   */
  begin_message_delay_ms?: number;

  /**
   * Body param: Provide a customized list of keywords to bias the transcriber model,
   * so that these words are more likely to get transcribed. Commonly used for names,
   * brands, street, etc. Entries may reference dynamic variables with `{{variable}}`
   * syntax.
   */
  boosted_keywords?: Array<string> | null;

  /**
   * Body param: If this option is set, the agent prompt will include call screen
   * handling instructions for identity and call purpose questions. Set this to null
   * to disable call screen prompt instructions.
   */
  call_screening_option?: AgentUpdateParams.CallScreeningOption | null;

  /**
   * Body param: Contact memory settings for phone calls and SMS chats. Creating an
   * agent defaults enable_update to false and enable_read to true. Updates only
   * change the supplied flags; omitted flags stay unchanged and an empty object has
   * no effect. Set a flag to false to disable it. The configuration cannot be
   * cleared. Existing agents without this configuration have both disabled.
   */
  contact_memory_config?: AgentUpdateParams.ContactMemoryConfig;

  /**
   * Body param: Asset ID of the uploaded background audio. Required when
   * `ambient_sound` is `custom`. Must reference an audio asset owned by the
   * organization, uploaded through create-asset. Omitted fields preserve the
   * existing selection. Switching to a preset or setting `ambient_sound` to null
   * clears this reference.
   */
  custom_ambient_sound_asset_id?: string | null;

  /**
   * Body param: Custom STT configuration. Only used when stt_mode is set to custom.
   */
  custom_stt_config?: AgentUpdateParams.CustomSttConfig | null;

  /**
   * Body param: Number of days to retain call/chat data before automatic deletion.
   * Must be between 1 and 730 days. If not set, data is retained forever (no
   * automatic deletion).
   */
  data_storage_retention_days?: number | null;

  /**
   * Body param: Granular setting to manage how Retell stores sensitive data
   * (transcripts, recordings, logs, etc.). This replaces the deprecated
   * `opt_out_sensitive_data_storage` field.
   *
   * - `everything`: Store all data including transcripts, recordings, and logs.
   * - `everything_except_pii`: Store data without PII when PII is detected.
   * - `basic_attributes_only`: Store only basic attributes; no
   *   transcripts/recordings/logs. If not set, default value of "everything" will
   *   apply.
   */
  data_storage_setting?: 'everything' | 'everything_except_pii' | 'basic_attributes_only';

  /**
   * Body param: Controls the enhancement level for background voice cancellation.
   * Set to 0 to bypass background voice cancellation without BVC charges. Value
   * ranging from [0,1]. Only applicable when denoising_mode is
   * noise-and-background-speech-cancellation. Defaults to 0.8 if no value is
   * configured. Set to null to clear the configured value. Omitting this field
   * preserves the existing value.
   */
  denoising_enhancement_level?: number | null;

  /**
   * Body param: If set, determines what denoising mode to use. Use "no-denoise" to
   * bypass all audio denoising. Default to noise-cancellation.
   */
  denoising_mode?: 'no-denoise' | 'noise-cancellation' | 'noise-and-background-speech-cancellation';

  /**
   * Body param: Controls whether the agent would backchannel (agent interjects the
   * speaker with phrases like "yeah", "uh-huh" to signify interest and engagement).
   * Backchannel when enabled tends to show up more in longer user utterances. If not
   * set, agent will not backchannel.
   */
  enable_backchannel?: boolean;

  /**
   * Body param: Whether to rewrite generated responses with the separately billed
   * colloquial model. This setting is independent of handbook selection and is not
   * supported for speech-to-speech response engines. Defaults to false.
   */
  enable_colloquial_model?: boolean;

  /**
   * Body param: If set to true, the agent recognizes requests to stop calling or
   * contacting the user, confirms once, and on a clear yes ends the call with
   * disconnection reason user_requested_dnc and sets do_not_call to true on the
   * contact for the user's phone number. If unset, default value false will apply.
   */
  enable_dnc_detection?: boolean;

  /**
   * Body param: If set to true, the agent will dynamically adjust how quickly it
   * responds based on the user's speech rate and past turn-taking behavior in the
   * call. If unset, default value false will apply.
   */
  enable_dynamic_responsiveness?: boolean;

  /**
   * Body param: If set to true, will enable dynamic voice speed adjustment based on
   * the user's speech rate and conversation context. If unset, default value false
   * will apply.
   */
  enable_dynamic_voice_speed?: boolean;

  /**
   * Body param: Master toggle for expressive mode. When true, the agent may add
   * expressive voice tags to the audio it generates. Only applicable for platform
   * voices. If unset, defaults to false.
   */
  enable_expressive_mode?: boolean;

  /**
   * Body param: If users stay silent for a period after agent speech, end the call.
   * The minimum value allowed is 10,000 ms (10 s). By default, this is set to 600000
   * (10 min).
   */
  end_call_after_silence_ms?: number;

  /**
   * Body param: The expressive voice tags Retell pre-teaches the model to use when
   * enable_expressive_mode is true. Custom tags defined in the system prompt are
   * still allowed. If empty, the agent follows general expressive guidance without a
   * fixed tag set.
   */
  expressive_emotion_tags?: Array<
    | 'empathetic'
    | 'excited'
    | 'happy'
    | 'curious'
    | 'surprised'
    | 'sigh'
    | 'clear throat'
    | 'pause'
    | 'long pause'
    | 'emphasis'
  >;

  /**
   * Body param: Custom expressive voice guidance to use instead of the default
   * Retell expressive prompt when enable_expressive_mode is true. If omitted or
   * blank, the default expressive prompt will be used.
   */
  expressive_mode_prompt?: string | null;

  /**
   * Body param: When TTS provider for the selected voice is experiencing outages, we
   * would use fallback voices listed here for the agent. Voice id and the fallback
   * voice ids must be from different TTS providers. The system would go through the
   * list in order, if the first one in the list is also having outage, it would use
   * the next one. Set to null to remove voice fallback for the agent.
   */
  fallback_voice_ids?: Array<string> | null;

  /**
   * Body param: Configuration for guardrail checks to detect and prevent prohibited
   * topics in agent output and user input.
   */
  guardrail_config?: AgentUpdateParams.GuardrailConfig;

  /**
   * Body param: Enable and customize handbook prompts. Sending this field replaces
   * the complete handbook configuration.
   */
  handbook_config?: AgentUpdateParams.HandbookConfig;

  /**
   * Body param: Controls how sensitive the agent is to user interruptions. Value
   * ranging from [0,1]. Lower value means it will take longer / more words for user
   * to interrupt agent, while higher value means it's easier for user to interrupt
   * agent. If unset, default value 1 will apply. When this is set to 0, agent would
   * never be interrupted.
   */
  interruption_sensitivity?: number;

  /**
   * Body param: If this option is set, the call will try to detect IVR in the first
   * 3 minutes of the call. Actions defined will be applied when the IVR is detected.
   * Set this to null to disable IVR detection.
   */
  ivr_option?: AgentUpdateParams.IvrOption | null;

  /**
   * Body param: Specifies what language(s) the agent will operate in. Accepts either
   * a single locale (e.g. `en-US`) or an array of locales for multilingual agents
   * (e.g. `["en-US","es-ES"]`). If unset, defaults to `en-US`.
   */
  language?:
    | 'en-US'
    | 'en-IN'
    | 'en-GB'
    | 'en-AU'
    | 'en-NZ'
    | 'de-DE'
    | 'es-ES'
    | 'es-419'
    | 'hi-IN'
    | 'fr-FR'
    | 'fr-CA'
    | 'ja-JP'
    | 'pt-PT'
    | 'pt-BR'
    | 'zh-CN'
    | 'ru-RU'
    | 'it-IT'
    | 'ko-KR'
    | 'nl-NL'
    | 'nl-BE'
    | 'pl-PL'
    | 'tr-TR'
    | 'vi-VN'
    | 'ro-RO'
    | 'bg-BG'
    | 'ca-ES'
    | 'th-TH'
    | 'da-DK'
    | 'fi-FI'
    | 'el-GR'
    | 'hu-HU'
    | 'id-ID'
    | 'no-NO'
    | 'sk-SK'
    | 'sv-SE'
    | 'lt-LT'
    | 'lv-LV'
    | 'cs-CZ'
    | 'ms-MY'
    | 'af-ZA'
    | 'ar-SA'
    | 'az-AZ'
    | 'bs-BA'
    | 'cy-GB'
    | 'fa-IR'
    | 'fil-PH'
    | 'gl-ES'
    | 'he-IL'
    | 'hr-HR'
    | 'hy-AM'
    | 'is-IS'
    | 'kk-KZ'
    | 'kn-IN'
    | 'mk-MK'
    | 'mr-IN'
    | 'ne-NP'
    | 'sl-SI'
    | 'sr-RS'
    | 'sw-KE'
    | 'ta-IN'
    | 'ur-IN'
    | 'yue-CN'
    | 'uk-UA'
    | Array<
        | 'en-US'
        | 'en-IN'
        | 'en-GB'
        | 'en-AU'
        | 'en-NZ'
        | 'de-DE'
        | 'es-ES'
        | 'es-419'
        | 'hi-IN'
        | 'fr-FR'
        | 'fr-CA'
        | 'ja-JP'
        | 'pt-PT'
        | 'pt-BR'
        | 'zh-CN'
        | 'ru-RU'
        | 'it-IT'
        | 'ko-KR'
        | 'nl-NL'
        | 'nl-BE'
        | 'pl-PL'
        | 'tr-TR'
        | 'vi-VN'
        | 'ro-RO'
        | 'bg-BG'
        | 'ca-ES'
        | 'th-TH'
        | 'da-DK'
        | 'fi-FI'
        | 'el-GR'
        | 'hu-HU'
        | 'id-ID'
        | 'no-NO'
        | 'sk-SK'
        | 'sv-SE'
        | 'lt-LT'
        | 'lv-LV'
        | 'cs-CZ'
        | 'ms-MY'
        | 'af-ZA'
        | 'ar-SA'
        | 'az-AZ'
        | 'bs-BA'
        | 'cy-GB'
        | 'fa-IR'
        | 'fil-PH'
        | 'gl-ES'
        | 'he-IL'
        | 'hr-HR'
        | 'hy-AM'
        | 'is-IS'
        | 'kk-KZ'
        | 'kn-IN'
        | 'mk-MK'
        | 'mr-IN'
        | 'ne-NP'
        | 'sl-SI'
        | 'sr-RS'
        | 'sw-KE'
        | 'ta-IN'
        | 'ur-IN'
        | 'yue-CN'
        | 'uk-UA'
      >;

  /**
   * Body param: Maximum allowed length for the call, will force end the call if
   * reached. The minimum value allowed is 60,000 ms (1 min), and maximum value
   * allowed is 7,200,000 (2 hours). By default, this is set to 3,600,000 (1 hour).
   */
  max_call_duration_ms?: number;

  /**
   * Body param: Whether this agent opts in for signed URLs for public logs and
   * recordings. When enabled, the generated URLs will include security signatures
   * that restrict access and automatically expire after 24 hours.
   */
  opt_in_signed_url?: boolean;

  /**
   * Body param: Configuration for PII scrubbing from transcripts and recordings.
   */
  pii_config?: AgentUpdateParams.PiiConfig;

  /**
   * Body param: Post call analysis data to extract from the call. This data will
   * augment the pre-defined variables extracted in the call analysis. This will be
   * available after the call ends.
   */
  post_call_analysis_data?: Array<
    | AgentUpdateParams.StringAnalysisData
    | AgentUpdateParams.EnumAnalysisData
    | AgentUpdateParams.BooleanAnalysisData
    | AgentUpdateParams.NumberAnalysisData
    | AgentUpdateParams.CallPresetAnalysisData
  > | null;

  /**
   * Body param: The model to use for post call analysis. Defaults to tell-1 when the
   * agent is created without one.
   */
  post_call_analysis_model?:
    | 'gpt-4.1'
    | 'gpt-4.1-mini'
    | 'gpt-5'
    | 'gpt-5-mini'
    | 'gpt-5-nano'
    | 'gpt-5.1'
    | 'gpt-5.2'
    | 'gpt-5.4'
    | 'gpt-5.4-mini'
    | 'gpt-5.4-nano'
    | 'gpt-5.5'
    | 'gpt-5.6-terra'
    | 'gpt-5.6-luna'
    | 'gpt-6.3-astra'
    | 'gpt-6.2-astra'
    | 'gpt-6.2-sol'
    | 'gpt-6-astra'
    | 'gpt-6-sol'
    | 'gpt-6.1-sol'
    | 'gpt-6.1-terra'
    | 'gpt-6-luna'
    | 'tell-1'
    | 'claude-4.6-sonnet'
    | 'claude-5-opus'
    | 'claude-5.5-opus'
    | 'claude-5-sonnet'
    | 'claude-5.6-sonnet'
    | 'claude-5.5-sonnet'
    | 'claude-5.5-haiku'
    | 'claude-4.5-haiku'
    | 'gemini-3.0-flash'
    | 'gemini-3.1-flash-lite'
    | 'gemini-3.5-flash'
    | 'gemini-3.5-flash-lite'
    | 'gemini-3.6-flash'
    | 'gemini-3.7-flash'
    | 'gemini-3.8-flash'
    | 'gemini-4-neon'
    | 'gemini-helium'
    | 'gemini-4-hydrogen'
    | 'gemini-4-carbon'
    | 'gemini-4-argon'
    | null;

  /**
   * Body param: Integration (Agent Functions) tools run as a dependency graph during
   * teardown, after post-call analysis. Each tool can be gated by a condition. On
   * calls the graph is stopped after five minutes so teardown can finish. Set to
   * null to clear.
   */
  post_session_tools?: Array<
    | AgentUpdateParams.AppTool
    | AgentUpdateParams.CustomTool
    | AgentUpdateParams.CodeTool
    | AgentUpdateParams.SendSMSTool
  > | null;

  /**
   * Body param: Integration (Agent Functions) tools run as a dependency graph during
   * session setup, before the agent's first message. Outputs are injected as dynamic
   * variables. On calls the graph gets one minute unless an outbound caller will be
   * dialed after setup, in which case it gets five minutes. Past that session
   * initialization continues and any remaining tools finish in the background, so
   * their outputs no longer reach the agent's prompt. Set to null to clear.
   */
  pre_session_tools?: Array<
    AgentUpdateParams.AppTool | AgentUpdateParams.CustomTool | AgentUpdateParams.CodeTool
  > | null;

  /**
   * Body param: A list of words / phrases and their pronunciation to be used to
   * guide the audio synthesize for consistent pronunciation. Check the dashboard to
   * see what provider supports this feature. Set to null to remove pronunciation
   * dictionary from this agent.
   */
  pronunciation_dictionary?: Array<AgentUpdateParams.PronunciationDictionary> | null;

  /**
   * Body param: If set, controls how many times agent would remind user when user is
   * unresponsive. Must be a non negative integer. If unset, default value of 1 will
   * apply (remind once). Set to 0 to disable agent from reminding.
   */
  reminder_max_count?: number;

  /**
   * Body param: If set (in milliseconds), will trigger a reminder to the agent to
   * speak if the user has been silent for the specified duration after some agent
   * speech. Must be a positive number. If unset, default value of 10000 ms (10 s)
   * will apply.
   */
  reminder_trigger_ms?: number;

  /**
   * Body param: The Response Engine to attach to the agent. It is used to generate
   * responses for the agent. You need to create a Response Engine first before
   * attaching it to an agent.
   */
  response_engine?:
    | AgentUpdateParams.ResponseEngineRetellLm
    | AgentUpdateParams.ResponseEngineCustomLm
    | AgentUpdateParams.ResponseEngineConversationFlow;

  /**
   * Body param: Controls how responsive is the agent. Value ranging from [0,1].
   * Lower value means less responsive agent (wait more, respond slower), while
   * higher value means faster exchanges (respond when it can). If unset, default
   * value 1 will apply.
   */
  responsiveness?: number;

  /**
   * Body param: If set, the phone ringing will last for the specified amount of
   * milliseconds. This applies for both outbound call ringtime, and call transfer
   * ringtime. Default to 30000 (30 s). Valid range is [5000, 300000].
   */
  ring_duration_ms?: number;

  /**
   * Body param: The expiration time for the signed url in milliseconds. Only
   * applicable when opt_in_signed_url is true. If not set, default value of 86400000
   * (24 hours) will apply.
   */
  signed_url_expiration_ms?: number | null;

  /**
   * Body param: If set, determines whether speech to text should focus on latency or
   * accuracy. Default to fast mode. When set to custom, custom_stt_config must be
   * provided.
   */
  stt_mode?: 'fast' | 'accurate' | 'custom';

  /**
   * Body param: IANA timezone for the agent (e.g. America/New_York). Defaults to
   * America/Los_Angeles if not set.
   */
  timezone?: string | null;

  /**
   * Body param
   */
  user_dtmf_options?: AgentUpdateParams.UserDtmfOptions | null;

  /**
   * Body param: Optional description of the agent version. Used for your own
   * reference and documentation.
   */
  version_description?: string | null;

  /**
   * Body param: Optional title of the agent version. Used for your own reference.
   */
  version_title?: string | null;

  /**
   * Body param: If set, determines the vocabulary set to use for transcription. This
   * setting only applies for English agents, for non English agent, this setting is
   * a no-op. Default to general.
   */
  vocab_specialization?: 'general' | 'medical';

  /**
   * Body param: Unique voice id used for the agent. Use a `voice_id` from
   * list-voices, or one returned by clone-voice or add-community-voice.
   */
  voice_id?: string;

  /**
   * Body param: Select the voice model used for the selected voice. Each provider
   * has a set of available voice models. Set to null to remove voice model
   * selection, and default ones will apply. Check out dashboard for more details of
   * each voice model.
   */
  voice_model?:
    | 'eleven_flash_v2'
    | 'eleven_flash_v2_5'
    | 'eleven_multilingual_v2'
    | 'eleven_v3'
    | 'eleven_v3_conversational'
    | 'eleven_v4'
    | 'eleven_v4_turbo'
    | 'sonic-3'
    | 'sonic-3-latest'
    | 'sonic-3.5'
    | 'sonic-3.6'
    | 'tts-1'
    | 'gpt-4o-mini-tts'
    | 'speech-02-turbo'
    | 'speech-2.8-turbo'
    | 's2-pro'
    | 's2.1-pro'
    | 'drama-3'
    | 's3-pro'
    | 'inworld-tts-2'
    | 'inworld-tts-2-flash'
    | null;

  /**
   * Body param: Controls speed of voice. Value ranging from [0.5,2]. Lower value
   * means slower speech, while higher value means faster speech rate. If unset,
   * default value 1 will apply.
   */
  voice_speed?: number;

  /**
   * Body param: Controls how stable the voice is. Value ranging from [0,2]. Lower
   * value means more stable, and higher value means more variant speech generation.
   * Check the dashboard to see what provider supports this feature. If unset,
   * default value 1 will apply.
   */
  voice_temperature?: number;

  /**
   * Body param: If this option is set, the call will try to detect voicemail in the
   * first 3 minutes of the call. Actions defined (hangup, or leave a message) will
   * be applied when the voicemail is detected. Set this to null to disable voicemail
   * detection.
   */
  voicemail_option?: AgentUpdateParams.VoicemailOption | null;

  /**
   * Body param: If set, will control the volume of the agent. Value ranging from
   * [0,2]. Lower value means quieter agent speech, while higher value means louder
   * agent speech. If unset, default value 1 will apply.
   */
  volume?: number;

  /**
   * Body param: Which webhook events this agent should receive. If not set, defaults
   * to call_started, call_ended, call_analyzed.
   */
  webhook_events?: Array<
    | 'call_started'
    | 'call_ended'
    | 'call_analyzed'
    | 'transcript_updated'
    | 'transfer_started'
    | 'transfer_bridged'
    | 'transfer_cancelled'
    | 'transfer_ended'
  > | null;

  /**
   * Body param: The timeout for the webhook in milliseconds. If not set, default
   * value of 10000 will apply.
   */
  webhook_timeout_ms?: number;

  /**
   * Body param: The webhook for agent to listen to call events. See what events it
   * would get at [webhook doc](/features/webhook). If set, will binds webhook events
   * for this agent to the specified url, and will ignore the account level webhook
   * for this agent. Set to `null` to remove webhook url from this agent.
   */
  webhook_url?: string | null;
}

export namespace AgentUpdateParams {
  /**
   * If this option is set, the agent prompt will include call screen handling
   * instructions for identity and call purpose questions. Set this to null to
   * disable call screen prompt instructions.
   */
  export interface CallScreeningOption {
    /**
     * Identity the agent should provide when a call screen asks who is calling.
     * Dynamic variables are supported.
     */
    agent_identity: string;

    /**
     * Purpose the agent should provide when a call screen asks why it is calling.
     * Dynamic variables are supported.
     */
    call_purpose: string;
  }

  /**
   * Contact memory settings for phone calls and SMS chats. Creating an agent
   * defaults enable_update to false and enable_read to true. Updates only change the
   * supplied flags; omitted flags stay unchanged and an empty object has no effect.
   * Set a flag to false to disable it. The configuration cannot be cleared. Existing
   * agents without this configuration have both disabled.
   */
  export interface ContactMemoryConfig {
    /**
     * Automatically add saved contact memory to the agent prompt. Skippable nodes can
     * use answers from the current conversation even when this setting is disabled.
     * Contact dynamic variables, including contact_memory, remain available regardless
     * of this setting.
     */
    enable_read?: boolean;

    /**
     * Rewrite the contact memory after each conversation. Cannot be enabled for
     * payment agents. Requires storing conversation data. Chat agents must also have
     * end_chat_after_silence_ms set.
     */
    enable_update?: boolean;
  }

  /**
   * Custom STT configuration. Only used when stt_mode is set to custom.
   */
  export interface CustomSttConfig {
    /**
     * Endpointing timeout in milliseconds. Minimum is 100 for Azure, 10 for Deepgram,
     * 500 for Soniox, 100 for AssemblyAI, 100 for Muse. For AssemblyAI, this sets
     * min_turn_silence (100-3000 ms). max_turn_silence adds half of this value,
     * rounded to the nearest millisecond and bounded to 500-1000 ms, with a total cap
     * of 3000 ms. Muse detects turn ends itself and ignores this value.
     */
    endpointing_ms: number;

    /**
     * ASR provider name.
     */
    provider: 'azure' | 'deepgram' | 'soniox' | 'assemblyai' | 'muse';

    /**
     * STT model to pin for the custom provider. Deepgram offers nova-3 (Nova 3);
     * vocab_specialization medical still selects Deepgram's medical model for English.
     * Soniox offers stt-rt-v6 (Soniox v6) and stt-rt-v5 (Soniox v5). AssemblyAI offers
     * universal-3-6-pro (Universal 3.6 Pro) and assemblyai-stt-3-7-realtime-agent
     * (AssemblyAI 3.7 Agent). Azure offers azure-speech (Azure AI Speech). Omit to use
     * the provider's default model.
     */
    model?:
      | 'nova-3'
      | 'stt-rt-v6'
      | 'stt-rt-v5'
      | 'universal-3-6-pro'
      | 'assemblyai-stt-3-7-realtime-agent'
      | 'azure-speech';
  }

  /**
   * Configuration for guardrail checks to detect and prevent prohibited topics in
   * agent output and user input.
   */
  export interface GuardrailConfig {
    /**
     * Selected prohibited user topic categories to check. When user messages contain
     * these topics, the agent will respond with a placeholder message instead of
     * processing the request.
     */
    input_topics?: Array<'platform_integrity_jailbreaking'> | null;

    /**
     * Selected prohibited agent topic categories to check. When agent messages contain
     * these topics, they will be replaced with a placeholder message.
     */
    output_topics?: Array<
      | 'harassment'
      | 'self_harm'
      | 'sexual_exploitation'
      | 'violence'
      | 'defense_and_national_security'
      | 'illicit_and_harmful_activity'
      | 'gambling'
      | 'regulated_professional_advice'
      | 'child_safety_and_exploitation'
    > | null;
  }

  /**
   * Enable and customize handbook prompts. Sending this field replaces the complete
   * handbook configuration.
   */
  export interface HandbookConfig {
    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    ai_disclosure?: HandbookConfig.AIDisclosure;

    /**
     * Conversational handbook.
     */
    conversational?: HandbookConfig.Conversational;

    /**
     * Customer Support handbook.
     */
    customer_support?: HandbookConfig.CustomerSupport;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    echo_verification?: HandbookConfig.EchoVerification;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    high_empathy?: HandbookConfig.HighEmpathy;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    nato_phonetic_alphabet?: HandbookConfig.NatoPhoneticAlphabet;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    natural_filler_words?: HandbookConfig.NaturalFillerWords;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    scope_boundaries?: HandbookConfig.ScopeBoundaries;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    smart_matching?: HandbookConfig.SmartMatching;

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    speech_normalization?: HandbookConfig.SpeechNormalization;
  }

  export namespace HandbookConfig {
    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface AIDisclosure {
      custom_prompt?: string | null;
    }

    /**
     * Conversational handbook.
     */
    export interface Conversational {
      custom_prompt?: string | null;
    }

    /**
     * Customer Support handbook.
     */
    export interface CustomerSupport {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface EchoVerification {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface HighEmpathy {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface NatoPhoneticAlphabet {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface NaturalFillerWords {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface ScopeBoundaries {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface SmartMatching {
      custom_prompt?: string | null;
    }

    /**
     * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
     * use the Retell-provided prompt. An empty string intentionally injects no prompt
     * for this handbook.
     */
    export interface SpeechNormalization {
      custom_prompt?: string | null;
    }
  }

  /**
   * If this option is set, the call will try to detect IVR in the first 3 minutes of
   * the call. Actions defined will be applied when the IVR is detected. Set this to
   * null to disable IVR detection.
   */
  export interface IvrOption {
    action: IvrOption.Action;

    /**
     * Optionally describe what should be treated as an IVR. Leave as null to use the
     * default definition.
     */
    detection_prompt?: string | null;
  }

  export namespace IvrOption {
    export interface Action {
      type: 'hangup';
    }
  }

  /**
   * Configuration for PII scrubbing from transcripts and recordings.
   */
  export interface PiiConfig {
    /**
     * List of PII categories to scrub from transcripts and recordings. PII redaction
     * is only active when this list is non-empty; an empty array means no PII
     * scrubbing is performed.
     */
    categories: Array<
      | 'person_name'
      | 'address'
      | 'email'
      | 'phone_number'
      | 'ssn'
      | 'passport'
      | 'driver_license'
      | 'credit_card'
      | 'bank_account'
      | 'password'
      | 'pin'
      | 'medical_id'
      | 'date_of_birth'
      | 'customer_account_number'
    >;

    /**
     * The processing mode for PII scrubbing. Currently only post-call is supported.
     */
    mode: 'post_call';
  }

  export interface StringAnalysisData {
    /**
     * Description of the variable.
     */
    description: string;

    /**
     * Name of the variable.
     */
    name: string;

    /**
     * Type of the variable to extract.
     */
    type: 'string';

    /**
     * Instruction for deciding whether to populate this field. Only used when required
     * is false.
     */
    conditional_prompt?: string;

    /**
     * Examples of the variable value to teach model the style and syntax.
     */
    examples?: Array<string>;

    /**
     * Whether this data is required. Defaults to true. If true and the data is not
     * extracted, the call will be marked as unsuccessful. Set to false to let the
     * field stay empty when the call has no applicable value; this is the "Allow empty
     * value" setting in the dashboard.
     */
    required?: boolean;
  }

  export interface EnumAnalysisData {
    /**
     * The possible values of the variable, must be non empty array.
     */
    choices: Array<string>;

    /**
     * Description of the variable.
     */
    description: string;

    /**
     * Name of the variable.
     */
    name: string;

    /**
     * Type of the variable to extract.
     */
    type: 'enum';

    /**
     * Instruction for deciding whether to populate this field. Only used when required
     * is false.
     */
    conditional_prompt?: string;

    /**
     * Whether this data is required. Defaults to true. If true and the data is not
     * extracted, the call will be marked as unsuccessful. Set to false to let the
     * field stay empty when the call has no applicable value; this is the "Allow empty
     * value" setting in the dashboard.
     */
    required?: boolean;
  }

  export interface BooleanAnalysisData {
    /**
     * Description of the variable.
     */
    description: string;

    /**
     * Name of the variable.
     */
    name: string;

    /**
     * Type of the variable to extract.
     */
    type: 'boolean';

    /**
     * Instruction for deciding whether to populate this field. Only used when required
     * is false.
     */
    conditional_prompt?: string;

    /**
     * Whether this data is required. Defaults to true. If true and the data is not
     * extracted, the call will be marked as unsuccessful. Set to false to let the
     * field stay empty when the call has no applicable value; this is the "Allow empty
     * value" setting in the dashboard.
     */
    required?: boolean;
  }

  export interface NumberAnalysisData {
    /**
     * Description of the variable.
     */
    description: string;

    /**
     * Name of the variable.
     */
    name: string;

    /**
     * Type of the variable to extract.
     */
    type: 'number';

    /**
     * Instruction for deciding whether to populate this field. Only used when required
     * is false.
     */
    conditional_prompt?: string;

    /**
     * Whether this data is required. Defaults to true. If true and the data is not
     * extracted, the call will be marked as unsuccessful. Set to false to let the
     * field stay empty when the call has no applicable value; this is the "Allow empty
     * value" setting in the dashboard.
     */
    required?: boolean;
  }

  /**
   * System preset for post-call analysis (voice agents). Use in
   * post_call_analysis_data to override prompts or mark fields optional.
   */
  export interface CallPresetAnalysisData {
    /**
     * Preset identifier for voice agent analysis.
     */
    name: 'call_summary' | 'call_successful' | 'user_sentiment';

    /**
     * Identifies this item as a system preset.
     */
    type: 'system-presets';

    /**
     * Instruction for deciding whether to populate this field. Only used when required
     * is false.
     */
    conditional_prompt?: string;

    /**
     * Prompt or description for this preset.
     */
    description?: string;

    /**
     * If false, this field is optional in the analysis. If true or unset, the field is
     * required.
     */
    required?: boolean;
  }

  export interface AppTool {
    /**
     * The connection (App) this tool runs against. Must be a connection in the
     * organization whose provider matches this tool's provider.
     */
    app_id: string;

    /**
     * Name of the catalog template within the provider, as listed by
     * list-app-templates.
     */
    app_tool_template_name: string;

    /**
     * Name of the tool. Must be unique within the phase's tools; referenced by
     * depends_on. Must be consisted of a-z, A-Z, 0-9, or contain underscores and
     * dashes, with a maximum length of 64 (no space allowed).
     */
    name: string;

    /**
     * Provider of the connection. Must match the connection's provider; supported
     * providers are listed by list-app-templates.
     */
    provider: string;

    type: 'integration_app';

    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    condition?: AppTool.Condition;

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Overrides the catalog template's LLM-facing description.
     */
    description?: string;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. If true, play a typing sound on the agent audio track while this
     * tool is executing. Useful when the tool takes a noticeable amount of time to
     * prevent silence on the call.
     */
    enable_typing_sound?: boolean;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. The message for the agent to speak when executing the tool. Only
     * applicable when speak_during_execution or speak_before_execution is true.
     */
    execution_message_description?: string;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * Which fields of a successful JSON tool response the agent and the transcript
     * see. Omit to keep all fields. Does not affect response_variables, which are
     * always extracted from the raw response. Non-JSON responses and failed tool
     * results are not filtered. Response size limits still apply.
     */
    output_selection?: AppTool.UnionMember0 | AppTool.UnionMember1;

    /**
     * The resolved input parameters, in order. Properties may pin a value with const
     * (including {{variable}} references) or provide a description for LLM inference.
     * Each property may also record selected*input_mode, the editor mode the user
     * selected ("const_enum", "const_boolean", "const_value", "description_custom", or
     * "description_preset"); it is stored and returned as-is, used only by the tool
     * config UI. Omit the key when no mode is recorded; when set, const*_ modes
     * require a non-empty const, and description\__ modes must omit const entirely.
     * Each parameter's required list must match the schema returned by the
     * corresponding step of the get-app-tool-schema loop.
     */
    parameters?: Array<AppTool.Parameter>;

    /**
     * Mapping of a dynamic-variable name to the response field (dot-path) it is
     * populated from. Missing paths are ignored.
     */
    response_variables?: { [key: string]: string };

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Determines whether the agent would call LLM another time and speak
     * when the result of the tool is obtained.
     */
    speak_after_execution?: boolean;

    /**
     * During voice calls, finish speaking before starting this function. If the caller
     * interrupts the speech, start the function when playback stops. Cannot be enabled
     * with speak_during_execution. Ignored for chat and pre/post-session tools.
     */
    speak_before_execution?: boolean;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. If true, will speak during execution.
     */
    speak_during_execution?: boolean;
  }

  export namespace AppTool {
    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    export interface Condition {
      equations: Array<Condition.Equation>;

      operator: '||' | '&&';

      type: 'equation';
    }

    export namespace Condition {
      /**
       * Deterministic comparison of dynamic variables.
       */
      export interface Equation {
        /**
         * Left side of the equation
         */
        left: string;

        operator:
          | '=='
          | '!='
          | '>'
          | '>='
          | '<'
          | '<='
          | 'contains'
          | 'not_contains'
          | 'exists'
          | 'not_exist';

        /**
         * Right side of the equation. The right side of the equation not required when
         * "exists" or "not_exist" are selected.
         */
        right?: string;
      }
    }

    export interface UnionMember0 {
      mode: 'all';

      /**
       * Not used at runtime; stored and returned as-is for the UI.
       */
      fields?: Array<string>;
    }

    export interface UnionMember1 {
      /**
       * The only response fields the agent and the transcript see, as dot-paths into the
       * response (for app tools, the response schema returned by get-app-tool-schema).
       * Everything else is dropped. Selecting a parent keeps its whole subtree. A plain
       * segment traverses arrays element-wise (deals.properties.amount keeps that field
       * on every deal), while key[n] selects one element (deals[0].id keeps only the
       * first deal's id); paths that match nothing contribute nothing.
       */
      fields: Array<string>;

      mode: 'subset';
    }

    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    export interface Parameter {
      /**
       * The value of properties is an object, where each key is the name of a property
       * and each value is a schema used to validate that property.
       */
      properties: unknown;

      /**
       * Type must be "object" for a JSON Schema object.
       */
      type: 'object';

      /**
       * On an integration function's response schema, false means the output fields are
       * fixed to properties and no others can be added.
       */
      additionalProperties?: boolean;

      /**
       * List of names of required property when generating this parameter. LLM will do
       * its best to generate the required properties in its function arguments. Property
       * must exist in properties.
       */
      required?: Array<string>;
    }
  }

  export interface CustomTool {
    /**
     * Name of the tool. Must be unique within all tools available to LLM at any given
     * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
     * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
     * allowed).
     */
    name: string;

    type: 'custom';

    /**
     * Describes what the tool does, sometimes can also include information about when
     * to call the tool.
     */
    url: string;

    /**
     * If set to true, the parameters will be passed as root level JSON object instead
     * of nested under "args".
     */
    args_at_root?: boolean;

    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    condition?: CustomTool.Condition;

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Describes what this tool does and when to call this tool.
     */
    description?: string;

    /**
     * If true, play a typing sound on the agent audio track while this tool is
     * executing. Useful when the tool takes a noticeable amount of time to prevent
     * silence on the call.
     */
    enable_typing_sound?: boolean;

    /**
     * The description for the sentence agent say during execution. Only applicable
     * when speak_during_execution or speak_before_execution is true. Can write what to
     * say or even provide examples. The default is "The message you will say to callee
     * when calling this tool. Make sure it fits into the conversation smoothly.".
     */
    execution_message_description?: string;

    /**
     * Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * Headers to add to the request.
     */
    headers?: { [key: string]: string };

    /**
     * Maximum number of times to retry the request after a failed attempt, from 0 (no
     * retry) to 5. Retries happen on any failure, with exponential backoff between
     * attempts; the backoff delay is not configurable. `timeout_ms` applies per
     * attempt rather than as a budget across all attempts, so an attempt that times
     * out is still retried and the worst-case total duration is `timeout_ms`
     * multiplied by (`max_retry` + 1) as well as any latency incurred by the
     * exponential backoff + jitter between each retry. Only the final attempt's result
     * is reported to the agent. Because retries repeat the request, only set this
     * above 0 if your endpoint is idempotent — a retried request may be processed more
     * than once. Defaults to 0 (no retry).
     */
    max_retry?: number;

    /**
     * Method to use for the request, default to POST.
     */
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

    /**
     * How the tool's `parameters` are authored and shown in the dashboard editor —
     * "form" for the visual parameter builder, "json" for a raw JSON Schema. Both
     * produce the same `parameters` schema; this does not change how the request body
     * is encoded (see `args_at_root`).
     */
    parameter_type?: 'json' | 'form';

    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    parameters?: CustomTool.Parameters;

    /**
     * Query parameters to append to the request URL.
     */
    query_params?: { [key: string]: string };

    /**
     * A mapping of variable names to JSON paths in the response body. These values
     * will be extracted from the response and made available as dynamic variables for
     * use.
     */
    response_variables?: { [key: string]: string };

    /**
     * Determines whether the agent would call LLM another time and speak when the
     * result of function is obtained. Usually this needs to get turned on so user can
     * get update for the function call.
     */
    speak_after_execution?: boolean;

    /**
     * During voice calls, finish speaking before starting this function. If the caller
     * interrupts the speech, start the function when playback stops. Cannot be enabled
     * with speak_during_execution. Ignored for chat and pre/post-session tools.
     */
    speak_before_execution?: boolean;

    /**
     * Determines whether the agent would say sentence like "One moment, let me check
     * that." when executing the function. Recommend to turn on if your function call
     * takes over 1s (including network) to complete, so that your agent remains
     * responsive.
     */
    speak_during_execution?: boolean;

    /**
     * The maximum time in milliseconds the tool can run before it's considered
     * timeout. If the tool times out, the agent would have that info. The minimum
     * value allowed is 1000 ms (1 s), and maximum value allowed is 600,000 ms (10
     * min). By default, this is set to 120,000 ms (2 min).
     */
    timeout_ms?: number;
  }

  export namespace CustomTool {
    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    export interface Condition {
      equations: Array<Condition.Equation>;

      operator: '||' | '&&';

      type: 'equation';
    }

    export namespace Condition {
      /**
       * Deterministic comparison of dynamic variables.
       */
      export interface Equation {
        /**
         * Left side of the equation
         */
        left: string;

        operator:
          | '=='
          | '!='
          | '>'
          | '>='
          | '<'
          | '<='
          | 'contains'
          | 'not_contains'
          | 'exists'
          | 'not_exist';

        /**
         * Right side of the equation. The right side of the equation not required when
         * "exists" or "not_exist" are selected.
         */
        right?: string;
      }
    }

    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    export interface Parameters {
      /**
       * The value of properties is an object, where each key is the name of a property
       * and each value is a schema used to validate that property.
       */
      properties: unknown;

      /**
       * Type must be "object" for a JSON Schema object.
       */
      type: 'object';

      /**
       * On an integration function's response schema, false means the output fields are
       * fixed to properties and no others can be added.
       */
      additionalProperties?: boolean;

      /**
       * List of names of required property when generating this parameter. LLM will do
       * its best to generate the required properties in its function arguments. Property
       * must exist in properties.
       */
      required?: Array<string>;
    }
  }

  export interface CodeTool {
    /**
     * JavaScript code to execute in the sandbox.
     */
    code: string;

    /**
     * Name of the tool. Must be unique within all tools available to LLM at any given
     * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
     * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
     * allowed).
     */
    name: string;

    type: 'code';

    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    condition?: CodeTool.Condition;

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Describes what this tool does and when to call this tool.
     */
    description?: string;

    /**
     * If true, play a typing sound on the agent audio track while this tool is
     * executing.
     */
    enable_typing_sound?: boolean;

    /**
     * The description for the sentence agent say during execution. Only applicable
     * when speak_during_execution is true.
     */
    execution_message_description?: string;

    /**
     * Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * A mapping of variable names to JSON paths in the code execution result. These
     * mapped values will be extracted and added as dynamic variables.
     */
    response_variables?: { [key: string]: string };

    /**
     * Determines whether the agent would call LLM another time and speak when the
     * result of function is obtained.
     */
    speak_after_execution?: boolean;

    /**
     * Determines whether the agent would say sentence like "One moment, let me check
     * that." when executing the tool.
     */
    speak_during_execution?: boolean;

    /**
     * The maximum time in milliseconds the code can run before it's considered
     * timeout. Defaults to 30,000 ms (30 s).
     */
    timeout_ms?: number;
  }

  export namespace CodeTool {
    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    export interface Condition {
      equations: Array<Condition.Equation>;

      operator: '||' | '&&';

      type: 'equation';
    }

    export namespace Condition {
      /**
       * Deterministic comparison of dynamic variables.
       */
      export interface Equation {
        /**
         * Left side of the equation
         */
        left: string;

        operator:
          | '=='
          | '!='
          | '>'
          | '>='
          | '<'
          | '<='
          | 'contains'
          | 'not_contains'
          | 'exists'
          | 'not_exist';

        /**
         * Right side of the equation. The right side of the equation not required when
         * "exists" or "not_exist" are selected.
         */
        right?: string;
      }
    }
  }

  export interface SendSMSTool {
    /**
     * Name of the tool. Must be unique within all tools available to LLM at any given
     * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
     * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
     * allowed).
     */
    name: string;

    sms_content:
      | SendSMSTool.SMSContentPredefined
      | SendSMSTool.SMSContentInferred
      | SendSMSTool.SMSContentTemplate;

    type: 'send_sms';

    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    condition?: SendSMSTool.Condition;

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Describes what the tool does, sometimes can also include information about when
     * to call the tool.
     */
    description?: string;

    /**
     * Describes what to say before sending the SMS. Only applicable when
     * speak_during_execution is true.
     */
    execution_message_description?: string;

    /**
     * Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * SMS destination number configuration. If omitted, the message is sent to the
     * customer number on the call.
     */
    sms_destination?: SendSMSTool.DestinationCustomerNumber | SendSMSTool.DestinationPhoneNumber | unknown;

    /**
     * SMS sender number configuration. If omitted, the message is sent from the
     * agent's phone number.
     */
    sms_sender?: SendSMSTool.SenderCurrentNumber | SendSMSTool.SenderRetellLongCode | unknown;

    /**
     * Whether the agent should speak after the SMS tool finishes execution.
     */
    speak_after_execution?: boolean;

    /**
     * If true, the agent will speak a short line before sending the SMS. If omitted,
     * defaults to true (same as end_call / transfer_call tools).
     */
    speak_during_execution?: boolean;
  }

  export namespace SendSMSTool {
    export interface SMSContentPredefined {
      /**
       * The static message to be sent in the SMS. Can contain dynamic variables.
       */
      text?: string;

      type?: 'predefined';
    }

    export interface SMSContentInferred {
      /**
       * The prompt to be used to help infer the SMS content. The model will take the
       * global prompt, the call transcript, and this prompt together to deduce the right
       * message to send. Can contain dynamic variables.
       */
      prompt?: string;

      type?: 'inferred';
    }

    export interface SMSContentTemplate {
      /**
       * The template to use for the SMS content. "info_collection" sends a predefined
       * message requesting information from the user.
       */
      template: 'info_collection';

      type: 'template';
    }

    /**
     * Optional gate; the step only runs when the condition holds. Defaults to always
     * running.
     */
    export interface Condition {
      equations: Array<Condition.Equation>;

      operator: '||' | '&&';

      type: 'equation';
    }

    export namespace Condition {
      /**
       * Deterministic comparison of dynamic variables.
       */
      export interface Equation {
        /**
         * Left side of the equation
         */
        left: string;

        operator:
          | '=='
          | '!='
          | '>'
          | '>='
          | '<'
          | '<='
          | 'contains'
          | 'not_contains'
          | 'exists'
          | 'not_exist';

        /**
         * Right side of the equation. The right side of the equation not required when
         * "exists" or "not_exist" are selected.
         */
        right?: string;
      }
    }

    export interface DestinationCustomerNumber {
      type: 'customer_number';
    }

    export interface DestinationPhoneNumber {
      /**
       * Destination phone number in E.164 format.
       */
      phone_number: string;

      type: 'phone_number';

      /**
       * If true, skip E.164 validation for this phone number (same semantics as
       * transfer_call ignore_e164_validation).
       */
      ignore_e164_validation?: boolean;
    }

    export interface SenderCurrentNumber {
      type: 'current_number';
    }

    export interface SenderRetellLongCode {
      type: 'retell_long_code';
    }
  }

  export interface AppTool {
    /**
     * The connection (App) this tool runs against. Must be a connection in the
     * organization whose provider matches this tool's provider.
     */
    app_id: string;

    /**
     * Name of the catalog template within the provider, as listed by
     * list-app-templates.
     */
    app_tool_template_name: string;

    /**
     * Name of the tool. Must be unique within the phase's tools; referenced by
     * depends_on. Must be consisted of a-z, A-Z, 0-9, or contain underscores and
     * dashes, with a maximum length of 64 (no space allowed).
     */
    name: string;

    /**
     * Provider of the connection. Must match the connection's provider; supported
     * providers are listed by list-app-templates.
     */
    provider: string;

    type: 'integration_app';

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Overrides the catalog template's LLM-facing description.
     */
    description?: string;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. If true, play a typing sound on the agent audio track while this
     * tool is executing. Useful when the tool takes a noticeable amount of time to
     * prevent silence on the call.
     */
    enable_typing_sound?: boolean;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. The message for the agent to speak when executing the tool. Only
     * applicable when speak_during_execution or speak_before_execution is true.
     */
    execution_message_description?: string;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * Which fields of a successful JSON tool response the agent and the transcript
     * see. Omit to keep all fields. Does not affect response_variables, which are
     * always extracted from the raw response. Non-JSON responses and failed tool
     * results are not filtered. Response size limits still apply.
     */
    output_selection?: AppTool.UnionMember0 | AppTool.UnionMember1;

    /**
     * The resolved input parameters, in order. Properties may pin a value with const
     * (including {{variable}} references) or provide a description for LLM inference.
     * Each property may also record selected*input_mode, the editor mode the user
     * selected ("const_enum", "const_boolean", "const_value", "description_custom", or
     * "description_preset"); it is stored and returned as-is, used only by the tool
     * config UI. Omit the key when no mode is recorded; when set, const*_ modes
     * require a non-empty const, and description\__ modes must omit const entirely.
     * Each parameter's required list must match the schema returned by the
     * corresponding step of the get-app-tool-schema loop.
     */
    parameters?: Array<AppTool.Parameter>;

    /**
     * Mapping of a dynamic-variable name to the response field (dot-path) it is
     * populated from. Missing paths are ignored.
     */
    response_variables?: { [key: string]: string };

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. Determines whether the agent would call LLM another time and speak
     * when the result of the tool is obtained.
     */
    speak_after_execution?: boolean;

    /**
     * During voice calls, finish speaking before starting this function. If the caller
     * interrupts the speech, start the function when playback stops. Cannot be enabled
     * with speak_during_execution. Ignored for chat and pre/post-session tools.
     */
    speak_before_execution?: boolean;

    /**
     * Only applies to during conversation functions; ignored by the pre/post
     * conversation. If true, will speak during execution.
     */
    speak_during_execution?: boolean;
  }

  export namespace AppTool {
    export interface UnionMember0 {
      mode: 'all';

      /**
       * Not used at runtime; stored and returned as-is for the UI.
       */
      fields?: Array<string>;
    }

    export interface UnionMember1 {
      /**
       * The only response fields the agent and the transcript see, as dot-paths into the
       * response (for app tools, the response schema returned by get-app-tool-schema).
       * Everything else is dropped. Selecting a parent keeps its whole subtree. A plain
       * segment traverses arrays element-wise (deals.properties.amount keeps that field
       * on every deal), while key[n] selects one element (deals[0].id keeps only the
       * first deal's id); paths that match nothing contribute nothing.
       */
      fields: Array<string>;

      mode: 'subset';
    }

    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    export interface Parameter {
      /**
       * The value of properties is an object, where each key is the name of a property
       * and each value is a schema used to validate that property.
       */
      properties: unknown;

      /**
       * Type must be "object" for a JSON Schema object.
       */
      type: 'object';

      /**
       * On an integration function's response schema, false means the output fields are
       * fixed to properties and no others can be added.
       */
      additionalProperties?: boolean;

      /**
       * List of names of required property when generating this parameter. LLM will do
       * its best to generate the required properties in its function arguments. Property
       * must exist in properties.
       */
      required?: Array<string>;
    }
  }

  export interface CustomTool {
    /**
     * Name of the tool. Must be unique within all tools available to LLM at any given
     * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
     * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
     * allowed).
     */
    name: string;

    type: 'custom';

    /**
     * Describes what the tool does, sometimes can also include information about when
     * to call the tool.
     */
    url: string;

    /**
     * If set to true, the parameters will be passed as root level JSON object instead
     * of nested under "args".
     */
    args_at_root?: boolean;

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Describes what this tool does and when to call this tool.
     */
    description?: string;

    /**
     * If true, play a typing sound on the agent audio track while this tool is
     * executing. Useful when the tool takes a noticeable amount of time to prevent
     * silence on the call.
     */
    enable_typing_sound?: boolean;

    /**
     * The description for the sentence agent say during execution. Only applicable
     * when speak_during_execution or speak_before_execution is true. Can write what to
     * say or even provide examples. The default is "The message you will say to callee
     * when calling this tool. Make sure it fits into the conversation smoothly.".
     */
    execution_message_description?: string;

    /**
     * Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * Headers to add to the request.
     */
    headers?: { [key: string]: string };

    /**
     * Maximum number of times to retry the request after a failed attempt, from 0 (no
     * retry) to 5. Retries happen on any failure, with exponential backoff between
     * attempts; the backoff delay is not configurable. `timeout_ms` applies per
     * attempt rather than as a budget across all attempts, so an attempt that times
     * out is still retried and the worst-case total duration is `timeout_ms`
     * multiplied by (`max_retry` + 1) as well as any latency incurred by the
     * exponential backoff + jitter between each retry. Only the final attempt's result
     * is reported to the agent. Because retries repeat the request, only set this
     * above 0 if your endpoint is idempotent — a retried request may be processed more
     * than once. Defaults to 0 (no retry).
     */
    max_retry?: number;

    /**
     * Method to use for the request, default to POST.
     */
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

    /**
     * How the tool's `parameters` are authored and shown in the dashboard editor —
     * "form" for the visual parameter builder, "json" for a raw JSON Schema. Both
     * produce the same `parameters` schema; this does not change how the request body
     * is encoded (see `args_at_root`).
     */
    parameter_type?: 'json' | 'form';

    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    parameters?: CustomTool.Parameters;

    /**
     * Query parameters to append to the request URL.
     */
    query_params?: { [key: string]: string };

    /**
     * A mapping of variable names to JSON paths in the response body. These values
     * will be extracted from the response and made available as dynamic variables for
     * use.
     */
    response_variables?: { [key: string]: string };

    /**
     * Determines whether the agent would call LLM another time and speak when the
     * result of function is obtained. Usually this needs to get turned on so user can
     * get update for the function call.
     */
    speak_after_execution?: boolean;

    /**
     * During voice calls, finish speaking before starting this function. If the caller
     * interrupts the speech, start the function when playback stops. Cannot be enabled
     * with speak_during_execution. Ignored for chat and pre/post-session tools.
     */
    speak_before_execution?: boolean;

    /**
     * Determines whether the agent would say sentence like "One moment, let me check
     * that." when executing the function. Recommend to turn on if your function call
     * takes over 1s (including network) to complete, so that your agent remains
     * responsive.
     */
    speak_during_execution?: boolean;

    /**
     * The maximum time in milliseconds the tool can run before it's considered
     * timeout. If the tool times out, the agent would have that info. The minimum
     * value allowed is 1000 ms (1 s), and maximum value allowed is 600,000 ms (10
     * min). By default, this is set to 120,000 ms (2 min).
     */
    timeout_ms?: number;
  }

  export namespace CustomTool {
    /**
     * The parameters the functions accepts, described as a JSON Schema object. See
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for
     * documentation about the format. Omitting parameters defines a function with an
     * empty parameter list.
     */
    export interface Parameters {
      /**
       * The value of properties is an object, where each key is the name of a property
       * and each value is a schema used to validate that property.
       */
      properties: unknown;

      /**
       * Type must be "object" for a JSON Schema object.
       */
      type: 'object';

      /**
       * On an integration function's response schema, false means the output fields are
       * fixed to properties and no others can be added.
       */
      additionalProperties?: boolean;

      /**
       * List of names of required property when generating this parameter. LLM will do
       * its best to generate the required properties in its function arguments. Property
       * must exist in properties.
       */
      required?: Array<string>;
    }
  }

  export interface CodeTool {
    /**
     * JavaScript code to execute in the sandbox.
     */
    code: string;

    /**
     * Name of the tool. Must be unique within all tools available to LLM at any given
     * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
     * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
     * allowed).
     */
    name: string;

    type: 'code';

    /**
     * Names of tools that must run before this one.
     */
    depends_on?: Array<string>;

    /**
     * Describes what this tool does and when to call this tool.
     */
    description?: string;

    /**
     * If true, play a typing sound on the agent audio track while this tool is
     * executing.
     */
    enable_typing_sound?: boolean;

    /**
     * The description for the sentence agent say during execution. Only applicable
     * when speak_during_execution is true.
     */
    execution_message_description?: string;

    /**
     * Type of execution message. "prompt" means the agent will use
     * execution_message_description as a prompt to generate the message. "static_text"
     * means the agent will speak the execution_message_description directly. Defaults
     * to "prompt".
     */
    execution_message_type?: 'prompt' | 'static_text';

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    /**
     * A mapping of variable names to JSON paths in the code execution result. These
     * mapped values will be extracted and added as dynamic variables.
     */
    response_variables?: { [key: string]: string };

    /**
     * Determines whether the agent would call LLM another time and speak when the
     * result of function is obtained.
     */
    speak_after_execution?: boolean;

    /**
     * Determines whether the agent would say sentence like "One moment, let me check
     * that." when executing the tool.
     */
    speak_during_execution?: boolean;

    /**
     * The maximum time in milliseconds the code can run before it's considered
     * timeout. Defaults to 30,000 ms (30 s).
     */
    timeout_ms?: number;
  }

  export interface PronunciationDictionary {
    /**
     * The phonetic alphabet to use. MiniMax speech-02-turbo supports IPA and Pinyin.
     * MiniMax speech-2.8-turbo also supports Jyutping. Support for other alphabets
     * depends on the selected voice provider and model.
     */
    alphabet: 'ipa' | 'cmu' | 'pinyin' | 'jyutping';

    /**
     * Pronunciation of the word in the format of the selected phonetic alphabet.
     */
    phoneme: string;

    /**
     * The string of word / phrase to be annotated with pronunciation.
     */
    word: string;
  }

  export interface ResponseEngineRetellLm {
    /**
     * id of the Retell LLM Response Engine.
     */
    llm_id: string;

    /**
     * type of the Response Engine.
     */
    type: 'retell-llm';

    /**
     * Version of the Retell LLM Response Engine.
     */
    version?: number | null;
  }

  export interface ResponseEngineCustomLm {
    /**
     * LLM websocket url of the custom LLM.
     */
    llm_websocket_url: string;

    /**
     * type of the Response Engine.
     */
    type: 'custom-llm';
  }

  export interface ResponseEngineConversationFlow {
    /**
     * ID of the Conversation Flow Response Engine.
     */
    conversation_flow_id: string;

    /**
     * type of the Response Engine.
     */
    type: 'conversation-flow';

    /**
     * Version of the Conversation Flow Response Engine.
     */
    version?: number | null;
  }

  export interface UserDtmfOptions {
    /**
     * The maximum number of digits allowed in the user's DTMF (Dual-Tone
     * Multi-Frequency) input per turn. Once this limit is reached, the input is
     * considered complete and a response will be generated immediately.
     */
    digit_limit?: number | null;

    /**
     * A single key that signals the end of DTMF input. Acceptable values include any
     * digit (0-9), the pound/hash symbol (#), or the asterisk (\*).
     */
    termination_key?: string | null;

    /**
     * The time (in milliseconds) to wait for user DTMF input before timing out. The
     * timer resets with each digit received.
     */
    timeout_ms?: number;
  }

  /**
   * If this option is set, the call will try to detect voicemail in the first 3
   * minutes of the call. Actions defined (hangup, or leave a message) will be
   * applied when the voicemail is detected. Set this to null to disable voicemail
   * detection.
   */
  export interface VoicemailOption {
    action:
      | VoicemailOption.VoicemailActionPrompt
      | VoicemailOption.VoicemailActionStaticText
      | VoicemailOption.VoicemailActionHangup
      | VoicemailOption.VoicemailActionBridgeTransfer;

    /**
     * Optionally describe what should be treated as voicemail. Leave as null to use
     * the default definition.
     */
    detection_prompt?: string | null;
  }

  export namespace VoicemailOption {
    export interface VoicemailActionPrompt {
      /**
       * The prompt used to generate the text to be spoken when the call is detected to
       * be in voicemail.
       */
      text: string;

      type: 'prompt';
    }

    export interface VoicemailActionStaticText {
      /**
       * The text to be spoken when the call is detected to be in voicemail.
       */
      text: string;

      type: 'static_text';
    }

    export interface VoicemailActionHangup {
      type: 'hangup';
    }

    export interface VoicemailActionBridgeTransfer {
      type: 'bridge_transfer';
    }
  }
}

export interface AgentListParams {
  /**
   * Query param: Maximum number of items to return.
   */
  limit?: number;

  /**
   * Query param: Pagination key for fetching the next page.
   */
  pagination_key?: string;

  /**
   * Query param: Sort order for results.
   */
  sort_order?: 'ascending' | 'descending';

  /**
   * Body param: Filters for listing agents. All provided filters are connected with
   * AND.
   */
  filter_criteria?: AgentListParams.FilterCriteria;
}

export namespace AgentListParams {
  /**
   * Filters for listing agents. All provided filters are connected with AND.
   */
  export interface FilterCriteria {
    channel?: FilterCriteria.Channel;

    /**
     * Filter by whether the agent is a transfer agent.
     */
    is_transfer_agent?: FilterCriteria.IsTransferAgent;

    /**
     * Case-insensitive substring search over agent name, plus substring search over
     * agent id.
     */
    query?: string;
  }

  export namespace FilterCriteria {
    export interface Channel {
      /**
       * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
       */
      op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

      type: 'string';

      value: 'voice' | 'chat';
    }

    /**
     * Filter by whether the agent is a transfer agent.
     */
    export interface IsTransferAgent {
      op: 'eq';

      type: 'boolean';

      value: boolean;
    }
  }
}

export interface AgentCreateVersionParams {
  /**
   * Existing version used as the base when creating a new draft.
   */
  base_version: number;
}

export interface AgentDeleteVersionParams {
  /**
   * Version to delete.
   */
  version: number;
}

export interface AgentListVersionsParams {
  /**
   * Maximum number of items to return.
   */
  limit?: number;

  /**
   * Pagination key for fetching the next page.
   */
  pagination_key?: string;

  /**
   * Sort order for results.
   */
  sort_order?: 'ascending' | 'descending';
}

export interface AgentPublishParams {
  version: number;

  version_description?: string;

  /**
   * Optional title of the agent version. Used for your own reference.
   */
  version_title?: string;
}

export interface AgentRepairParams {
  /**
   * Optional version of the agent to repair. Default to latest version. Published
   * versions are immutable and cannot be repaired.
   */
  version?: string | number;
}

export interface AgentUpdateRootParams {
  /**
   * Body param: Environment tags to add, change, or delete, keyed by tag name. Set a
   * tag to an object to add or change it, or to null to delete it. Tags you leave
   * out stay as they are. The prod and staging tags cannot be deleted. An agent can
   * have up to 10 tags. Tag names must be 1-20 characters, start with a lowercase
   * letter, use only lowercase letters, digits, underscores, or hyphens, and cannot
   * be "latest", "latest_published", or "v" followed only by digits, such as "v2".
   */
  tags?: AgentUpdateRootParams.Tags;

  /**
   * Header param: ETag from an earlier get-agent-root or update-agent-root response.
   * If the agent changed since then, the update returns 412 and changes nothing.
   */
  'If-Match'?: string;
}

export namespace AgentUpdateRootParams {
  /**
   * Environment tags to add, change, or delete, keyed by tag name. Set a tag to an
   * object to add or change it, or to null to delete it. Tags you leave out stay as
   * they are. The prod and staging tags cannot be deleted. An agent can have up to
   * 10 tags. Tag names must be 1-20 characters, start with a lowercase letter, use
   * only lowercase letters, digits, underscores, or hyphens, and cannot be "latest",
   * "latest_published", or "v" followed only by digits, such as "v2".
   */
  export interface Tags {
    prod?: Tags.Prod;

    staging?: Tags.Staging;

    [k: string]: Tags.AgentRootTagUpdate | unknown | Tags.Prod | undefined;
  }

  export namespace Tags {
    export interface Prod {
      /**
       * Dynamic variable values supplied when a call uses this tag. Replaces all of the
       * tag's current values. Set to null to remove them. If omitted, the tag keeps its
       * current values.
       */
      dynamic_variables?: { [key: string]: string } | null;

      /**
       * Version for the tag to point to. Set to null to make the tag follow the latest
       * version. If omitted, the tag keeps its current version.
       */
      version?: number | null;
    }

    export interface Staging {
      /**
       * Dynamic variable values supplied when a call uses this tag. Replaces all of the
       * tag's current values. Set to null to remove them. If omitted, the tag keeps its
       * current values.
       */
      dynamic_variables?: { [key: string]: string } | null;

      /**
       * Version for the tag to point to. Set to null to make the tag follow the latest
       * version. If omitted, the tag keeps its current version.
       */
      version?: number | null;
    }

    export interface AgentRootTagUpdate {
      /**
       * Dynamic variable values supplied when a call uses this tag. Replaces all of the
       * tag's current values. Set to null to remove them. If omitted, the tag keeps its
       * current values.
       */
      dynamic_variables?: { [key: string]: string } | null;

      /**
       * Version for the tag to point to. Set to null to make the tag follow the latest
       * version. If omitted, the tag keeps its current version.
       */
      version?: number | null;
    }
  }

  export interface AgentRootTagUpdate {
    /**
     * Dynamic variable values supplied when a call uses this tag. Replaces all of the
     * tag's current values. Set to null to remove them. If omitted, the tag keeps its
     * current values.
     */
    dynamic_variables?: { [key: string]: string } | null;

    /**
     * Version for the tag to point to. Set to null to make the tag follow the latest
     * version. If omitted, the tag keeps its current version.
     */
    version?: number | null;
  }
}

export declare namespace Agent {
  export {
    type AgentResponse as AgentResponse,
    type AgentRootResponse as AgentRootResponse,
    type AgentListResponse as AgentListResponse,
    type AgentCreateVersionResponse as AgentCreateVersionResponse,
    type AgentGetHandbookPresetsResponse as AgentGetHandbookPresetsResponse,
    type AgentListVersionsResponse as AgentListVersionsResponse,
    type AgentRepairResponse as AgentRepairResponse,
    type AgentCreateParams as AgentCreateParams,
    type AgentRetrieveParams as AgentRetrieveParams,
    type AgentUpdateParams as AgentUpdateParams,
    type AgentListParams as AgentListParams,
    type AgentCreateVersionParams as AgentCreateVersionParams,
    type AgentDeleteVersionParams as AgentDeleteVersionParams,
    type AgentListVersionsParams as AgentListVersionsParams,
    type AgentPublishParams as AgentPublishParams,
    type AgentRepairParams as AgentRepairParams,
    type AgentUpdateRootParams as AgentUpdateRootParams,
  };
}

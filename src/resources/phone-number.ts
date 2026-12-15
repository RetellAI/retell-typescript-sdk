// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class PhoneNumber extends APIResource {
  /**
   * Buy a new phone number from Retell and bind agents to it. To use a number from
   * your own carrier or SIP trunk, use import-phone-number instead.
   *
   * @example
   * ```ts
   * const phoneNumberResponse =
   *   await client.phoneNumber.create();
   * ```
   */
  create(body: PhoneNumberCreateParams, options?: RequestOptions): APIPromise<PhoneNumberResponse> {
    return this._client.post('/create-phone-number', { body, ...options });
  }

  /**
   * Retrieve details of a specific phone number
   *
   * @example
   * ```ts
   * const phoneNumberResponse =
   *   await client.phoneNumber.retrieve('+14157774444');
   * ```
   */
  retrieve(phoneNumber: string, options?: RequestOptions): APIPromise<PhoneNumberResponse> {
    return this._client.get(path`/get-phone-number/${phoneNumber}`, options);
  }

  /**
   * Update settings for a phone number, such as the agents bound to it for inbound
   * and outbound calls and SMS. SIP codec preferences apply only to custom phone
   * numbers.
   *
   * @example
   * ```ts
   * const phoneNumberResponse = await client.phoneNumber.update(
   *   '+14157774444',
   *   {
   *     inbound_agents: [
   *       {
   *         agent_id: 'oBeDLoLOeuAbiuaMFXRtDOLriTJ5tSxD',
   *         agent_version: 1,
   *         weight: 1,
   *       },
   *     ],
   *     nickname: 'Frontdesk Number',
   *     outbound_agents: [
   *       {
   *         agent_id: 'oBeDLoLOeuAbiuaMFXRtDOLriTJ5tSxD',
   *         agent_version: 1,
   *         weight: 1,
   *       },
   *     ],
   *   },
   * );
   * ```
   */
  update(
    phoneNumber: string,
    body: PhoneNumberUpdateParams,
    options?: RequestOptions,
  ): APIPromise<PhoneNumberResponse> {
    return this._client.patch(path`/update-phone-number/${phoneNumber}`, { body, ...options });
  }

  /**
   * List phone numbers with pagination
   *
   * @example
   * ```ts
   * const phoneNumbers = await client.phoneNumber.list();
   * ```
   */
  list(
    query: PhoneNumberListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<PhoneNumberListResponse> {
    return this._client.get('/v2/list-phone-numbers', { query, ...options });
  }

  /**
   * Delete an existing phone number. A number bought from Retell is released back to
   * its carrier, and you may not be able to buy it again.
   *
   * @example
   * ```ts
   * await client.phoneNumber.delete('+14157774444');
   * ```
   */
  delete(phoneNumber: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/delete-phone-number/${phoneNumber}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Import a phone number you own from custom telephony (SIP trunk) and bind agents
   * to it. To buy a number from Retell, use create-phone-number instead.
   *
   * @example
   * ```ts
   * const phoneNumberResponse = await client.phoneNumber.import(
   *   {
   *     phone_number: '+14157774444',
   *     termination_uri: 'someuri.pstn.twilio.com',
   *   },
   * );
   * ```
   */
  import(body: PhoneNumberImportParams, options?: RequestOptions): APIPromise<PhoneNumberResponse> {
    return this._client.post('/import-phone-number', { body, ...options });
  }

  /**
   * List phone numbers with filters and pagination.
   *
   * @example
   * ```ts
   * const response = await client.phoneNumber.search();
   * ```
   */
  search(
    params: PhoneNumberSearchParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<PhoneNumberSearchResponse> {
    const { limit, pagination_key, sort_order, ...body } = params ?? {};
    return this._client.post('/v2/list-phone-numbers', {
      query: { limit, pagination_key, sort_order },
      body,
      ...options,
    });
  }
}

export interface PhoneNumberResponse {
  /**
   * Whether the number has a custom SMS configuration.
   */
  custom_sms_enabled: boolean;

  /**
   * Last modification timestamp (milliseconds since epoch). Either the time of last
   * update or creation if no updates available.
   */
  last_modification_timestamp: number;

  /**
   * E.164 format of the number (+country code, then number with no space, no special
   * characters), used as the unique identifier for phone number APIs.
   */
  phone_number: string;

  /**
   * Type of the phone number.
   */
  phone_number_type: 'retell-twilio' | 'retell-telnyx' | 'retell-bandwidth' | 'custom';

  /**
   * List of ISO 3166-1 alpha-2 country codes from which inbound calls are allowed.
   * If not set or empty, calls from all countries are allowed.
   */
  allowed_inbound_country_list?: Array<string> | null;

  /**
   * List of ISO 3166-1 alpha-2 country codes to which outbound calls are allowed. If
   * not set or empty, calls to all countries are allowed.
   */
  allowed_outbound_country_list?: Array<string> | null;

  /**
   * Area code of the number to obtain. Format is a 3 digit integer. Currently only
   * supports US area code.
   */
  area_code?: number;

  /**
   * When inbound call concurrency is reached and a slot does not free up after
   * extended ringing, the call will fall back to this number. Can be either a Retell
   * phone number or an external number. Cannot be the same as this phone number, and
   * cannot be a number that already has its own fallback configured (prevents nested
   * forwarding).
   */
  fallback_number?: string | null;

  /**
   * Inbound agents to bind to the number with weights. If set and non-empty, one
   * agent will be picked randomly for each inbound call, with probability
   * proportional to the weight. Total weights must add up to 1.
   */
  inbound_agents?: Array<PhoneNumberResponse.InboundAgent> | null;

  /**
   * Whether inbound fallback is enabled for this phone number. When enabled, inbound
   * calls are transferred to the fallback number.
   */
  inbound_fallback_enabled?: boolean;

  /**
   * Inbound SMS agents to bind to the number with weights. If set and non-empty, one
   * agent will be picked randomly for each inbound SMS, with probability
   * proportional to the weight. Total weights must add up to 1.
   */
  inbound_sms_agents?: Array<PhoneNumberResponse.InboundSMSAgent> | null;

  /**
   * If set, Retell will send a webhook for inbound SMS, where you can override the
   * agent ID, set dynamic variables, reject the SMS, and configure other fields
   * specific to that chat. Includes chat_inbound.chat_id for deduplication across
   * HTTP retries. Early setup failures may not create a chat history record.
   */
  inbound_sms_webhook_url?: string | null;

  /**
   * If set, Retell will send a webhook for inbound calls, where you can override the
   * agent ID, set dynamic variables, reject the call, and configure other fields
   * specific to that call. Includes call_inbound.call_id for deduplication across
   * HTTP retries. Early setup failures may not create a call history record.
   */
  inbound_webhook_url?: string | null;

  /**
   * Nickname of the number. This is for your reference only.
   */
  nickname?: string | null;

  /**
   * Outbound agents to bind to the number with weights. If set and non-empty, one
   * agent will be picked randomly for each outbound call, with probability
   * proportional to the weight. Total weights must add up to 1.
   */
  outbound_agents?: Array<PhoneNumberResponse.OutboundAgent> | null;

  /**
   * Outbound SMS agents to bind to the number with weights. If set and non-empty,
   * one agent will be picked randomly for each outbound SMS, with probability
   * proportional to the weight. Total weights must add up to 1.
   */
  outbound_sms_agents?: Array<PhoneNumberResponse.OutboundSMSAgent> | null;

  /**
   * Pretty printed phone number, provided for your reference.
   */
  phone_number_pretty?: string;

  sip_outbound_trunk_config?: PhoneNumberResponse.SipOutboundTrunkConfig | null;

  /**
   * Whether the number can send SMS, through a custom SMS configuration or an
   * approved A2P application. Returned only by `GET` and `POST`
   * `/v2/list-phone-numbers`.
   */
  sms_enabled?: boolean;

  /**
   * Whether this number is enrolled in daily spam testing.
   */
  spam_check_enabled?: boolean;

  /**
   * Latest spam test result for this number. Absent until the first vendor result
   * arrives.
   */
  spam_status?: 'clean' | 'spam';
}

export namespace PhoneNumberResponse {
  export interface InboundAgent {
    /**
     * Id of the agent to bind. Voice agents go in `inbound_agents` and
     * `outbound_agents`, chat agents in `inbound_sms_agents` and
     * `outbound_sms_agents`.
     */
    agent_id: string;

    /**
     * The weight of the agent. When used in a list of agents, the total weights must
     * add up to 1.
     */
    weight: number;

    /**
     * Agent version reference. Supports a numeric version (for example 3) or a
     * tag/environment name (for example "prod"). The string "latest" resolves to the
     * most recently created version (the largest version number), and
     * "latest_published" resolves to the most recently published version. When a tag
     * is provided, resolution uses that exact tag assignment (including its dynamic
     * variables). If the tag exists but is currently unassigned, it resolves to
     * latest. When a numeric version, latest, or latest_published is provided,
     * resolution applies dynamic variables from the preferred tag for that resolved
     * version (most recently assigned), if any.
     */
    agent_version?: string | number;
  }

  export interface InboundSMSAgent {
    /**
     * Id of the agent to bind. Voice agents go in `inbound_agents` and
     * `outbound_agents`, chat agents in `inbound_sms_agents` and
     * `outbound_sms_agents`.
     */
    agent_id: string;

    /**
     * The weight of the agent. When used in a list of agents, the total weights must
     * add up to 1.
     */
    weight: number;

    /**
     * Agent version reference. Supports a numeric version (for example 3) or a
     * tag/environment name (for example "prod"). The string "latest" resolves to the
     * most recently created version (the largest version number), and
     * "latest_published" resolves to the most recently published version. When a tag
     * is provided, resolution uses that exact tag assignment (including its dynamic
     * variables). If the tag exists but is currently unassigned, it resolves to
     * latest. When a numeric version, latest, or latest_published is provided,
     * resolution applies dynamic variables from the preferred tag for that resolved
     * version (most recently assigned), if any.
     */
    agent_version?: string | number;
  }

  export interface OutboundAgent {
    /**
     * Id of the agent to bind. Voice agents go in `inbound_agents` and
     * `outbound_agents`, chat agents in `inbound_sms_agents` and
     * `outbound_sms_agents`.
     */
    agent_id: string;

    /**
     * The weight of the agent. When used in a list of agents, the total weights must
     * add up to 1.
     */
    weight: number;

    /**
     * Agent version reference. Supports a numeric version (for example 3) or a
     * tag/environment name (for example "prod"). The string "latest" resolves to the
     * most recently created version (the largest version number), and
     * "latest_published" resolves to the most recently published version. When a tag
     * is provided, resolution uses that exact tag assignment (including its dynamic
     * variables). If the tag exists but is currently unassigned, it resolves to
     * latest. When a numeric version, latest, or latest_published is provided,
     * resolution applies dynamic variables from the preferred tag for that resolved
     * version (most recently assigned), if any.
     */
    agent_version?: string | number;
  }

  export interface OutboundSMSAgent {
    /**
     * Id of the agent to bind. Voice agents go in `inbound_agents` and
     * `outbound_agents`, chat agents in `inbound_sms_agents` and
     * `outbound_sms_agents`.
     */
    agent_id: string;

    /**
     * The weight of the agent. When used in a list of agents, the total weights must
     * add up to 1.
     */
    weight: number;

    /**
     * Agent version reference. Supports a numeric version (for example 3) or a
     * tag/environment name (for example "prod"). The string "latest" resolves to the
     * most recently created version (the largest version number), and
     * "latest_published" resolves to the most recently published version. When a tag
     * is provided, resolution uses that exact tag assignment (including its dynamic
     * variables). If the tag exists but is currently unassigned, it resolves to
     * latest. When a numeric version, latest, or latest_published is provided,
     * resolution applies dynamic variables from the preferred tag for that resolved
     * version (most recently assigned), if any.
     */
    agent_version?: string | number;
  }

  export interface SipOutboundTrunkConfig {
    /**
     * The username used for authenticating the SIP trunk for the phone number.
     */
    auth_username?: string | null;

    /**
     * SIP codec preferences for custom phone numbers and enterprise Bandwidth phone
     * numbers, used for inbound and outbound gateway calls. Include AMR-WB first to
     * prefer HD Voice, with standard codecs after it for fallback. Retell-managed
     * Twilio and Telnyx phone numbers do not support this setting. An empty list uses
     * the gateway's default codecs. Codec names are extensible and are not limited to
     * the examples.
     */
    codecs?: Array<string>;

    /**
     * The termination URI for the SIP trunk for the phone number.
     */
    termination_uri?: string | null;

    /**
     * Outbound transport protocol for the SIP trunk for the phone number. Valid values
     * are "TLS", "TCP" and "UDP". Default is "TCP".
     */
    transport?: string | null;
  }
}

export interface PhoneNumberListResponse {
  /**
   * Whether more results are available.
   */
  has_more: boolean;

  items: Array<PhoneNumberResponse>;

  /**
   * Pagination key for the next page.
   */
  pagination_key?: string;
}

export interface PhoneNumberSearchResponse {
  /**
   * Whether more results are available.
   */
  has_more: boolean;

  items: Array<PhoneNumberResponse>;

  /**
   * Pagination key for the next page.
   */
  pagination_key?: string;
}

export interface PhoneNumberCreateParams {
  /**
   * List of ISO 3166-1 alpha-2 country codes from which inbound calls are allowed.
   * If not set or empty, calls from all countries are allowed.
   */
  allowed_inbound_country_list?: Array<string> | null;

  /**
   * List of ISO 3166-1 alpha-2 country codes to which outbound calls are allowed. If
   * not set or empty, calls to all countries are allowed.
   */
  allowed_outbound_country_list?: Array<string> | null;

  /**
   * Area code of the number to obtain. Format is a 3 digit integer. Currently only
   * supports US area code.
   */
  area_code?: number;

  /**
   * The ISO 3166-1 alpha-2 country code of the number you are trying to purchase. If
   * left empty, will default to "US".
   */
  country_code?: 'US' | 'CA';

  /**
   * When inbound call concurrency is reached and a slot does not free up after
   * extended ringing, the call will fall back to this number. Can be either a Retell
   * phone number or an external number. Cannot be the same as this phone number, and
   * cannot be a number that already has its own fallback configured (prevents nested
   * forwarding).
   */
  fallback_number?: string | null;

  /**
   * Inbound agents to bind to the number with weights. If set and non-empty, one
   * agent will be picked randomly for each inbound call, with probability
   * proportional to the weight. Total weights must add up to 1.
   */
  inbound_agents?: Array<PhoneNumberCreateParams.InboundAgent> | null;

  /**
   * If set, Retell will send a webhook for inbound calls, where you can override the
   * agent ID, set dynamic variables, reject the call, and configure other fields
   * specific to that call. Includes call_inbound.call_id for deduplication across
   * HTTP retries. Early setup failures may not create a call history record.
   */
  inbound_webhook_url?: string | null;

  /**
   * Nickname of the number. This is for your reference only.
   */
  nickname?: string;

  /**
   * The provider to purchase the phone number from. Default to twilio. Bandwidth
   * numbers only support UDP transport.
   */
  number_provider?: 'twilio' | 'telnyx' | 'bandwidth';

  /**
   * Outbound agents to bind to the number with weights. If set and non-empty, one
   * agent will be picked randomly for each outbound call, with probability
   * proportional to the weight. Total weights must add up to 1.
   */
  outbound_agents?: Array<PhoneNumberCreateParams.OutboundAgent> | null;

  /**
   * The number you are trying to purchase in E.164 format of the number (+country
   * code then number with no space and no special characters).
   */
  phone_number?: string;

  /**
   * Whether to purchase a toll-free number. Toll-free numbers incur higher costs.
   */
  toll_free?: boolean;

  /**
   * Outbound transport protocol to use for the phone number. Valid values are "TLS",
   * "TCP" and "UDP". Default is "TCP". For managed Twilio numbers, "TLS" enables TLS
   * signaling and SRTP media in both directions. Telnyx numbers support "TCP" and
   * "UDP". Bandwidth numbers only support "UDP".
   */
  transport?: string | null;
}

export namespace PhoneNumberCreateParams {
  export interface InboundAgent {
    /**
     * Id of the agent to bind. Voice agents go in `inbound_agents` and
     * `outbound_agents`, chat agents in `inbound_sms_agents` and
     * `outbound_sms_agents`.
     */
    agent_id: string;

    /**
     * The weight of the agent. When used in a list of agents, the total weights must
     * add up to 1.
     */
    weight: number;

    /**
     * Agent version reference. Supports a numeric version (for example 3) or a
     * tag/environment name (for example "prod"). The string "latest" resolves to the
     * most recently created version (the largest version number), and
     * "latest_published" resolves to the most recently published version. When a tag
     * is provided, resolution uses that exact tag assignment (including its dynamic
     * variables). If the tag exists but is currently unassigned, it resolves to
     * latest. When a numeric version, latest, or latest_published is provided,
     * resolution applies dynamic variables from the preferred tag for that resolved
     * version (most recently assigned), if any.
     */
    agent_version?: string | number;
  }

  export interface OutboundAgent {
    /**
     * Id of the agent to bind. Voice agents go in `inbound_agents` and
     * `outbound_agents`, chat agents in `inbound_sms_agents` and
     * `outbound_sms_agents`.
     */
    agent_id: string;

    /**
     * The weight of the agent. When used in a list of agents, the total weights must
     * add up to 1.
     */
    weight: number;

    /**
     * Agent version reference. Supports a numeric version (for example 3) or a
     * tag/environment name (for example "prod"). The string "latest" resolves to the
     * most recently created version (the largest version number), and
     * "latest_published" resolves to the most recently published version. When a tag
     * is provided, resolution uses that exact tag assignment (including its dynamic
     * variables). If the tag exists but is currently unassigned, it resolves to
     * latest. When a numeric version, latest, or latest_published is provided,
     * resolution applies dynamic variables from the preferred tag for that resolved
     * version (most recently assigned), if any.
     */
    agent_version?: string | number;
  }
}

export interface PhoneNumberUpdateParams {
  /**
   * List of ISO 3166-1 alpha-2 country codes from which inbound calls are allowed.
   * If not set or empty, calls from all countries are allowed.
   */
  allowed_inbound_country_list?: Array<string> | null;

  /**
   * List of ISO 3166-1 alpha-2 country codes to which outbound calls are allowed. If
   * not set or empty, calls to all countries are allowed.
   */
  allowed_outbound_country_list?: Array<string> | null;

  /**
   * The password used for authentication for the SIP trunk to update for the phone
   * number.
   */
  auth_password?: string;

  /**
   * The username used for authentication for the SIP trunk to update for the phone
   * number.
   */
  auth_username?: string;

  /**
   * SIP codec preferences for custom phone numbers and enterprise Bandwidth phone
   * numbers, used for inbound and outbound gateway calls. Include AMR-WB first to
   * prefer HD Voice, with standard codecs after it for fallback. Retell-managed
   * Twilio and Telnyx phone numbers do not support this setting. An empty list uses
   * the gateway's default codecs. Codec names are extensible and are not limited to
   * the examples.
   */
  codecs?: Array<string>;

  /**
   * When inbound call concurrency is reached and a slot does not free up after
   * extended ringing, the call will fall back to this number. Can be either a Retell
   * phone number or an external number. Set to null to remove. Cannot be the same as
   * this phone number, and cannot be a number that already has its own fallback
   * configured (prevents nested forwarding).
   */
  fallback_number?: string | null;

  /**
   * Inbound agents to bind to the number with weights. If set and non-empty, one
   * agent will be picked randomly for each inbound call, with probability
   * proportional to the weight. Total weights must add up to 1.
   */
  inbound_agents?: Array<PhoneNumberUpdateParams.InboundAgent> | null;

  /**
   * Whether to enable inbound fallback for this phone number. When enabled, inbound
   * calls are transferred to the fallback number. Requires fallback_number to be
   * set.
   */
  inbound_fallback_enabled?: boolean;

  /**
   * Inbound SMS agents to bind to the number with weights. If set and non-empty, one
   * agent will be picked randomly for each inbound SMS, with probability
   * proportional to the weight. Total weights must add up to 1.
   */
  inbound_sms_agents?: Array<PhoneNumberUpdateParams.InboundSMSAgent> | null;

  /**
   * If set, Retell will send a webhook for inbound SMS, where you can override the
   * agent ID, set dynamic variables, reject the SMS, and configure other fields
   * specific to that chat. Includes chat_inbound.chat_id for deduplication across
   * HTTP retries. Early setup failures may not create a chat history record.
   */
  inbound_sms_webhook_url?: string | null;

  /**
   * If set, Retell will send a webhook for inbound calls, where you can override the
   * agent ID, set dynamic variables, reject the call, and configure other fields
   * specific to that call. Includes call_inbound.call_id for deduplication across
   * HTTP retries. Early setup failures may not create a call history record.
   */
  inbound_webhook_url?: string | null;

  /**
   * Nickname of the number. This is for your reference only.
   */
  nickname?: string | null;

  /**
   * Outbound agents to bind to the number with weights. If set and non-empty, one
   * agent will be picked randomly for each outbound call, with probability
   * proportional to the weight. Total weights must add up to 1.
   */
  outbound_agents?: Array<PhoneNumberUpdateParams.OutboundAgent> | null;

  /**
   * Outbound SMS agents to bind to the number with weights. If set and non-empty,
   * one agent will be picked randomly for each outbound SMS, with probability
   * proportional to the weight. Total weights must add up to 1.
   */
  outbound_sms_agents?: Array<PhoneNumberUpdateParams.OutboundSMSAgent> | null;

  /**
   * The termination uri to update for the phone number. This is used for outbound
   * calls.
   */
  termination_uri?: string;

  /**
   * Outbound transport protocol to update for the phone number. Valid values are
   * "TLS", "TCP" and "UDP". Default is "TCP". For managed Twilio numbers, selecting
   * "TLS" moves this number to a secure trunk for inbound and outbound calls.
   * Selecting "TCP" or "UDP" moves it back to the default trunk.
   */
  transport?: string | null;
}

export namespace PhoneNumberUpdateParams {
  export interface InboundAgent {
    /**
     * Id of the agent to bind. Voice agents go in `inbound_agents` and
     * `outbound_agents`, chat agents in `inbound_sms_agents` and
     * `outbound_sms_agents`.
     */
    agent_id: string;

    /**
     * The weight of the agent. When used in a list of agents, the total weights must
     * add up to 1.
     */
    weight: number;

    /**
     * Agent version reference. Supports a numeric version (for example 3) or a
     * tag/environment name (for example "prod"). The string "latest" resolves to the
     * most recently created version (the largest version number), and
     * "latest_published" resolves to the most recently published version. When a tag
     * is provided, resolution uses that exact tag assignment (including its dynamic
     * variables). If the tag exists but is currently unassigned, it resolves to
     * latest. When a numeric version, latest, or latest_published is provided,
     * resolution applies dynamic variables from the preferred tag for that resolved
     * version (most recently assigned), if any.
     */
    agent_version?: string | number;
  }

  export interface InboundSMSAgent {
    /**
     * Id of the agent to bind. Voice agents go in `inbound_agents` and
     * `outbound_agents`, chat agents in `inbound_sms_agents` and
     * `outbound_sms_agents`.
     */
    agent_id: string;

    /**
     * The weight of the agent. When used in a list of agents, the total weights must
     * add up to 1.
     */
    weight: number;

    /**
     * Agent version reference. Supports a numeric version (for example 3) or a
     * tag/environment name (for example "prod"). The string "latest" resolves to the
     * most recently created version (the largest version number), and
     * "latest_published" resolves to the most recently published version. When a tag
     * is provided, resolution uses that exact tag assignment (including its dynamic
     * variables). If the tag exists but is currently unassigned, it resolves to
     * latest. When a numeric version, latest, or latest_published is provided,
     * resolution applies dynamic variables from the preferred tag for that resolved
     * version (most recently assigned), if any.
     */
    agent_version?: string | number;
  }

  export interface OutboundAgent {
    /**
     * Id of the agent to bind. Voice agents go in `inbound_agents` and
     * `outbound_agents`, chat agents in `inbound_sms_agents` and
     * `outbound_sms_agents`.
     */
    agent_id: string;

    /**
     * The weight of the agent. When used in a list of agents, the total weights must
     * add up to 1.
     */
    weight: number;

    /**
     * Agent version reference. Supports a numeric version (for example 3) or a
     * tag/environment name (for example "prod"). The string "latest" resolves to the
     * most recently created version (the largest version number), and
     * "latest_published" resolves to the most recently published version. When a tag
     * is provided, resolution uses that exact tag assignment (including its dynamic
     * variables). If the tag exists but is currently unassigned, it resolves to
     * latest. When a numeric version, latest, or latest_published is provided,
     * resolution applies dynamic variables from the preferred tag for that resolved
     * version (most recently assigned), if any.
     */
    agent_version?: string | number;
  }

  export interface OutboundSMSAgent {
    /**
     * Id of the agent to bind. Voice agents go in `inbound_agents` and
     * `outbound_agents`, chat agents in `inbound_sms_agents` and
     * `outbound_sms_agents`.
     */
    agent_id: string;

    /**
     * The weight of the agent. When used in a list of agents, the total weights must
     * add up to 1.
     */
    weight: number;

    /**
     * Agent version reference. Supports a numeric version (for example 3) or a
     * tag/environment name (for example "prod"). The string "latest" resolves to the
     * most recently created version (the largest version number), and
     * "latest_published" resolves to the most recently published version. When a tag
     * is provided, resolution uses that exact tag assignment (including its dynamic
     * variables). If the tag exists but is currently unassigned, it resolves to
     * latest. When a numeric version, latest, or latest_published is provided,
     * resolution applies dynamic variables from the preferred tag for that resolved
     * version (most recently assigned), if any.
     */
    agent_version?: string | number;
  }
}

export interface PhoneNumberListParams {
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

export interface PhoneNumberImportParams {
  /**
   * The number you are trying to import in E.164 format of the number (+country
   * code, then number with no space, no special characters), used as the unique
   * identifier for phone number APIs.
   */
  phone_number: string;

  /**
   * The termination uri to uniquely identify your elastic SIP trunk. This is used
   * for outbound calls. For Twilio elastic SIP trunks it always end with
   * ".pstn.twilio.com".
   */
  termination_uri: string;

  /**
   * List of ISO 3166-1 alpha-2 country codes from which inbound calls are allowed.
   * If not set or empty, calls from all countries are allowed.
   */
  allowed_inbound_country_list?: Array<string> | null;

  /**
   * List of ISO 3166-1 alpha-2 country codes to which outbound calls are allowed. If
   * not set or empty, calls to all countries are allowed.
   */
  allowed_outbound_country_list?: Array<string> | null;

  /**
   * SIP codec preferences for custom phone numbers and enterprise Bandwidth phone
   * numbers, used for inbound and outbound gateway calls. Include AMR-WB first to
   * prefer HD Voice, with standard codecs after it for fallback. Retell-managed
   * Twilio and Telnyx phone numbers do not support this setting. An empty list uses
   * the gateway's default codecs. Codec names are extensible and are not limited to
   * the examples.
   */
  codecs?: Array<string>;

  /**
   * If true, E.164 validation for phone_number is skipped. This is useful for
   * internal pseudo numbers when using custom telephony. If omitted, default is
   * true. Must be a boolean literal; string values like "true" or "false" are
   * invalid.
   */
  ignore_e164_validation?: boolean;

  /**
   * Inbound agents to bind to the number with weights. If set and non-empty, one
   * agent will be picked randomly for each inbound call, with probability
   * proportional to the weight. Total weights must add up to 1.
   */
  inbound_agents?: Array<PhoneNumberImportParams.InboundAgent> | null;

  /**
   * If set, Retell will send a webhook for inbound calls, where you can override the
   * agent ID, set dynamic variables, reject the call, and configure other fields
   * specific to that call. Includes call_inbound.call_id for deduplication across
   * HTTP retries. Early setup failures may not create a call history record.
   */
  inbound_webhook_url?: string | null;

  /**
   * Nickname of the number. This is for your reference only.
   */
  nickname?: string;

  /**
   * Outbound agents to bind to the number with weights. If set and non-empty, one
   * agent will be picked randomly for each outbound call, with probability
   * proportional to the weight. Total weights must add up to 1.
   */
  outbound_agents?: Array<PhoneNumberImportParams.OutboundAgent> | null;

  /**
   * The password used for authentication for the SIP trunk.
   */
  sip_trunk_auth_password?: string;

  /**
   * The username used for authentication for the SIP trunk.
   */
  sip_trunk_auth_username?: string;

  /**
   * Outbound transport protocol to update for the phone number. Valid values are
   * "TLS", "TCP" and "UDP". Default is "TCP".
   */
  transport?: string | null;
}

export namespace PhoneNumberImportParams {
  export interface InboundAgent {
    /**
     * Id of the agent to bind. Voice agents go in `inbound_agents` and
     * `outbound_agents`, chat agents in `inbound_sms_agents` and
     * `outbound_sms_agents`.
     */
    agent_id: string;

    /**
     * The weight of the agent. When used in a list of agents, the total weights must
     * add up to 1.
     */
    weight: number;

    /**
     * Agent version reference. Supports a numeric version (for example 3) or a
     * tag/environment name (for example "prod"). The string "latest" resolves to the
     * most recently created version (the largest version number), and
     * "latest_published" resolves to the most recently published version. When a tag
     * is provided, resolution uses that exact tag assignment (including its dynamic
     * variables). If the tag exists but is currently unassigned, it resolves to
     * latest. When a numeric version, latest, or latest_published is provided,
     * resolution applies dynamic variables from the preferred tag for that resolved
     * version (most recently assigned), if any.
     */
    agent_version?: string | number;
  }

  export interface OutboundAgent {
    /**
     * Id of the agent to bind. Voice agents go in `inbound_agents` and
     * `outbound_agents`, chat agents in `inbound_sms_agents` and
     * `outbound_sms_agents`.
     */
    agent_id: string;

    /**
     * The weight of the agent. When used in a list of agents, the total weights must
     * add up to 1.
     */
    weight: number;

    /**
     * Agent version reference. Supports a numeric version (for example 3) or a
     * tag/environment name (for example "prod"). The string "latest" resolves to the
     * most recently created version (the largest version number), and
     * "latest_published" resolves to the most recently published version. When a tag
     * is provided, resolution uses that exact tag assignment (including its dynamic
     * variables). If the tag exists but is currently unassigned, it resolves to
     * latest. When a numeric version, latest, or latest_published is provided,
     * resolution applies dynamic variables from the preferred tag for that resolved
     * version (most recently assigned), if any.
     */
    agent_version?: string | number;
  }
}

export interface PhoneNumberSearchParams {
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
   * Body param: Filters for listing phone numbers. All provided filters are
   * connected with AND.
   */
  filter_criteria?: PhoneNumberSearchParams.FilterCriteria;
}

export namespace PhoneNumberSearchParams {
  /**
   * Filters for listing phone numbers. All provided filters are connected with AND.
   */
  export interface FilterCriteria {
    /**
     * Matches numbers that have an active branded call registration.
     */
    branded_call?: FilterCriteria.BrandedCall;

    /**
     * Agent version tags, such as `production`. Without `inbound_agents`, matches
     * numbers whose inbound agent is bound through one of these tags.
     */
    inbound_agent_tags?: FilterCriteria.InboundAgentTags;

    /**
     * Matches numbers with any listed agent among their inbound agents. For an agent
     * with `version`, a number matches when it is bound to a listed version or to a
     * tag in `inbound_agent_tags`.
     */
    inbound_agents?: Array<FilterCriteria.InboundAgent>;

    /**
     * Agent version tags, such as `production`. Without `outbound_agents`, matches
     * numbers whose outbound agent is bound through one of these tags.
     */
    outbound_agent_tags?: FilterCriteria.OutboundAgentTags;

    /**
     * Matches numbers with any listed agent among their outbound agents. For an agent
     * with `version`, a number matches when it is bound to a listed version or to a
     * tag in `outbound_agent_tags`.
     */
    outbound_agents?: Array<FilterCriteria.OutboundAgent>;

    phone_number_type?: FilterCriteria.PhoneNumberType;

    /**
     * Substring match against the phone number, pretty phone number, or nickname. The
     * nickname match ignores case.
     */
    query?: string;

    /**
     * Matches numbers that have a custom SMS configuration or an approved A2P
     * application.
     */
    sms?: FilterCriteria.SMS;

    spam_status?: FilterCriteria.SpamStatus;

    /**
     * Matches numbers that have an active phone verification.
     */
    verified_number?: FilterCriteria.VerifiedNumber;
  }

  export namespace FilterCriteria {
    /**
     * Matches numbers that have an active branded call registration.
     */
    export interface BrandedCall {
      op: 'eq';

      type: 'boolean';

      value: true;
    }

    /**
     * Agent version tags, such as `production`. Without `inbound_agents`, matches
     * numbers whose inbound agent is bound through one of these tags.
     */
    export interface InboundAgentTags {
      /**
       * in: value is one of the listed values
       */
      op: 'in';

      type: 'enum';

      value: Array<string>;
    }

    export interface InboundAgent {
      agent_id: string;

      version?: Array<number>;
    }

    /**
     * Agent version tags, such as `production`. Without `outbound_agents`, matches
     * numbers whose outbound agent is bound through one of these tags.
     */
    export interface OutboundAgentTags {
      /**
       * in: value is one of the listed values
       */
      op: 'in';

      type: 'enum';

      value: Array<string>;
    }

    export interface OutboundAgent {
      agent_id: string;

      version?: Array<number>;
    }

    export interface PhoneNumberType {
      /**
       * in: value is one of the listed values
       */
      op: 'in';

      type: 'enum';

      value: Array<'retell-twilio' | 'retell-telnyx' | 'retell-bandwidth' | 'custom'>;
    }

    /**
     * Matches numbers that have a custom SMS configuration or an approved A2P
     * application.
     */
    export interface SMS {
      op: 'eq';

      type: 'boolean';

      value: true;
    }

    export interface SpamStatus {
      /**
       * in: value is one of the listed values
       */
      op: 'in';

      type: 'enum';

      value: Array<'clean' | 'spam' | 'unknown' | 'not_enrolled'>;
    }

    /**
     * Matches numbers that have an active phone verification.
     */
    export interface VerifiedNumber {
      op: 'eq';

      type: 'boolean';

      value: true;
    }
  }
}

export declare namespace PhoneNumber {
  export {
    type PhoneNumberResponse as PhoneNumberResponse,
    type PhoneNumberListResponse as PhoneNumberListResponse,
    type PhoneNumberSearchResponse as PhoneNumberSearchResponse,
    type PhoneNumberCreateParams as PhoneNumberCreateParams,
    type PhoneNumberUpdateParams as PhoneNumberUpdateParams,
    type PhoneNumberListParams as PhoneNumberListParams,
    type PhoneNumberImportParams as PhoneNumberImportParams,
    type PhoneNumberSearchParams as PhoneNumberSearchParams,
  };
}

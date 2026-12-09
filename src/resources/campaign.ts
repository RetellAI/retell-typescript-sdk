// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { type Uploadable } from '../core/uploads';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { multipartFormRequestOptions } from '../internal/uploads';
import { path } from '../internal/utils/path';

export class Campaign extends APIResource {
  /**
   * Create an outbound campaign that calls or texts contacts through a sequence of
   * steps. Without schedule_type it is only a draft and places no calls until
   * launch-campaign launches it. For a one-off list of calls use create-batch-call.
   * The campaign uses the sequence the request carries, or the default sequence when
   * it carries none. With schedule_type it is created launching, as launch-campaign
   * would leave it, and becomes running or scheduled once its contacts have enrolled
   * asynchronously; the request then needs everything a launch needs, such as
   * contact_source, a sequence whose every node has an outbound_agent (the default
   * sequence has none), and number_config's number_pool and number_rotation_mode,
   * and fails with 422 when the campaign is not ready to launch.
   *
   * @example
   * ```ts
   * const campaign = await client.campaign.create();
   * ```
   */
  create(body: CampaignCreateParams, options?: RequestOptions): APIPromise<CampaignCreateResponse> {
    return this._client.post('/create-campaign', { body, ...options });
  }

  /**
   * Edit a campaign's configuration. Never changes status - use launch-campaign,
   * pause-campaign, resume-campaign or stop-campaign for that. A draft is fully
   * editable; a launching campaign returns 409 until its launch finishes; once
   * launched only name and number_config's number_pool, number_auto_fill_config,
   * max_concurrency and max_cps_by_provider remain editable; a stopped or completed
   * campaign accepts only name.
   */
  update(
    campaignID: string,
    body: CampaignUpdateParams,
    options?: RequestOptions,
  ): APIPromise<CampaignUpdateResponse> {
    return this._client.patch(path`/update-campaign/${campaignID}`, { body, ...options });
  }

  /**
   * List campaigns in the organization, most recently modified first.
   */
  list(
    body: CampaignListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CampaignListResponse> {
    return this._client.post('/list-campaign', { body, ...options });
  }

  /**
   * Delete a campaign. A campaign that is currently launching, scheduled, running or
   * paused must be stopped first; deleting it directly returns 409.
   */
  delete(campaignID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/delete-campaign/${campaignID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Copy a campaign's settings into a new draft named "Duplicated from
   * <source name>". Everything runtime - status, schedule, stats and enrolled
   * contacts - starts over, which is what makes duplicating the way to re-run a
   * stopped or completed campaign. The copy of a campaign launched from a CSV
   * enrolls the same contacts without the CSV's per-row variables and metadata,
   * which are not stored on the contact.
   */
  duplicate(
    campaignID: string,
    body: CampaignDuplicateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CampaignDuplicateResponse> {
    return this._client.post(path`/duplicate-campaign/${campaignID}`, { body, ...options });
  }

  /**
   * Retrieve details of a campaign
   */
  get(campaignID: string, options?: RequestOptions): APIPromise<CampaignGetResponse> {
    return this._client.get(path`/get-campaign/${campaignID}`, options);
  }

  /**
   * Launch a campaign, either immediately or at a future time. This is the only way
   * out of draft. Returns 422 if the draft is not ready. The campaign becomes
   * launching while enrollment runs asynchronously, then running or scheduled. While
   * launching it can be stopped, which ends enrollment, but not edited, paused or
   * deleted. Poll get-campaign until the status moves on.
   *
   * @example
   * ```ts
   * const response = await client.campaign.launch(
   *   'campaign_id',
   * );
   * ```
   */
  launch(
    campaignID: string,
    body: CampaignLaunchParams,
    options?: RequestOptions,
  ): APIPromise<CampaignLaunchResponse> {
    return this._client.post(path`/launch-campaign/${campaignID}`, { body, ...options });
  }

  /**
   * Pause a campaign. No new dials are placed and in-flight calls finish naturally.
   * Pausing a scheduled campaign freezes its armed launch until it is resumed. A
   * launching campaign cannot be paused; stop it, or wait for its launch to end.
   */
  pause(campaignID: string, options?: RequestOptions): APIPromise<CampaignPauseResponse> {
    return this._client.post(path`/pause-campaign/${campaignID}`, options);
  }

  /**
   * Buys the numbers in number_auto_fill_config from number_provider and adds them
   * to number_pool. Best effort, with no fallback to another provider. An entry the
   * provider does not sell is skipped; Telnyx sells only US numbers and no toll-free
   * numbers.
   */
  purchaseNumbers(
    campaignID: string,
    body: CampaignPurchaseNumbersParams,
    options?: RequestOptions,
  ): APIPromise<CampaignPurchaseNumbersResponse> {
    return this._client.post(path`/purchase-campaign-numbers/${campaignID}`, { body, ...options });
  }

  /**
   * Resume a paused campaign. The target is derived from the schedule it already
   * carries - still in the future means it goes back to waiting, already past means
   * the overdue launch fires now.
   */
  resume(campaignID: string, options?: RequestOptions): APIPromise<CampaignResumeResponse> {
    return this._client.post(path`/resume-campaign/${campaignID}`, options);
  }

  /**
   * Stop a campaign, including one still launching, whose enrollment then ends.
   * Terminal - no new dials, in-flight calls finish naturally, and re-running means
   * duplicating the campaign.
   */
  stop(campaignID: string, options?: RequestOptions): APIPromise<CampaignStopResponse> {
    return this._client.post(path`/stop-campaign/${campaignID}`, options);
  }

  /**
   * Create a one_time campaign from a CSV and launch it in one request, the way a
   * batch call takes a CSV. Returns the campaign launching. The launch job then
   * imports the CSV, creating or updating contacts, enrolls them, and moves the
   * campaign to running or scheduled. A row whose phone number is not a valid number
   * fails; set default_country for numbers without a country code. Use get-campaign
   * to check the campaign's status. Mapped columns update the contact. A `metadata`
   * column holds a JSON object set as metadata on the contact's calls and chats.
   * Every other unmapped column becomes a dynamic variable on them, taking
   * precedence over contact fields. Rows with the same phone number become one
   * campaign contact, the last row winning. Files over 50,000 rows or 50 MB are
   * rejected, as are the batch call columns custom_sip_headers, override_agent_id,
   * override_agent_version and ignore_e164_validation.
   */
  uploadAndLaunch(
    body: CampaignUploadAndLaunchParams,
    options?: RequestOptions,
  ): APIPromise<CampaignUploadAndLaunchResponse> {
    return this._client.post(
      '/upload-and-launch-campaign',
      multipartFormRequestOptions({ body, ...options }, this._client),
    );
  }

  /**
   * Check whether a draft campaign is ready to launch, without launching it. Runs
   * the same checks as launch-campaign and returns every problem it would reject
   * with. The campaign is not changed.
   */
  validate(campaignID: string, options?: RequestOptions): APIPromise<CampaignValidateResponse> {
    return this._client.post(path`/validate-campaign/${campaignID}`, options);
  }
}

/**
 * A campaign with its sequence, as create-campaign, get-campaign and
 * update-campaign return it. list-campaign returns CampaignResponse.
 */
export interface CampaignCreateResponse {
  /**
   * Unique id of the campaign.
   */
  campaign_id: string;

  campaign_type: 'one_time' | 'always_on';

  created_timestamp: number;

  /**
   * Name of the campaign.
   */
  name: string;

  sequence: CampaignCreateResponse.Sequence;

  /**
   * launching lasts from launch until enrollment ends, when the campaign becomes
   * running or scheduled. stopped and completed are terminal. Re-running a campaign
   * means duplicating it.
   */
  status: 'draft' | 'launching' | 'scheduled' | 'running' | 'paused' | 'stopped' | 'completed';

  user_modified_timestamp: number;

  campaign_contact_validation_config?: CampaignCreateResponse.CampaignContactValidationConfig | null;

  /**
   * Which contacts the campaign enrolls.
   */
  contact_source?: CampaignCreateResponse.ContactSource;

  /**
   * Creation-wizard page the draft is parked on. Present only while status is draft,
   * and only a bookmark - the server does not enforce step ordering.
   */
  draft_step?: 'contacts' | 'validation' | 'setup' | 'sequence' | 'review';

  /**
   * The numbers the campaign dials from, how it picks one, and how fast it dials. On
   * update an omitted field is kept and null clears it.
   */
  number_config?: CampaignCreateResponse.NumberConfig;

  /**
   * When the campaign is armed to start, as a Unix timestamp in milliseconds.
   * Written once by launch, so it is absent while the campaign is a draft.
   */
  scheduled_timestamp?: number;
}

export namespace CampaignCreateResponse {
  export interface Sequence {
    /**
     * The same value as the owning campaign's campaign_id.
     */
    campaign_sequence_id?: string;

    /**
     * When the sequence may reach a contact, in the contact's local time. In a
     * sequence patch, omitted fields stay unchanged and null clears
     * exclude_holiday_dates.
     */
    contact_window?: Sequence.ContactWindow;

    created_timestamp?: number;

    enable_callback?: boolean;

    enable_double_dial?: boolean;

    fallback_timezone?: string;

    /**
     * Outcomes evaluated on every node.
     */
    global_outcomes?: Array<Sequence.GlobalOutcome>;

    /**
     * Nodes keyed by campaign_sequence_node_id.
     */
    nodes?: { [key: string]: Sequence.Nodes };

    org_id?: string;

    start_node_id?: string;

    timezone_source?: Sequence.Type | Sequence.UnionMember1 | Sequence.UnionMember2;

    user_modified_timestamp?: number;
  }

  export namespace Sequence {
    /**
     * When the sequence may reach a contact, in the contact's local time. In a
     * sequence patch, omitted fields stay unchanged and null clears
     * exclude_holiday_dates.
     */
    export interface ContactWindow {
      exclude_holiday_dates?: ContactWindow.CampaignSequenceHolidayExclusion | unknown;

      /**
       * Launch requires at least one rule.
       */
      rules?: Array<ContactWindow.Rule>;
    }

    export namespace ContactWindow {
      export interface CampaignSequenceHolidayExclusion {
        dates: Array<string>;

        type: 'static';
      }

      /**
       * A window on one day of the week, from start to end in minutes after midnight.
       * 1440 is the end of the day, and start must be less than end.
       */
      export interface Rule {
        /**
         * Day of week. Matches server-side DayOfWeek enum.
         */
        day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

        end: number;

        start: number;
      }
    }

    export interface GlobalOutcome {
      /**
       * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
       * campaign may leave it empty or unresolved until launch.
       */
      destination_node_id: string;

      name: string;

      outcome_id: string;

      transition_condition: GlobalOutcome.CampaignSequencePromptCondition | GlobalOutcome.EquationCondition;

      contact_field_mapping?: Array<GlobalOutcome.ContactFieldMapping>;

      delay_ms?: number;
    }

    export namespace GlobalOutcome {
      export interface CampaignSequencePromptCondition {
        /**
         * Prompt condition text. Must be non-empty to launch.
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';
      }

      export namespace EquationCondition {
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

      export interface ContactFieldMapping {
        /**
         * Contact field to set. Any contact field except phone_number and contact_memory.
         * do_not_call can only be set to true.
         */
        contact_field_name: string;

        value: string | number | boolean;
      }
    }

    export interface Nodes {
      attempts: Array<Nodes.Attempt>;

      campaign_sequence_node_id: string;

      else_outcome: Nodes.ElseOutcome;

      name: string;

      node_type: 'phone_call' | 'sms';

      outcomes: Array<Nodes.Outcome>;

      inbound_agent?: Nodes.InboundAgent;

      outbound_agent?: Nodes.OutboundAgent;
    }

    export namespace Nodes {
      export interface Attempt {
        delay_ms: number;

        /**
         * Voice-only; ignored on sms nodes.
         */
        voicemail_override?: Attempt.VoicemailOverride | null;
      }

      export namespace Attempt {
        /**
         * Voice-only; ignored on sms nodes.
         */
        export interface VoicemailOverride {
          action:
            | VoicemailOverride.VoicemailActionPrompt
            | VoicemailOverride.VoicemailActionStaticText
            | VoicemailOverride.VoicemailActionHangup
            | VoicemailOverride.VoicemailActionBridgeTransfer;

          detection_prompt?: string | null;
        }

        export namespace VoicemailOverride {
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

      export interface ElseOutcome {
        /**
         * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
         * campaign may leave it empty or unresolved until launch.
         */
        destination_node_id: string;

        name: string;

        outcome_id: string;

        transition_condition:
          | ElseOutcome.CampaignSequencePromptCondition
          | ElseOutcome.EquationCondition
          | ElseOutcome.UnionMember2;

        contact_field_mapping?: Array<ElseOutcome.ContactFieldMapping>;

        delay_ms?: number;
      }

      export namespace ElseOutcome {
        export interface CampaignSequencePromptCondition {
          /**
           * Prompt condition text. Must be non-empty to launch.
           */
          prompt: string;

          type: 'prompt';
        }

        export interface EquationCondition {
          equations: Array<EquationCondition.Equation>;

          operator: '||' | '&&';

          type: 'equation';

          prompt?: 'Else';
        }

        export namespace EquationCondition {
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

        export interface UnionMember2 {
          prompt: 'Else';

          type: 'prompt';
        }

        export interface ContactFieldMapping {
          /**
           * Contact field to set. Any contact field except phone_number and contact_memory.
           * do_not_call can only be set to true.
           */
          contact_field_name: string;

          value: string | number | boolean;
        }
      }

      export interface Outcome {
        /**
         * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
         * campaign may leave it empty or unresolved until launch.
         */
        destination_node_id: string;

        name: string;

        outcome_id: string;

        transition_condition: Outcome.CampaignSequencePromptCondition | Outcome.EquationCondition;

        contact_field_mapping?: Array<Outcome.ContactFieldMapping>;

        delay_ms?: number;
      }

      export namespace Outcome {
        export interface CampaignSequencePromptCondition {
          /**
           * Prompt condition text. Must be non-empty to launch.
           */
          prompt: string;

          type: 'prompt';
        }

        export interface EquationCondition {
          equations: Array<EquationCondition.Equation>;

          operator: '||' | '&&';

          type: 'equation';
        }

        export namespace EquationCondition {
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

        export interface ContactFieldMapping {
          /**
           * Contact field to set. Any contact field except phone_number and contact_memory.
           * do_not_call can only be set to true.
           */
          contact_field_name: string;

          value: string | number | boolean;
        }
      }

      export interface InboundAgent {
        agent_id: string;

        type: 'const';

        version?: string | number;
      }

      export interface OutboundAgent {
        agent_id: string;

        type: 'const';

        version?: string | number;
      }
    }

    export interface Type {
      type: 'auto_detect';
    }

    export interface UnionMember1 {
      type: 'dynamic_variable';

      variable_name: string;
    }

    export interface UnionMember2 {
      timezone: string;

      type: 'const';
    }
  }

  export interface CampaignContactValidationConfig {
    /**
     * Extra contact fields to dedup on.
     */
    additional_dedup?: Array<string>;

    /**
     * Do-not-call registry scrub scope.
     */
    dnc?: CampaignContactValidationConfig.Dnc;

    /**
     * Exclude contacts marked do not call in Retell Contacts.
     */
    internal_dnc?: boolean;

    /**
     * Mobile is never filterable.
     */
    line_type?: CampaignContactValidationConfig.LineType;

    rnd?: CampaignContactValidationConfig.Rnd;

    /**
     * Cross-check against TCPA litigation databases.
     */
    tcpa?: boolean;
  }

  export namespace CampaignContactValidationConfig {
    /**
     * Do-not-call registry scrub scope.
     */
    export interface Dnc {
      federal?: boolean;

      states?: boolean;
    }

    /**
     * Mobile is never filterable.
     */
    export interface LineType {
      filter_landline?: boolean;

      filter_voip?: boolean;
    }

    export interface Rnd {
      consent_age_days: number;
    }
  }

  /**
   * Which contacts the campaign enrolls.
   */
  export interface ContactSource {
    /**
     * Contact filter, same shape as list-contacts filter_criteria. All keys optional
     * and AND'd together.
     */
    enrollment_filter: ContactSource.EnrollmentFilter | null;

    type: 'contact';

    /**
     * Contacts the campaign never enrolls, whatever enrollment_filter matches.
     * Conditions are connected with OR.
     */
    exclusion_filter?: ContactSource.ExclusionFilter;
  }

  export namespace ContactSource {
    /**
     * Contact filter, same shape as list-contacts filter_criteria. All keys optional
     * and AND'd together.
     */
    export interface EnrollmentFilter {
      contact_id?: EnrollmentFilter.ContactID;

      /**
       * Match contacts that have any of the listed tag IDs.
       */
      contact_tag_ids?: EnrollmentFilter.ContactTagIDs;

      custom_fields?: Array<
        | EnrollmentFilter.StringFilter
        | EnrollmentFilter.NumberFilter
        | EnrollmentFilter.BooleanFilter
        | EnrollmentFilter.RangeFilter
        | EnrollmentFilter.EnumFilter
        | EnrollmentFilter.PresentFilter
      >;

      do_not_call?: EnrollmentFilter.DoNotCall;

      external_id?: EnrollmentFilter.StringFilter | EnrollmentFilter.PresentFilter;

      last_conversation_timestamp?: EnrollmentFilter.NumberFilter | EnrollmentFilter.RangeFilter;

      phone_number?: EnrollmentFilter.PhoneNumber;
    }

    export namespace EnrollmentFilter {
      export interface ContactID {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }

      /**
       * Match contacts that have any of the listed tag IDs.
       */
      export interface ContactTagIDs {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: Array<string>;
      }

      export interface StringFilter {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface NumberFilter {
        /**
         * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
         * than, le: less than or equal
         */
        op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

        type: 'number';

        value: number;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface BooleanFilter {
        op: 'eq';

        type: 'boolean';

        value: boolean;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface RangeFilter {
        /**
         * bt: between
         */
        op: 'bt';

        type: 'range';

        /**
         * [lower_bound, upper_bound]
         */
        value: Array<number>;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface EnumFilter {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: Array<string>;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface PresentFilter {
        /**
         * pr: present (has value), np: not present
         */
        op: 'pr' | 'np';

        type: 'present';

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface DoNotCall {
        op: 'eq';

        type: 'boolean';

        value: boolean;
      }

      export interface StringFilter {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }

      export interface PresentFilter {
        /**
         * pr: present (has value), np: not present
         */
        op: 'pr' | 'np';

        type: 'present';
      }

      export interface NumberFilter {
        /**
         * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
         * than, le: less than or equal
         */
        op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

        type: 'number';

        value: number;
      }

      export interface RangeFilter {
        /**
         * bt: between
         */
        op: 'bt';

        type: 'range';

        /**
         * [lower_bound, upper_bound]
         */
        value: Array<number>;
      }

      export interface PhoneNumber {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }
    }

    /**
     * Contacts the campaign never enrolls, whatever enrollment_filter matches.
     * Conditions are connected with OR.
     */
    export interface ExclusionFilter {
      /**
       * Skip phone numbers matching any of these entries.
       */
      campaign?: Array<ExclusionFilter.Campaign>;

      /**
       * Contacts de-selected from filter-driven enrollment, at most 1,000.
       */
      contact_id?: ExclusionFilter.ContactID;
    }

    export namespace ExclusionFilter {
      /**
       * Phone numbers enrolled in a campaign, optionally narrowed by whether the
       * campaign contacted or connected with them. Conditions are connected with AND.
       */
      export interface Campaign {
        campaign_id: string;

        /**
         * Whether the number engaged with any step of the campaign on any channel: a
         * person answered a call (voicemail excluded) or replied to a message.
         */
        connected?: Campaign.Connected;

        /**
         * Whether any step of the campaign reached out to the number on any channel,
         * answered or not.
         */
        contacted?: Campaign.Contacted;
      }

      export namespace Campaign {
        /**
         * Whether the number engaged with any step of the campaign on any channel: a
         * person answered a call (voicemail excluded) or replied to a message.
         */
        export interface Connected {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }

        /**
         * Whether any step of the campaign reached out to the number on any channel,
         * answered or not.
         */
        export interface Contacted {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }
      }

      /**
       * Contacts de-selected from filter-driven enrollment, at most 1,000.
       */
      export interface ContactID {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: unknown;
      }
    }
  }

  /**
   * The numbers the campaign dials from, how it picks one, and how fast it dials. On
   * update an omitted field is kept and null clears it.
   */
  export interface NumberConfig {
    /**
     * Concurrent calls this campaign may hold. Absent means no per-campaign
     * reservation and org limits apply.
     */
    max_concurrency?: number | null;

    /**
     * Calls per second, keyed by telephony provider.
     */
    max_cps_by_provider?: { [key: string]: number } | null;

    /**
     * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
     * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
     */
    number_auto_fill_config?: NumberConfig.NumberAutoFillConfig | null;

    /**
     * Source numbers to dial from, keyed by number. Every number must be owned by this
     * organization. At most 3000 entries.
     */
    number_pool?: { [key: string]: NumberConfig.NumberPool } | null;

    number_rotation_mode?: 'round_robin' | 'local_presence' | null;
  }

  export namespace NumberConfig {
    /**
     * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
     * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
     */
    export interface NumberAutoFillConfig {
      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      CA?: NumberAutoFillConfig.Ca;

      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      US?: NumberAutoFillConfig.Us;
    }

    export namespace NumberAutoFillConfig {
      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      export interface Ca {
        /**
         * Regular numbers with no area-code preference.
         */
        regular?: number;

        /**
         * Toll-free numbers with no prefix preference.
         */
        toll_free?: number;

        [k: string]: number | undefined;
      }

      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      export interface Us {
        /**
         * Regular numbers with no area-code preference.
         */
        regular?: number;

        /**
         * Toll-free numbers with no prefix preference.
         */
        toll_free?: number;

        [k: string]: number | undefined;
      }
    }

    export interface NumberPool {
      /**
       * Countries and area codes this number serves.
       */
      coverage: Array<NumberPool.Coverage>;

      /**
       * Whether this number also serves leads no coverage entry covers.
       */
      others?: boolean;
    }

    export namespace NumberPool {
      export interface Coverage {
        area_codes: Array<string>;

        country: string;
      }
    }
  }
}

/**
 * A campaign with its sequence, as create-campaign, get-campaign and
 * update-campaign return it. list-campaign returns CampaignResponse.
 */
export interface CampaignUpdateResponse {
  /**
   * Unique id of the campaign.
   */
  campaign_id: string;

  campaign_type: 'one_time' | 'always_on';

  created_timestamp: number;

  /**
   * Name of the campaign.
   */
  name: string;

  sequence: CampaignUpdateResponse.Sequence;

  /**
   * launching lasts from launch until enrollment ends, when the campaign becomes
   * running or scheduled. stopped and completed are terminal. Re-running a campaign
   * means duplicating it.
   */
  status: 'draft' | 'launching' | 'scheduled' | 'running' | 'paused' | 'stopped' | 'completed';

  user_modified_timestamp: number;

  campaign_contact_validation_config?: CampaignUpdateResponse.CampaignContactValidationConfig | null;

  /**
   * Which contacts the campaign enrolls.
   */
  contact_source?: CampaignUpdateResponse.ContactSource;

  /**
   * Creation-wizard page the draft is parked on. Present only while status is draft,
   * and only a bookmark - the server does not enforce step ordering.
   */
  draft_step?: 'contacts' | 'validation' | 'setup' | 'sequence' | 'review';

  /**
   * The numbers the campaign dials from, how it picks one, and how fast it dials. On
   * update an omitted field is kept and null clears it.
   */
  number_config?: CampaignUpdateResponse.NumberConfig;

  /**
   * When the campaign is armed to start, as a Unix timestamp in milliseconds.
   * Written once by launch, so it is absent while the campaign is a draft.
   */
  scheduled_timestamp?: number;
}

export namespace CampaignUpdateResponse {
  export interface Sequence {
    /**
     * The same value as the owning campaign's campaign_id.
     */
    campaign_sequence_id?: string;

    /**
     * When the sequence may reach a contact, in the contact's local time. In a
     * sequence patch, omitted fields stay unchanged and null clears
     * exclude_holiday_dates.
     */
    contact_window?: Sequence.ContactWindow;

    created_timestamp?: number;

    enable_callback?: boolean;

    enable_double_dial?: boolean;

    fallback_timezone?: string;

    /**
     * Outcomes evaluated on every node.
     */
    global_outcomes?: Array<Sequence.GlobalOutcome>;

    /**
     * Nodes keyed by campaign_sequence_node_id.
     */
    nodes?: { [key: string]: Sequence.Nodes };

    org_id?: string;

    start_node_id?: string;

    timezone_source?: Sequence.Type | Sequence.UnionMember1 | Sequence.UnionMember2;

    user_modified_timestamp?: number;
  }

  export namespace Sequence {
    /**
     * When the sequence may reach a contact, in the contact's local time. In a
     * sequence patch, omitted fields stay unchanged and null clears
     * exclude_holiday_dates.
     */
    export interface ContactWindow {
      exclude_holiday_dates?: ContactWindow.CampaignSequenceHolidayExclusion | unknown;

      /**
       * Launch requires at least one rule.
       */
      rules?: Array<ContactWindow.Rule>;
    }

    export namespace ContactWindow {
      export interface CampaignSequenceHolidayExclusion {
        dates: Array<string>;

        type: 'static';
      }

      /**
       * A window on one day of the week, from start to end in minutes after midnight.
       * 1440 is the end of the day, and start must be less than end.
       */
      export interface Rule {
        /**
         * Day of week. Matches server-side DayOfWeek enum.
         */
        day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

        end: number;

        start: number;
      }
    }

    export interface GlobalOutcome {
      /**
       * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
       * campaign may leave it empty or unresolved until launch.
       */
      destination_node_id: string;

      name: string;

      outcome_id: string;

      transition_condition: GlobalOutcome.CampaignSequencePromptCondition | GlobalOutcome.EquationCondition;

      contact_field_mapping?: Array<GlobalOutcome.ContactFieldMapping>;

      delay_ms?: number;
    }

    export namespace GlobalOutcome {
      export interface CampaignSequencePromptCondition {
        /**
         * Prompt condition text. Must be non-empty to launch.
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';
      }

      export namespace EquationCondition {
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

      export interface ContactFieldMapping {
        /**
         * Contact field to set. Any contact field except phone_number and contact_memory.
         * do_not_call can only be set to true.
         */
        contact_field_name: string;

        value: string | number | boolean;
      }
    }

    export interface Nodes {
      attempts: Array<Nodes.Attempt>;

      campaign_sequence_node_id: string;

      else_outcome: Nodes.ElseOutcome;

      name: string;

      node_type: 'phone_call' | 'sms';

      outcomes: Array<Nodes.Outcome>;

      inbound_agent?: Nodes.InboundAgent;

      outbound_agent?: Nodes.OutboundAgent;
    }

    export namespace Nodes {
      export interface Attempt {
        delay_ms: number;

        /**
         * Voice-only; ignored on sms nodes.
         */
        voicemail_override?: Attempt.VoicemailOverride | null;
      }

      export namespace Attempt {
        /**
         * Voice-only; ignored on sms nodes.
         */
        export interface VoicemailOverride {
          action:
            | VoicemailOverride.VoicemailActionPrompt
            | VoicemailOverride.VoicemailActionStaticText
            | VoicemailOverride.VoicemailActionHangup
            | VoicemailOverride.VoicemailActionBridgeTransfer;

          detection_prompt?: string | null;
        }

        export namespace VoicemailOverride {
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

      export interface ElseOutcome {
        /**
         * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
         * campaign may leave it empty or unresolved until launch.
         */
        destination_node_id: string;

        name: string;

        outcome_id: string;

        transition_condition:
          | ElseOutcome.CampaignSequencePromptCondition
          | ElseOutcome.EquationCondition
          | ElseOutcome.UnionMember2;

        contact_field_mapping?: Array<ElseOutcome.ContactFieldMapping>;

        delay_ms?: number;
      }

      export namespace ElseOutcome {
        export interface CampaignSequencePromptCondition {
          /**
           * Prompt condition text. Must be non-empty to launch.
           */
          prompt: string;

          type: 'prompt';
        }

        export interface EquationCondition {
          equations: Array<EquationCondition.Equation>;

          operator: '||' | '&&';

          type: 'equation';

          prompt?: 'Else';
        }

        export namespace EquationCondition {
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

        export interface UnionMember2 {
          prompt: 'Else';

          type: 'prompt';
        }

        export interface ContactFieldMapping {
          /**
           * Contact field to set. Any contact field except phone_number and contact_memory.
           * do_not_call can only be set to true.
           */
          contact_field_name: string;

          value: string | number | boolean;
        }
      }

      export interface Outcome {
        /**
         * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
         * campaign may leave it empty or unresolved until launch.
         */
        destination_node_id: string;

        name: string;

        outcome_id: string;

        transition_condition: Outcome.CampaignSequencePromptCondition | Outcome.EquationCondition;

        contact_field_mapping?: Array<Outcome.ContactFieldMapping>;

        delay_ms?: number;
      }

      export namespace Outcome {
        export interface CampaignSequencePromptCondition {
          /**
           * Prompt condition text. Must be non-empty to launch.
           */
          prompt: string;

          type: 'prompt';
        }

        export interface EquationCondition {
          equations: Array<EquationCondition.Equation>;

          operator: '||' | '&&';

          type: 'equation';
        }

        export namespace EquationCondition {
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

        export interface ContactFieldMapping {
          /**
           * Contact field to set. Any contact field except phone_number and contact_memory.
           * do_not_call can only be set to true.
           */
          contact_field_name: string;

          value: string | number | boolean;
        }
      }

      export interface InboundAgent {
        agent_id: string;

        type: 'const';

        version?: string | number;
      }

      export interface OutboundAgent {
        agent_id: string;

        type: 'const';

        version?: string | number;
      }
    }

    export interface Type {
      type: 'auto_detect';
    }

    export interface UnionMember1 {
      type: 'dynamic_variable';

      variable_name: string;
    }

    export interface UnionMember2 {
      timezone: string;

      type: 'const';
    }
  }

  export interface CampaignContactValidationConfig {
    /**
     * Extra contact fields to dedup on.
     */
    additional_dedup?: Array<string>;

    /**
     * Do-not-call registry scrub scope.
     */
    dnc?: CampaignContactValidationConfig.Dnc;

    /**
     * Exclude contacts marked do not call in Retell Contacts.
     */
    internal_dnc?: boolean;

    /**
     * Mobile is never filterable.
     */
    line_type?: CampaignContactValidationConfig.LineType;

    rnd?: CampaignContactValidationConfig.Rnd;

    /**
     * Cross-check against TCPA litigation databases.
     */
    tcpa?: boolean;
  }

  export namespace CampaignContactValidationConfig {
    /**
     * Do-not-call registry scrub scope.
     */
    export interface Dnc {
      federal?: boolean;

      states?: boolean;
    }

    /**
     * Mobile is never filterable.
     */
    export interface LineType {
      filter_landline?: boolean;

      filter_voip?: boolean;
    }

    export interface Rnd {
      consent_age_days: number;
    }
  }

  /**
   * Which contacts the campaign enrolls.
   */
  export interface ContactSource {
    /**
     * Contact filter, same shape as list-contacts filter_criteria. All keys optional
     * and AND'd together.
     */
    enrollment_filter: ContactSource.EnrollmentFilter | null;

    type: 'contact';

    /**
     * Contacts the campaign never enrolls, whatever enrollment_filter matches.
     * Conditions are connected with OR.
     */
    exclusion_filter?: ContactSource.ExclusionFilter;
  }

  export namespace ContactSource {
    /**
     * Contact filter, same shape as list-contacts filter_criteria. All keys optional
     * and AND'd together.
     */
    export interface EnrollmentFilter {
      contact_id?: EnrollmentFilter.ContactID;

      /**
       * Match contacts that have any of the listed tag IDs.
       */
      contact_tag_ids?: EnrollmentFilter.ContactTagIDs;

      custom_fields?: Array<
        | EnrollmentFilter.StringFilter
        | EnrollmentFilter.NumberFilter
        | EnrollmentFilter.BooleanFilter
        | EnrollmentFilter.RangeFilter
        | EnrollmentFilter.EnumFilter
        | EnrollmentFilter.PresentFilter
      >;

      do_not_call?: EnrollmentFilter.DoNotCall;

      external_id?: EnrollmentFilter.StringFilter | EnrollmentFilter.PresentFilter;

      last_conversation_timestamp?: EnrollmentFilter.NumberFilter | EnrollmentFilter.RangeFilter;

      phone_number?: EnrollmentFilter.PhoneNumber;
    }

    export namespace EnrollmentFilter {
      export interface ContactID {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }

      /**
       * Match contacts that have any of the listed tag IDs.
       */
      export interface ContactTagIDs {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: Array<string>;
      }

      export interface StringFilter {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface NumberFilter {
        /**
         * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
         * than, le: less than or equal
         */
        op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

        type: 'number';

        value: number;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface BooleanFilter {
        op: 'eq';

        type: 'boolean';

        value: boolean;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface RangeFilter {
        /**
         * bt: between
         */
        op: 'bt';

        type: 'range';

        /**
         * [lower_bound, upper_bound]
         */
        value: Array<number>;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface EnumFilter {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: Array<string>;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface PresentFilter {
        /**
         * pr: present (has value), np: not present
         */
        op: 'pr' | 'np';

        type: 'present';

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface DoNotCall {
        op: 'eq';

        type: 'boolean';

        value: boolean;
      }

      export interface StringFilter {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }

      export interface PresentFilter {
        /**
         * pr: present (has value), np: not present
         */
        op: 'pr' | 'np';

        type: 'present';
      }

      export interface NumberFilter {
        /**
         * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
         * than, le: less than or equal
         */
        op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

        type: 'number';

        value: number;
      }

      export interface RangeFilter {
        /**
         * bt: between
         */
        op: 'bt';

        type: 'range';

        /**
         * [lower_bound, upper_bound]
         */
        value: Array<number>;
      }

      export interface PhoneNumber {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }
    }

    /**
     * Contacts the campaign never enrolls, whatever enrollment_filter matches.
     * Conditions are connected with OR.
     */
    export interface ExclusionFilter {
      /**
       * Skip phone numbers matching any of these entries.
       */
      campaign?: Array<ExclusionFilter.Campaign>;

      /**
       * Contacts de-selected from filter-driven enrollment, at most 1,000.
       */
      contact_id?: ExclusionFilter.ContactID;
    }

    export namespace ExclusionFilter {
      /**
       * Phone numbers enrolled in a campaign, optionally narrowed by whether the
       * campaign contacted or connected with them. Conditions are connected with AND.
       */
      export interface Campaign {
        campaign_id: string;

        /**
         * Whether the number engaged with any step of the campaign on any channel: a
         * person answered a call (voicemail excluded) or replied to a message.
         */
        connected?: Campaign.Connected;

        /**
         * Whether any step of the campaign reached out to the number on any channel,
         * answered or not.
         */
        contacted?: Campaign.Contacted;
      }

      export namespace Campaign {
        /**
         * Whether the number engaged with any step of the campaign on any channel: a
         * person answered a call (voicemail excluded) or replied to a message.
         */
        export interface Connected {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }

        /**
         * Whether any step of the campaign reached out to the number on any channel,
         * answered or not.
         */
        export interface Contacted {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }
      }

      /**
       * Contacts de-selected from filter-driven enrollment, at most 1,000.
       */
      export interface ContactID {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: unknown;
      }
    }
  }

  /**
   * The numbers the campaign dials from, how it picks one, and how fast it dials. On
   * update an omitted field is kept and null clears it.
   */
  export interface NumberConfig {
    /**
     * Concurrent calls this campaign may hold. Absent means no per-campaign
     * reservation and org limits apply.
     */
    max_concurrency?: number | null;

    /**
     * Calls per second, keyed by telephony provider.
     */
    max_cps_by_provider?: { [key: string]: number } | null;

    /**
     * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
     * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
     */
    number_auto_fill_config?: NumberConfig.NumberAutoFillConfig | null;

    /**
     * Source numbers to dial from, keyed by number. Every number must be owned by this
     * organization. At most 3000 entries.
     */
    number_pool?: { [key: string]: NumberConfig.NumberPool } | null;

    number_rotation_mode?: 'round_robin' | 'local_presence' | null;
  }

  export namespace NumberConfig {
    /**
     * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
     * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
     */
    export interface NumberAutoFillConfig {
      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      CA?: NumberAutoFillConfig.Ca;

      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      US?: NumberAutoFillConfig.Us;
    }

    export namespace NumberAutoFillConfig {
      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      export interface Ca {
        /**
         * Regular numbers with no area-code preference.
         */
        regular?: number;

        /**
         * Toll-free numbers with no prefix preference.
         */
        toll_free?: number;

        [k: string]: number | undefined;
      }

      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      export interface Us {
        /**
         * Regular numbers with no area-code preference.
         */
        regular?: number;

        /**
         * Toll-free numbers with no prefix preference.
         */
        toll_free?: number;

        [k: string]: number | undefined;
      }
    }

    export interface NumberPool {
      /**
       * Countries and area codes this number serves.
       */
      coverage: Array<NumberPool.Coverage>;

      /**
       * Whether this number also serves leads no coverage entry covers.
       */
      others?: boolean;
    }

    export namespace NumberPool {
      export interface Coverage {
        area_codes: Array<string>;

        country: string;
      }
    }
  }
}

export interface CampaignListResponse {
  /**
   * Whether more results are available.
   */
  has_more: boolean;

  items: Array<CampaignListResponse.Item>;

  /**
   * Pagination key for the next page.
   */
  pagination_key?: string;
}

export namespace CampaignListResponse {
  export interface Item {
    /**
     * Unique id of the campaign.
     */
    campaign_id: string;

    campaign_type: 'one_time' | 'always_on';

    created_timestamp: number;

    /**
     * Name of the campaign.
     */
    name: string;

    /**
     * launching lasts from launch until enrollment ends, when the campaign becomes
     * running or scheduled. stopped and completed are terminal. Re-running a campaign
     * means duplicating it.
     */
    status: 'draft' | 'launching' | 'scheduled' | 'running' | 'paused' | 'stopped' | 'completed';

    user_modified_timestamp: number;

    campaign_contact_validation_config?: Item.CampaignContactValidationConfig | null;

    /**
     * Which contacts the campaign enrolls.
     */
    contact_source?: Item.ContactSource;

    /**
     * Creation-wizard page the draft is parked on. Present only while status is draft,
     * and only a bookmark - the server does not enforce step ordering.
     */
    draft_step?: 'contacts' | 'validation' | 'setup' | 'sequence' | 'review';

    /**
     * The numbers the campaign dials from, how it picks one, and how fast it dials. On
     * update an omitted field is kept and null clears it.
     */
    number_config?: Item.NumberConfig;

    /**
     * When the campaign is armed to start, as a Unix timestamp in milliseconds.
     * Written once by launch, so it is absent while the campaign is a draft.
     */
    scheduled_timestamp?: number;
  }

  export namespace Item {
    export interface CampaignContactValidationConfig {
      /**
       * Extra contact fields to dedup on.
       */
      additional_dedup?: Array<string>;

      /**
       * Do-not-call registry scrub scope.
       */
      dnc?: CampaignContactValidationConfig.Dnc;

      /**
       * Exclude contacts marked do not call in Retell Contacts.
       */
      internal_dnc?: boolean;

      /**
       * Mobile is never filterable.
       */
      line_type?: CampaignContactValidationConfig.LineType;

      rnd?: CampaignContactValidationConfig.Rnd;

      /**
       * Cross-check against TCPA litigation databases.
       */
      tcpa?: boolean;
    }

    export namespace CampaignContactValidationConfig {
      /**
       * Do-not-call registry scrub scope.
       */
      export interface Dnc {
        federal?: boolean;

        states?: boolean;
      }

      /**
       * Mobile is never filterable.
       */
      export interface LineType {
        filter_landline?: boolean;

        filter_voip?: boolean;
      }

      export interface Rnd {
        consent_age_days: number;
      }
    }

    /**
     * Which contacts the campaign enrolls.
     */
    export interface ContactSource {
      /**
       * Contact filter, same shape as list-contacts filter_criteria. All keys optional
       * and AND'd together.
       */
      enrollment_filter: ContactSource.EnrollmentFilter | null;

      type: 'contact';

      /**
       * Contacts the campaign never enrolls, whatever enrollment_filter matches.
       * Conditions are connected with OR.
       */
      exclusion_filter?: ContactSource.ExclusionFilter;
    }

    export namespace ContactSource {
      /**
       * Contact filter, same shape as list-contacts filter_criteria. All keys optional
       * and AND'd together.
       */
      export interface EnrollmentFilter {
        contact_id?: EnrollmentFilter.ContactID;

        /**
         * Match contacts that have any of the listed tag IDs.
         */
        contact_tag_ids?: EnrollmentFilter.ContactTagIDs;

        custom_fields?: Array<
          | EnrollmentFilter.StringFilter
          | EnrollmentFilter.NumberFilter
          | EnrollmentFilter.BooleanFilter
          | EnrollmentFilter.RangeFilter
          | EnrollmentFilter.EnumFilter
          | EnrollmentFilter.PresentFilter
        >;

        do_not_call?: EnrollmentFilter.DoNotCall;

        external_id?: EnrollmentFilter.StringFilter | EnrollmentFilter.PresentFilter;

        last_conversation_timestamp?: EnrollmentFilter.NumberFilter | EnrollmentFilter.RangeFilter;

        phone_number?: EnrollmentFilter.PhoneNumber;
      }

      export namespace EnrollmentFilter {
        export interface ContactID {
          /**
           * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
           */
          op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

          type: 'string';

          value: string;
        }

        /**
         * Match contacts that have any of the listed tag IDs.
         */
        export interface ContactTagIDs {
          /**
           * in: value is one of the listed values
           */
          op: 'in';

          type: 'enum';

          value: Array<string>;
        }

        export interface StringFilter {
          /**
           * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
           */
          op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

          type: 'string';

          value: string;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface NumberFilter {
          /**
           * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
           * than, le: less than or equal
           */
          op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

          type: 'number';

          value: number;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface BooleanFilter {
          op: 'eq';

          type: 'boolean';

          value: boolean;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface RangeFilter {
          /**
           * bt: between
           */
          op: 'bt';

          type: 'range';

          /**
           * [lower_bound, upper_bound]
           */
          value: Array<number>;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface EnumFilter {
          /**
           * in: value is one of the listed values
           */
          op: 'in';

          type: 'enum';

          value: Array<string>;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface PresentFilter {
          /**
           * pr: present (has value), np: not present
           */
          op: 'pr' | 'np';

          type: 'present';

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface DoNotCall {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }

        export interface StringFilter {
          /**
           * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
           */
          op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

          type: 'string';

          value: string;
        }

        export interface PresentFilter {
          /**
           * pr: present (has value), np: not present
           */
          op: 'pr' | 'np';

          type: 'present';
        }

        export interface NumberFilter {
          /**
           * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
           * than, le: less than or equal
           */
          op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

          type: 'number';

          value: number;
        }

        export interface RangeFilter {
          /**
           * bt: between
           */
          op: 'bt';

          type: 'range';

          /**
           * [lower_bound, upper_bound]
           */
          value: Array<number>;
        }

        export interface PhoneNumber {
          /**
           * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
           */
          op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

          type: 'string';

          value: string;
        }
      }

      /**
       * Contacts the campaign never enrolls, whatever enrollment_filter matches.
       * Conditions are connected with OR.
       */
      export interface ExclusionFilter {
        /**
         * Skip phone numbers matching any of these entries.
         */
        campaign?: Array<ExclusionFilter.Campaign>;

        /**
         * Contacts de-selected from filter-driven enrollment, at most 1,000.
         */
        contact_id?: ExclusionFilter.ContactID;
      }

      export namespace ExclusionFilter {
        /**
         * Phone numbers enrolled in a campaign, optionally narrowed by whether the
         * campaign contacted or connected with them. Conditions are connected with AND.
         */
        export interface Campaign {
          campaign_id: string;

          /**
           * Whether the number engaged with any step of the campaign on any channel: a
           * person answered a call (voicemail excluded) or replied to a message.
           */
          connected?: Campaign.Connected;

          /**
           * Whether any step of the campaign reached out to the number on any channel,
           * answered or not.
           */
          contacted?: Campaign.Contacted;
        }

        export namespace Campaign {
          /**
           * Whether the number engaged with any step of the campaign on any channel: a
           * person answered a call (voicemail excluded) or replied to a message.
           */
          export interface Connected {
            op: 'eq';

            type: 'boolean';

            value: boolean;
          }

          /**
           * Whether any step of the campaign reached out to the number on any channel,
           * answered or not.
           */
          export interface Contacted {
            op: 'eq';

            type: 'boolean';

            value: boolean;
          }
        }

        /**
         * Contacts de-selected from filter-driven enrollment, at most 1,000.
         */
        export interface ContactID {
          /**
           * in: value is one of the listed values
           */
          op: 'in';

          type: 'enum';

          value: unknown;
        }
      }
    }

    /**
     * The numbers the campaign dials from, how it picks one, and how fast it dials. On
     * update an omitted field is kept and null clears it.
     */
    export interface NumberConfig {
      /**
       * Concurrent calls this campaign may hold. Absent means no per-campaign
       * reservation and org limits apply.
       */
      max_concurrency?: number | null;

      /**
       * Calls per second, keyed by telephony provider.
       */
      max_cps_by_provider?: { [key: string]: number } | null;

      /**
       * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
       * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
       */
      number_auto_fill_config?: NumberConfig.NumberAutoFillConfig | null;

      /**
       * Source numbers to dial from, keyed by number. Every number must be owned by this
       * organization. At most 3000 entries.
       */
      number_pool?: { [key: string]: NumberConfig.NumberPool } | null;

      number_rotation_mode?: 'round_robin' | 'local_presence' | null;
    }

    export namespace NumberConfig {
      /**
       * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
       * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
       */
      export interface NumberAutoFillConfig {
        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        CA?: NumberAutoFillConfig.Ca;

        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        US?: NumberAutoFillConfig.Us;
      }

      export namespace NumberAutoFillConfig {
        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        export interface Ca {
          /**
           * Regular numbers with no area-code preference.
           */
          regular?: number;

          /**
           * Toll-free numbers with no prefix preference.
           */
          toll_free?: number;

          [k: string]: number | undefined;
        }

        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        export interface Us {
          /**
           * Regular numbers with no area-code preference.
           */
          regular?: number;

          /**
           * Toll-free numbers with no prefix preference.
           */
          toll_free?: number;

          [k: string]: number | undefined;
        }
      }

      export interface NumberPool {
        /**
         * Countries and area codes this number serves.
         */
        coverage: Array<NumberPool.Coverage>;

        /**
         * Whether this number also serves leads no coverage entry covers.
         */
        others?: boolean;
      }

      export namespace NumberPool {
        export interface Coverage {
          area_codes: Array<string>;

          country: string;
        }
      }
    }
  }
}

export interface CampaignDuplicateResponse {
  /**
   * Unique id of the campaign.
   */
  campaign_id: string;

  campaign_type: 'one_time' | 'always_on';

  created_timestamp: number;

  /**
   * Name of the campaign.
   */
  name: string;

  /**
   * launching lasts from launch until enrollment ends, when the campaign becomes
   * running or scheduled. stopped and completed are terminal. Re-running a campaign
   * means duplicating it.
   */
  status: 'draft' | 'launching' | 'scheduled' | 'running' | 'paused' | 'stopped' | 'completed';

  user_modified_timestamp: number;

  campaign_contact_validation_config?: CampaignDuplicateResponse.CampaignContactValidationConfig | null;

  /**
   * Which contacts the campaign enrolls.
   */
  contact_source?: CampaignDuplicateResponse.ContactSource;

  /**
   * Creation-wizard page the draft is parked on. Present only while status is draft,
   * and only a bookmark - the server does not enforce step ordering.
   */
  draft_step?: 'contacts' | 'validation' | 'setup' | 'sequence' | 'review';

  /**
   * The numbers the campaign dials from, how it picks one, and how fast it dials. On
   * update an omitted field is kept and null clears it.
   */
  number_config?: CampaignDuplicateResponse.NumberConfig;

  /**
   * When the campaign is armed to start, as a Unix timestamp in milliseconds.
   * Written once by launch, so it is absent while the campaign is a draft.
   */
  scheduled_timestamp?: number;
}

export namespace CampaignDuplicateResponse {
  export interface CampaignContactValidationConfig {
    /**
     * Extra contact fields to dedup on.
     */
    additional_dedup?: Array<string>;

    /**
     * Do-not-call registry scrub scope.
     */
    dnc?: CampaignContactValidationConfig.Dnc;

    /**
     * Exclude contacts marked do not call in Retell Contacts.
     */
    internal_dnc?: boolean;

    /**
     * Mobile is never filterable.
     */
    line_type?: CampaignContactValidationConfig.LineType;

    rnd?: CampaignContactValidationConfig.Rnd;

    /**
     * Cross-check against TCPA litigation databases.
     */
    tcpa?: boolean;
  }

  export namespace CampaignContactValidationConfig {
    /**
     * Do-not-call registry scrub scope.
     */
    export interface Dnc {
      federal?: boolean;

      states?: boolean;
    }

    /**
     * Mobile is never filterable.
     */
    export interface LineType {
      filter_landline?: boolean;

      filter_voip?: boolean;
    }

    export interface Rnd {
      consent_age_days: number;
    }
  }

  /**
   * Which contacts the campaign enrolls.
   */
  export interface ContactSource {
    /**
     * Contact filter, same shape as list-contacts filter_criteria. All keys optional
     * and AND'd together.
     */
    enrollment_filter: ContactSource.EnrollmentFilter | null;

    type: 'contact';

    /**
     * Contacts the campaign never enrolls, whatever enrollment_filter matches.
     * Conditions are connected with OR.
     */
    exclusion_filter?: ContactSource.ExclusionFilter;
  }

  export namespace ContactSource {
    /**
     * Contact filter, same shape as list-contacts filter_criteria. All keys optional
     * and AND'd together.
     */
    export interface EnrollmentFilter {
      contact_id?: EnrollmentFilter.ContactID;

      /**
       * Match contacts that have any of the listed tag IDs.
       */
      contact_tag_ids?: EnrollmentFilter.ContactTagIDs;

      custom_fields?: Array<
        | EnrollmentFilter.StringFilter
        | EnrollmentFilter.NumberFilter
        | EnrollmentFilter.BooleanFilter
        | EnrollmentFilter.RangeFilter
        | EnrollmentFilter.EnumFilter
        | EnrollmentFilter.PresentFilter
      >;

      do_not_call?: EnrollmentFilter.DoNotCall;

      external_id?: EnrollmentFilter.StringFilter | EnrollmentFilter.PresentFilter;

      last_conversation_timestamp?: EnrollmentFilter.NumberFilter | EnrollmentFilter.RangeFilter;

      phone_number?: EnrollmentFilter.PhoneNumber;
    }

    export namespace EnrollmentFilter {
      export interface ContactID {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }

      /**
       * Match contacts that have any of the listed tag IDs.
       */
      export interface ContactTagIDs {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: Array<string>;
      }

      export interface StringFilter {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface NumberFilter {
        /**
         * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
         * than, le: less than or equal
         */
        op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

        type: 'number';

        value: number;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface BooleanFilter {
        op: 'eq';

        type: 'boolean';

        value: boolean;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface RangeFilter {
        /**
         * bt: between
         */
        op: 'bt';

        type: 'range';

        /**
         * [lower_bound, upper_bound]
         */
        value: Array<number>;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface EnumFilter {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: Array<string>;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface PresentFilter {
        /**
         * pr: present (has value), np: not present
         */
        op: 'pr' | 'np';

        type: 'present';

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface DoNotCall {
        op: 'eq';

        type: 'boolean';

        value: boolean;
      }

      export interface StringFilter {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }

      export interface PresentFilter {
        /**
         * pr: present (has value), np: not present
         */
        op: 'pr' | 'np';

        type: 'present';
      }

      export interface NumberFilter {
        /**
         * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
         * than, le: less than or equal
         */
        op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

        type: 'number';

        value: number;
      }

      export interface RangeFilter {
        /**
         * bt: between
         */
        op: 'bt';

        type: 'range';

        /**
         * [lower_bound, upper_bound]
         */
        value: Array<number>;
      }

      export interface PhoneNumber {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }
    }

    /**
     * Contacts the campaign never enrolls, whatever enrollment_filter matches.
     * Conditions are connected with OR.
     */
    export interface ExclusionFilter {
      /**
       * Skip phone numbers matching any of these entries.
       */
      campaign?: Array<ExclusionFilter.Campaign>;

      /**
       * Contacts de-selected from filter-driven enrollment, at most 1,000.
       */
      contact_id?: ExclusionFilter.ContactID;
    }

    export namespace ExclusionFilter {
      /**
       * Phone numbers enrolled in a campaign, optionally narrowed by whether the
       * campaign contacted or connected with them. Conditions are connected with AND.
       */
      export interface Campaign {
        campaign_id: string;

        /**
         * Whether the number engaged with any step of the campaign on any channel: a
         * person answered a call (voicemail excluded) or replied to a message.
         */
        connected?: Campaign.Connected;

        /**
         * Whether any step of the campaign reached out to the number on any channel,
         * answered or not.
         */
        contacted?: Campaign.Contacted;
      }

      export namespace Campaign {
        /**
         * Whether the number engaged with any step of the campaign on any channel: a
         * person answered a call (voicemail excluded) or replied to a message.
         */
        export interface Connected {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }

        /**
         * Whether any step of the campaign reached out to the number on any channel,
         * answered or not.
         */
        export interface Contacted {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }
      }

      /**
       * Contacts de-selected from filter-driven enrollment, at most 1,000.
       */
      export interface ContactID {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: unknown;
      }
    }
  }

  /**
   * The numbers the campaign dials from, how it picks one, and how fast it dials. On
   * update an omitted field is kept and null clears it.
   */
  export interface NumberConfig {
    /**
     * Concurrent calls this campaign may hold. Absent means no per-campaign
     * reservation and org limits apply.
     */
    max_concurrency?: number | null;

    /**
     * Calls per second, keyed by telephony provider.
     */
    max_cps_by_provider?: { [key: string]: number } | null;

    /**
     * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
     * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
     */
    number_auto_fill_config?: NumberConfig.NumberAutoFillConfig | null;

    /**
     * Source numbers to dial from, keyed by number. Every number must be owned by this
     * organization. At most 3000 entries.
     */
    number_pool?: { [key: string]: NumberConfig.NumberPool } | null;

    number_rotation_mode?: 'round_robin' | 'local_presence' | null;
  }

  export namespace NumberConfig {
    /**
     * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
     * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
     */
    export interface NumberAutoFillConfig {
      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      CA?: NumberAutoFillConfig.Ca;

      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      US?: NumberAutoFillConfig.Us;
    }

    export namespace NumberAutoFillConfig {
      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      export interface Ca {
        /**
         * Regular numbers with no area-code preference.
         */
        regular?: number;

        /**
         * Toll-free numbers with no prefix preference.
         */
        toll_free?: number;

        [k: string]: number | undefined;
      }

      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      export interface Us {
        /**
         * Regular numbers with no area-code preference.
         */
        regular?: number;

        /**
         * Toll-free numbers with no prefix preference.
         */
        toll_free?: number;

        [k: string]: number | undefined;
      }
    }

    export interface NumberPool {
      /**
       * Countries and area codes this number serves.
       */
      coverage: Array<NumberPool.Coverage>;

      /**
       * Whether this number also serves leads no coverage entry covers.
       */
      others?: boolean;
    }

    export namespace NumberPool {
      export interface Coverage {
        area_codes: Array<string>;

        country: string;
      }
    }
  }
}

/**
 * A campaign with its sequence, as create-campaign, get-campaign and
 * update-campaign return it. list-campaign returns CampaignResponse.
 */
export interface CampaignGetResponse {
  /**
   * Unique id of the campaign.
   */
  campaign_id: string;

  campaign_type: 'one_time' | 'always_on';

  created_timestamp: number;

  /**
   * Name of the campaign.
   */
  name: string;

  sequence: CampaignGetResponse.Sequence;

  /**
   * launching lasts from launch until enrollment ends, when the campaign becomes
   * running or scheduled. stopped and completed are terminal. Re-running a campaign
   * means duplicating it.
   */
  status: 'draft' | 'launching' | 'scheduled' | 'running' | 'paused' | 'stopped' | 'completed';

  user_modified_timestamp: number;

  campaign_contact_validation_config?: CampaignGetResponse.CampaignContactValidationConfig | null;

  /**
   * Which contacts the campaign enrolls.
   */
  contact_source?: CampaignGetResponse.ContactSource;

  /**
   * Creation-wizard page the draft is parked on. Present only while status is draft,
   * and only a bookmark - the server does not enforce step ordering.
   */
  draft_step?: 'contacts' | 'validation' | 'setup' | 'sequence' | 'review';

  /**
   * The numbers the campaign dials from, how it picks one, and how fast it dials. On
   * update an omitted field is kept and null clears it.
   */
  number_config?: CampaignGetResponse.NumberConfig;

  /**
   * When the campaign is armed to start, as a Unix timestamp in milliseconds.
   * Written once by launch, so it is absent while the campaign is a draft.
   */
  scheduled_timestamp?: number;
}

export namespace CampaignGetResponse {
  export interface Sequence {
    /**
     * The same value as the owning campaign's campaign_id.
     */
    campaign_sequence_id?: string;

    /**
     * When the sequence may reach a contact, in the contact's local time. In a
     * sequence patch, omitted fields stay unchanged and null clears
     * exclude_holiday_dates.
     */
    contact_window?: Sequence.ContactWindow;

    created_timestamp?: number;

    enable_callback?: boolean;

    enable_double_dial?: boolean;

    fallback_timezone?: string;

    /**
     * Outcomes evaluated on every node.
     */
    global_outcomes?: Array<Sequence.GlobalOutcome>;

    /**
     * Nodes keyed by campaign_sequence_node_id.
     */
    nodes?: { [key: string]: Sequence.Nodes };

    org_id?: string;

    start_node_id?: string;

    timezone_source?: Sequence.Type | Sequence.UnionMember1 | Sequence.UnionMember2;

    user_modified_timestamp?: number;
  }

  export namespace Sequence {
    /**
     * When the sequence may reach a contact, in the contact's local time. In a
     * sequence patch, omitted fields stay unchanged and null clears
     * exclude_holiday_dates.
     */
    export interface ContactWindow {
      exclude_holiday_dates?: ContactWindow.CampaignSequenceHolidayExclusion | unknown;

      /**
       * Launch requires at least one rule.
       */
      rules?: Array<ContactWindow.Rule>;
    }

    export namespace ContactWindow {
      export interface CampaignSequenceHolidayExclusion {
        dates: Array<string>;

        type: 'static';
      }

      /**
       * A window on one day of the week, from start to end in minutes after midnight.
       * 1440 is the end of the day, and start must be less than end.
       */
      export interface Rule {
        /**
         * Day of week. Matches server-side DayOfWeek enum.
         */
        day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

        end: number;

        start: number;
      }
    }

    export interface GlobalOutcome {
      /**
       * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
       * campaign may leave it empty or unresolved until launch.
       */
      destination_node_id: string;

      name: string;

      outcome_id: string;

      transition_condition: GlobalOutcome.CampaignSequencePromptCondition | GlobalOutcome.EquationCondition;

      contact_field_mapping?: Array<GlobalOutcome.ContactFieldMapping>;

      delay_ms?: number;
    }

    export namespace GlobalOutcome {
      export interface CampaignSequencePromptCondition {
        /**
         * Prompt condition text. Must be non-empty to launch.
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';
      }

      export namespace EquationCondition {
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

      export interface ContactFieldMapping {
        /**
         * Contact field to set. Any contact field except phone_number and contact_memory.
         * do_not_call can only be set to true.
         */
        contact_field_name: string;

        value: string | number | boolean;
      }
    }

    export interface Nodes {
      attempts: Array<Nodes.Attempt>;

      campaign_sequence_node_id: string;

      else_outcome: Nodes.ElseOutcome;

      name: string;

      node_type: 'phone_call' | 'sms';

      outcomes: Array<Nodes.Outcome>;

      inbound_agent?: Nodes.InboundAgent;

      outbound_agent?: Nodes.OutboundAgent;
    }

    export namespace Nodes {
      export interface Attempt {
        delay_ms: number;

        /**
         * Voice-only; ignored on sms nodes.
         */
        voicemail_override?: Attempt.VoicemailOverride | null;
      }

      export namespace Attempt {
        /**
         * Voice-only; ignored on sms nodes.
         */
        export interface VoicemailOverride {
          action:
            | VoicemailOverride.VoicemailActionPrompt
            | VoicemailOverride.VoicemailActionStaticText
            | VoicemailOverride.VoicemailActionHangup
            | VoicemailOverride.VoicemailActionBridgeTransfer;

          detection_prompt?: string | null;
        }

        export namespace VoicemailOverride {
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

      export interface ElseOutcome {
        /**
         * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
         * campaign may leave it empty or unresolved until launch.
         */
        destination_node_id: string;

        name: string;

        outcome_id: string;

        transition_condition:
          | ElseOutcome.CampaignSequencePromptCondition
          | ElseOutcome.EquationCondition
          | ElseOutcome.UnionMember2;

        contact_field_mapping?: Array<ElseOutcome.ContactFieldMapping>;

        delay_ms?: number;
      }

      export namespace ElseOutcome {
        export interface CampaignSequencePromptCondition {
          /**
           * Prompt condition text. Must be non-empty to launch.
           */
          prompt: string;

          type: 'prompt';
        }

        export interface EquationCondition {
          equations: Array<EquationCondition.Equation>;

          operator: '||' | '&&';

          type: 'equation';

          prompt?: 'Else';
        }

        export namespace EquationCondition {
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

        export interface UnionMember2 {
          prompt: 'Else';

          type: 'prompt';
        }

        export interface ContactFieldMapping {
          /**
           * Contact field to set. Any contact field except phone_number and contact_memory.
           * do_not_call can only be set to true.
           */
          contact_field_name: string;

          value: string | number | boolean;
        }
      }

      export interface Outcome {
        /**
         * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
         * campaign may leave it empty or unresolved until launch.
         */
        destination_node_id: string;

        name: string;

        outcome_id: string;

        transition_condition: Outcome.CampaignSequencePromptCondition | Outcome.EquationCondition;

        contact_field_mapping?: Array<Outcome.ContactFieldMapping>;

        delay_ms?: number;
      }

      export namespace Outcome {
        export interface CampaignSequencePromptCondition {
          /**
           * Prompt condition text. Must be non-empty to launch.
           */
          prompt: string;

          type: 'prompt';
        }

        export interface EquationCondition {
          equations: Array<EquationCondition.Equation>;

          operator: '||' | '&&';

          type: 'equation';
        }

        export namespace EquationCondition {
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

        export interface ContactFieldMapping {
          /**
           * Contact field to set. Any contact field except phone_number and contact_memory.
           * do_not_call can only be set to true.
           */
          contact_field_name: string;

          value: string | number | boolean;
        }
      }

      export interface InboundAgent {
        agent_id: string;

        type: 'const';

        version?: string | number;
      }

      export interface OutboundAgent {
        agent_id: string;

        type: 'const';

        version?: string | number;
      }
    }

    export interface Type {
      type: 'auto_detect';
    }

    export interface UnionMember1 {
      type: 'dynamic_variable';

      variable_name: string;
    }

    export interface UnionMember2 {
      timezone: string;

      type: 'const';
    }
  }

  export interface CampaignContactValidationConfig {
    /**
     * Extra contact fields to dedup on.
     */
    additional_dedup?: Array<string>;

    /**
     * Do-not-call registry scrub scope.
     */
    dnc?: CampaignContactValidationConfig.Dnc;

    /**
     * Exclude contacts marked do not call in Retell Contacts.
     */
    internal_dnc?: boolean;

    /**
     * Mobile is never filterable.
     */
    line_type?: CampaignContactValidationConfig.LineType;

    rnd?: CampaignContactValidationConfig.Rnd;

    /**
     * Cross-check against TCPA litigation databases.
     */
    tcpa?: boolean;
  }

  export namespace CampaignContactValidationConfig {
    /**
     * Do-not-call registry scrub scope.
     */
    export interface Dnc {
      federal?: boolean;

      states?: boolean;
    }

    /**
     * Mobile is never filterable.
     */
    export interface LineType {
      filter_landline?: boolean;

      filter_voip?: boolean;
    }

    export interface Rnd {
      consent_age_days: number;
    }
  }

  /**
   * Which contacts the campaign enrolls.
   */
  export interface ContactSource {
    /**
     * Contact filter, same shape as list-contacts filter_criteria. All keys optional
     * and AND'd together.
     */
    enrollment_filter: ContactSource.EnrollmentFilter | null;

    type: 'contact';

    /**
     * Contacts the campaign never enrolls, whatever enrollment_filter matches.
     * Conditions are connected with OR.
     */
    exclusion_filter?: ContactSource.ExclusionFilter;
  }

  export namespace ContactSource {
    /**
     * Contact filter, same shape as list-contacts filter_criteria. All keys optional
     * and AND'd together.
     */
    export interface EnrollmentFilter {
      contact_id?: EnrollmentFilter.ContactID;

      /**
       * Match contacts that have any of the listed tag IDs.
       */
      contact_tag_ids?: EnrollmentFilter.ContactTagIDs;

      custom_fields?: Array<
        | EnrollmentFilter.StringFilter
        | EnrollmentFilter.NumberFilter
        | EnrollmentFilter.BooleanFilter
        | EnrollmentFilter.RangeFilter
        | EnrollmentFilter.EnumFilter
        | EnrollmentFilter.PresentFilter
      >;

      do_not_call?: EnrollmentFilter.DoNotCall;

      external_id?: EnrollmentFilter.StringFilter | EnrollmentFilter.PresentFilter;

      last_conversation_timestamp?: EnrollmentFilter.NumberFilter | EnrollmentFilter.RangeFilter;

      phone_number?: EnrollmentFilter.PhoneNumber;
    }

    export namespace EnrollmentFilter {
      export interface ContactID {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }

      /**
       * Match contacts that have any of the listed tag IDs.
       */
      export interface ContactTagIDs {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: Array<string>;
      }

      export interface StringFilter {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface NumberFilter {
        /**
         * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
         * than, le: less than or equal
         */
        op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

        type: 'number';

        value: number;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface BooleanFilter {
        op: 'eq';

        type: 'boolean';

        value: boolean;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface RangeFilter {
        /**
         * bt: between
         */
        op: 'bt';

        type: 'range';

        /**
         * [lower_bound, upper_bound]
         */
        value: Array<number>;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface EnumFilter {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: Array<string>;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface PresentFilter {
        /**
         * pr: present (has value), np: not present
         */
        op: 'pr' | 'np';

        type: 'present';

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface DoNotCall {
        op: 'eq';

        type: 'boolean';

        value: boolean;
      }

      export interface StringFilter {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }

      export interface PresentFilter {
        /**
         * pr: present (has value), np: not present
         */
        op: 'pr' | 'np';

        type: 'present';
      }

      export interface NumberFilter {
        /**
         * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
         * than, le: less than or equal
         */
        op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

        type: 'number';

        value: number;
      }

      export interface RangeFilter {
        /**
         * bt: between
         */
        op: 'bt';

        type: 'range';

        /**
         * [lower_bound, upper_bound]
         */
        value: Array<number>;
      }

      export interface PhoneNumber {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }
    }

    /**
     * Contacts the campaign never enrolls, whatever enrollment_filter matches.
     * Conditions are connected with OR.
     */
    export interface ExclusionFilter {
      /**
       * Skip phone numbers matching any of these entries.
       */
      campaign?: Array<ExclusionFilter.Campaign>;

      /**
       * Contacts de-selected from filter-driven enrollment, at most 1,000.
       */
      contact_id?: ExclusionFilter.ContactID;
    }

    export namespace ExclusionFilter {
      /**
       * Phone numbers enrolled in a campaign, optionally narrowed by whether the
       * campaign contacted or connected with them. Conditions are connected with AND.
       */
      export interface Campaign {
        campaign_id: string;

        /**
         * Whether the number engaged with any step of the campaign on any channel: a
         * person answered a call (voicemail excluded) or replied to a message.
         */
        connected?: Campaign.Connected;

        /**
         * Whether any step of the campaign reached out to the number on any channel,
         * answered or not.
         */
        contacted?: Campaign.Contacted;
      }

      export namespace Campaign {
        /**
         * Whether the number engaged with any step of the campaign on any channel: a
         * person answered a call (voicemail excluded) or replied to a message.
         */
        export interface Connected {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }

        /**
         * Whether any step of the campaign reached out to the number on any channel,
         * answered or not.
         */
        export interface Contacted {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }
      }

      /**
       * Contacts de-selected from filter-driven enrollment, at most 1,000.
       */
      export interface ContactID {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: unknown;
      }
    }
  }

  /**
   * The numbers the campaign dials from, how it picks one, and how fast it dials. On
   * update an omitted field is kept and null clears it.
   */
  export interface NumberConfig {
    /**
     * Concurrent calls this campaign may hold. Absent means no per-campaign
     * reservation and org limits apply.
     */
    max_concurrency?: number | null;

    /**
     * Calls per second, keyed by telephony provider.
     */
    max_cps_by_provider?: { [key: string]: number } | null;

    /**
     * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
     * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
     */
    number_auto_fill_config?: NumberConfig.NumberAutoFillConfig | null;

    /**
     * Source numbers to dial from, keyed by number. Every number must be owned by this
     * organization. At most 3000 entries.
     */
    number_pool?: { [key: string]: NumberConfig.NumberPool } | null;

    number_rotation_mode?: 'round_robin' | 'local_presence' | null;
  }

  export namespace NumberConfig {
    /**
     * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
     * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
     */
    export interface NumberAutoFillConfig {
      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      CA?: NumberAutoFillConfig.Ca;

      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      US?: NumberAutoFillConfig.Us;
    }

    export namespace NumberAutoFillConfig {
      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      export interface Ca {
        /**
         * Regular numbers with no area-code preference.
         */
        regular?: number;

        /**
         * Toll-free numbers with no prefix preference.
         */
        toll_free?: number;

        [k: string]: number | undefined;
      }

      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      export interface Us {
        /**
         * Regular numbers with no area-code preference.
         */
        regular?: number;

        /**
         * Toll-free numbers with no prefix preference.
         */
        toll_free?: number;

        [k: string]: number | undefined;
      }
    }

    export interface NumberPool {
      /**
       * Countries and area codes this number serves.
       */
      coverage: Array<NumberPool.Coverage>;

      /**
       * Whether this number also serves leads no coverage entry covers.
       */
      others?: boolean;
    }

    export namespace NumberPool {
      export interface Coverage {
        area_codes: Array<string>;

        country: string;
      }
    }
  }
}

export interface CampaignLaunchResponse {
  campaign_id?: string;
}

export interface CampaignPauseResponse {
  campaign_id?: string;

  status?: 'paused';
}

export interface CampaignPurchaseNumbersResponse {
  /**
   * Unique id of the campaign.
   */
  campaign_id: string;

  campaign_type: 'one_time' | 'always_on';

  created_timestamp: number;

  /**
   * Name of the campaign.
   */
  name: string;

  /**
   * Numbers bought, keyed like number_auto_fill_config.
   */
  purchased: { [key: string]: { [key: string]: Array<string> } };

  /**
   * launching lasts from launch until enrollment ends, when the campaign becomes
   * running or scheduled. stopped and completed are terminal. Re-running a campaign
   * means duplicating it.
   */
  status: 'draft' | 'launching' | 'scheduled' | 'running' | 'paused' | 'stopped' | 'completed';

  user_modified_timestamp: number;

  campaign_contact_validation_config?: CampaignPurchaseNumbersResponse.CampaignContactValidationConfig | null;

  /**
   * Which contacts the campaign enrolls.
   */
  contact_source?: CampaignPurchaseNumbersResponse.ContactSource;

  /**
   * Creation-wizard page the draft is parked on. Present only while status is draft,
   * and only a bookmark - the server does not enforce step ordering.
   */
  draft_step?: 'contacts' | 'validation' | 'setup' | 'sequence' | 'review';

  /**
   * The numbers the campaign dials from, how it picks one, and how fast it dials. On
   * update an omitted field is kept and null clears it.
   */
  number_config?: CampaignPurchaseNumbersResponse.NumberConfig;

  /**
   * When the campaign is armed to start, as a Unix timestamp in milliseconds.
   * Written once by launch, so it is absent while the campaign is a draft.
   */
  scheduled_timestamp?: number;
}

export namespace CampaignPurchaseNumbersResponse {
  export interface CampaignContactValidationConfig {
    /**
     * Extra contact fields to dedup on.
     */
    additional_dedup?: Array<string>;

    /**
     * Do-not-call registry scrub scope.
     */
    dnc?: CampaignContactValidationConfig.Dnc;

    /**
     * Exclude contacts marked do not call in Retell Contacts.
     */
    internal_dnc?: boolean;

    /**
     * Mobile is never filterable.
     */
    line_type?: CampaignContactValidationConfig.LineType;

    rnd?: CampaignContactValidationConfig.Rnd;

    /**
     * Cross-check against TCPA litigation databases.
     */
    tcpa?: boolean;
  }

  export namespace CampaignContactValidationConfig {
    /**
     * Do-not-call registry scrub scope.
     */
    export interface Dnc {
      federal?: boolean;

      states?: boolean;
    }

    /**
     * Mobile is never filterable.
     */
    export interface LineType {
      filter_landline?: boolean;

      filter_voip?: boolean;
    }

    export interface Rnd {
      consent_age_days: number;
    }
  }

  /**
   * Which contacts the campaign enrolls.
   */
  export interface ContactSource {
    /**
     * Contact filter, same shape as list-contacts filter_criteria. All keys optional
     * and AND'd together.
     */
    enrollment_filter: ContactSource.EnrollmentFilter | null;

    type: 'contact';

    /**
     * Contacts the campaign never enrolls, whatever enrollment_filter matches.
     * Conditions are connected with OR.
     */
    exclusion_filter?: ContactSource.ExclusionFilter;
  }

  export namespace ContactSource {
    /**
     * Contact filter, same shape as list-contacts filter_criteria. All keys optional
     * and AND'd together.
     */
    export interface EnrollmentFilter {
      contact_id?: EnrollmentFilter.ContactID;

      /**
       * Match contacts that have any of the listed tag IDs.
       */
      contact_tag_ids?: EnrollmentFilter.ContactTagIDs;

      custom_fields?: Array<
        | EnrollmentFilter.StringFilter
        | EnrollmentFilter.NumberFilter
        | EnrollmentFilter.BooleanFilter
        | EnrollmentFilter.RangeFilter
        | EnrollmentFilter.EnumFilter
        | EnrollmentFilter.PresentFilter
      >;

      do_not_call?: EnrollmentFilter.DoNotCall;

      external_id?: EnrollmentFilter.StringFilter | EnrollmentFilter.PresentFilter;

      last_conversation_timestamp?: EnrollmentFilter.NumberFilter | EnrollmentFilter.RangeFilter;

      phone_number?: EnrollmentFilter.PhoneNumber;
    }

    export namespace EnrollmentFilter {
      export interface ContactID {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }

      /**
       * Match contacts that have any of the listed tag IDs.
       */
      export interface ContactTagIDs {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: Array<string>;
      }

      export interface StringFilter {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface NumberFilter {
        /**
         * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
         * than, le: less than or equal
         */
        op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

        type: 'number';

        value: number;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface BooleanFilter {
        op: 'eq';

        type: 'boolean';

        value: boolean;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface RangeFilter {
        /**
         * bt: between
         */
        op: 'bt';

        type: 'range';

        /**
         * [lower_bound, upper_bound]
         */
        value: Array<number>;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface EnumFilter {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: Array<string>;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface PresentFilter {
        /**
         * pr: present (has value), np: not present
         */
        op: 'pr' | 'np';

        type: 'present';

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface DoNotCall {
        op: 'eq';

        type: 'boolean';

        value: boolean;
      }

      export interface StringFilter {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }

      export interface PresentFilter {
        /**
         * pr: present (has value), np: not present
         */
        op: 'pr' | 'np';

        type: 'present';
      }

      export interface NumberFilter {
        /**
         * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
         * than, le: less than or equal
         */
        op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

        type: 'number';

        value: number;
      }

      export interface RangeFilter {
        /**
         * bt: between
         */
        op: 'bt';

        type: 'range';

        /**
         * [lower_bound, upper_bound]
         */
        value: Array<number>;
      }

      export interface PhoneNumber {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }
    }

    /**
     * Contacts the campaign never enrolls, whatever enrollment_filter matches.
     * Conditions are connected with OR.
     */
    export interface ExclusionFilter {
      /**
       * Skip phone numbers matching any of these entries.
       */
      campaign?: Array<ExclusionFilter.Campaign>;

      /**
       * Contacts de-selected from filter-driven enrollment, at most 1,000.
       */
      contact_id?: ExclusionFilter.ContactID;
    }

    export namespace ExclusionFilter {
      /**
       * Phone numbers enrolled in a campaign, optionally narrowed by whether the
       * campaign contacted or connected with them. Conditions are connected with AND.
       */
      export interface Campaign {
        campaign_id: string;

        /**
         * Whether the number engaged with any step of the campaign on any channel: a
         * person answered a call (voicemail excluded) or replied to a message.
         */
        connected?: Campaign.Connected;

        /**
         * Whether any step of the campaign reached out to the number on any channel,
         * answered or not.
         */
        contacted?: Campaign.Contacted;
      }

      export namespace Campaign {
        /**
         * Whether the number engaged with any step of the campaign on any channel: a
         * person answered a call (voicemail excluded) or replied to a message.
         */
        export interface Connected {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }

        /**
         * Whether any step of the campaign reached out to the number on any channel,
         * answered or not.
         */
        export interface Contacted {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }
      }

      /**
       * Contacts de-selected from filter-driven enrollment, at most 1,000.
       */
      export interface ContactID {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: unknown;
      }
    }
  }

  /**
   * The numbers the campaign dials from, how it picks one, and how fast it dials. On
   * update an omitted field is kept and null clears it.
   */
  export interface NumberConfig {
    /**
     * Concurrent calls this campaign may hold. Absent means no per-campaign
     * reservation and org limits apply.
     */
    max_concurrency?: number | null;

    /**
     * Calls per second, keyed by telephony provider.
     */
    max_cps_by_provider?: { [key: string]: number } | null;

    /**
     * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
     * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
     */
    number_auto_fill_config?: NumberConfig.NumberAutoFillConfig | null;

    /**
     * Source numbers to dial from, keyed by number. Every number must be owned by this
     * organization. At most 3000 entries.
     */
    number_pool?: { [key: string]: NumberConfig.NumberPool } | null;

    number_rotation_mode?: 'round_robin' | 'local_presence' | null;
  }

  export namespace NumberConfig {
    /**
     * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
     * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
     */
    export interface NumberAutoFillConfig {
      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      CA?: NumberAutoFillConfig.Ca;

      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      US?: NumberAutoFillConfig.Us;
    }

    export namespace NumberAutoFillConfig {
      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      export interface Ca {
        /**
         * Regular numbers with no area-code preference.
         */
        regular?: number;

        /**
         * Toll-free numbers with no prefix preference.
         */
        toll_free?: number;

        [k: string]: number | undefined;
      }

      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      export interface Us {
        /**
         * Regular numbers with no area-code preference.
         */
        regular?: number;

        /**
         * Toll-free numbers with no prefix preference.
         */
        toll_free?: number;

        [k: string]: number | undefined;
      }
    }

    export interface NumberPool {
      /**
       * Countries and area codes this number serves.
       */
      coverage: Array<NumberPool.Coverage>;

      /**
       * Whether this number also serves leads no coverage entry covers.
       */
      others?: boolean;
    }

    export namespace NumberPool {
      export interface Coverage {
        area_codes: Array<string>;

        country: string;
      }
    }
  }
}

export interface CampaignResumeResponse {
  campaign_id?: string;

  status?: 'running' | 'scheduled';
}

export interface CampaignStopResponse {
  campaign_id?: string;

  status?: 'stopped';
}

/**
 * A campaign with its sequence, as create-campaign, get-campaign and
 * update-campaign return it. list-campaign returns CampaignResponse.
 */
export interface CampaignUploadAndLaunchResponse {
  /**
   * Unique id of the campaign.
   */
  campaign_id: string;

  campaign_type: 'one_time' | 'always_on';

  created_timestamp: number;

  /**
   * Name of the campaign.
   */
  name: string;

  sequence: CampaignUploadAndLaunchResponse.Sequence;

  /**
   * launching lasts from launch until enrollment ends, when the campaign becomes
   * running or scheduled. stopped and completed are terminal. Re-running a campaign
   * means duplicating it.
   */
  status: 'draft' | 'launching' | 'scheduled' | 'running' | 'paused' | 'stopped' | 'completed';

  user_modified_timestamp: number;

  campaign_contact_validation_config?: CampaignUploadAndLaunchResponse.CampaignContactValidationConfig | null;

  /**
   * Which contacts the campaign enrolls.
   */
  contact_source?: CampaignUploadAndLaunchResponse.ContactSource;

  /**
   * Creation-wizard page the draft is parked on. Present only while status is draft,
   * and only a bookmark - the server does not enforce step ordering.
   */
  draft_step?: 'contacts' | 'validation' | 'setup' | 'sequence' | 'review';

  /**
   * The numbers the campaign dials from, how it picks one, and how fast it dials. On
   * update an omitted field is kept and null clears it.
   */
  number_config?: CampaignUploadAndLaunchResponse.NumberConfig;

  /**
   * When the campaign is armed to start, as a Unix timestamp in milliseconds.
   * Written once by launch, so it is absent while the campaign is a draft.
   */
  scheduled_timestamp?: number;
}

export namespace CampaignUploadAndLaunchResponse {
  export interface Sequence {
    /**
     * The same value as the owning campaign's campaign_id.
     */
    campaign_sequence_id?: string;

    /**
     * When the sequence may reach a contact, in the contact's local time. In a
     * sequence patch, omitted fields stay unchanged and null clears
     * exclude_holiday_dates.
     */
    contact_window?: Sequence.ContactWindow;

    created_timestamp?: number;

    enable_callback?: boolean;

    enable_double_dial?: boolean;

    fallback_timezone?: string;

    /**
     * Outcomes evaluated on every node.
     */
    global_outcomes?: Array<Sequence.GlobalOutcome>;

    /**
     * Nodes keyed by campaign_sequence_node_id.
     */
    nodes?: { [key: string]: Sequence.Nodes };

    org_id?: string;

    start_node_id?: string;

    timezone_source?: Sequence.Type | Sequence.UnionMember1 | Sequence.UnionMember2;

    user_modified_timestamp?: number;
  }

  export namespace Sequence {
    /**
     * When the sequence may reach a contact, in the contact's local time. In a
     * sequence patch, omitted fields stay unchanged and null clears
     * exclude_holiday_dates.
     */
    export interface ContactWindow {
      exclude_holiday_dates?: ContactWindow.CampaignSequenceHolidayExclusion | unknown;

      /**
       * Launch requires at least one rule.
       */
      rules?: Array<ContactWindow.Rule>;
    }

    export namespace ContactWindow {
      export interface CampaignSequenceHolidayExclusion {
        dates: Array<string>;

        type: 'static';
      }

      /**
       * A window on one day of the week, from start to end in minutes after midnight.
       * 1440 is the end of the day, and start must be less than end.
       */
      export interface Rule {
        /**
         * Day of week. Matches server-side DayOfWeek enum.
         */
        day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

        end: number;

        start: number;
      }
    }

    export interface GlobalOutcome {
      /**
       * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
       * campaign may leave it empty or unresolved until launch.
       */
      destination_node_id: string;

      name: string;

      outcome_id: string;

      transition_condition: GlobalOutcome.CampaignSequencePromptCondition | GlobalOutcome.EquationCondition;

      contact_field_mapping?: Array<GlobalOutcome.ContactFieldMapping>;

      delay_ms?: number;
    }

    export namespace GlobalOutcome {
      export interface CampaignSequencePromptCondition {
        /**
         * Prompt condition text. Must be non-empty to launch.
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';
      }

      export namespace EquationCondition {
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

      export interface ContactFieldMapping {
        /**
         * Contact field to set. Any contact field except phone_number and contact_memory.
         * do_not_call can only be set to true.
         */
        contact_field_name: string;

        value: string | number | boolean;
      }
    }

    export interface Nodes {
      attempts: Array<Nodes.Attempt>;

      campaign_sequence_node_id: string;

      else_outcome: Nodes.ElseOutcome;

      name: string;

      node_type: 'phone_call' | 'sms';

      outcomes: Array<Nodes.Outcome>;

      inbound_agent?: Nodes.InboundAgent;

      outbound_agent?: Nodes.OutboundAgent;
    }

    export namespace Nodes {
      export interface Attempt {
        delay_ms: number;

        /**
         * Voice-only; ignored on sms nodes.
         */
        voicemail_override?: Attempt.VoicemailOverride | null;
      }

      export namespace Attempt {
        /**
         * Voice-only; ignored on sms nodes.
         */
        export interface VoicemailOverride {
          action:
            | VoicemailOverride.VoicemailActionPrompt
            | VoicemailOverride.VoicemailActionStaticText
            | VoicemailOverride.VoicemailActionHangup
            | VoicemailOverride.VoicemailActionBridgeTransfer;

          detection_prompt?: string | null;
        }

        export namespace VoicemailOverride {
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

      export interface ElseOutcome {
        /**
         * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
         * campaign may leave it empty or unresolved until launch.
         */
        destination_node_id: string;

        name: string;

        outcome_id: string;

        transition_condition:
          | ElseOutcome.CampaignSequencePromptCondition
          | ElseOutcome.EquationCondition
          | ElseOutcome.UnionMember2;

        contact_field_mapping?: Array<ElseOutcome.ContactFieldMapping>;

        delay_ms?: number;
      }

      export namespace ElseOutcome {
        export interface CampaignSequencePromptCondition {
          /**
           * Prompt condition text. Must be non-empty to launch.
           */
          prompt: string;

          type: 'prompt';
        }

        export interface EquationCondition {
          equations: Array<EquationCondition.Equation>;

          operator: '||' | '&&';

          type: 'equation';

          prompt?: 'Else';
        }

        export namespace EquationCondition {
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

        export interface UnionMember2 {
          prompt: 'Else';

          type: 'prompt';
        }

        export interface ContactFieldMapping {
          /**
           * Contact field to set. Any contact field except phone_number and contact_memory.
           * do_not_call can only be set to true.
           */
          contact_field_name: string;

          value: string | number | boolean;
        }
      }

      export interface Outcome {
        /**
         * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
         * campaign may leave it empty or unresolved until launch.
         */
        destination_node_id: string;

        name: string;

        outcome_id: string;

        transition_condition: Outcome.CampaignSequencePromptCondition | Outcome.EquationCondition;

        contact_field_mapping?: Array<Outcome.ContactFieldMapping>;

        delay_ms?: number;
      }

      export namespace Outcome {
        export interface CampaignSequencePromptCondition {
          /**
           * Prompt condition text. Must be non-empty to launch.
           */
          prompt: string;

          type: 'prompt';
        }

        export interface EquationCondition {
          equations: Array<EquationCondition.Equation>;

          operator: '||' | '&&';

          type: 'equation';
        }

        export namespace EquationCondition {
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

        export interface ContactFieldMapping {
          /**
           * Contact field to set. Any contact field except phone_number and contact_memory.
           * do_not_call can only be set to true.
           */
          contact_field_name: string;

          value: string | number | boolean;
        }
      }

      export interface InboundAgent {
        agent_id: string;

        type: 'const';

        version?: string | number;
      }

      export interface OutboundAgent {
        agent_id: string;

        type: 'const';

        version?: string | number;
      }
    }

    export interface Type {
      type: 'auto_detect';
    }

    export interface UnionMember1 {
      type: 'dynamic_variable';

      variable_name: string;
    }

    export interface UnionMember2 {
      timezone: string;

      type: 'const';
    }
  }

  export interface CampaignContactValidationConfig {
    /**
     * Extra contact fields to dedup on.
     */
    additional_dedup?: Array<string>;

    /**
     * Do-not-call registry scrub scope.
     */
    dnc?: CampaignContactValidationConfig.Dnc;

    /**
     * Exclude contacts marked do not call in Retell Contacts.
     */
    internal_dnc?: boolean;

    /**
     * Mobile is never filterable.
     */
    line_type?: CampaignContactValidationConfig.LineType;

    rnd?: CampaignContactValidationConfig.Rnd;

    /**
     * Cross-check against TCPA litigation databases.
     */
    tcpa?: boolean;
  }

  export namespace CampaignContactValidationConfig {
    /**
     * Do-not-call registry scrub scope.
     */
    export interface Dnc {
      federal?: boolean;

      states?: boolean;
    }

    /**
     * Mobile is never filterable.
     */
    export interface LineType {
      filter_landline?: boolean;

      filter_voip?: boolean;
    }

    export interface Rnd {
      consent_age_days: number;
    }
  }

  /**
   * Which contacts the campaign enrolls.
   */
  export interface ContactSource {
    /**
     * Contact filter, same shape as list-contacts filter_criteria. All keys optional
     * and AND'd together.
     */
    enrollment_filter: ContactSource.EnrollmentFilter | null;

    type: 'contact';

    /**
     * Contacts the campaign never enrolls, whatever enrollment_filter matches.
     * Conditions are connected with OR.
     */
    exclusion_filter?: ContactSource.ExclusionFilter;
  }

  export namespace ContactSource {
    /**
     * Contact filter, same shape as list-contacts filter_criteria. All keys optional
     * and AND'd together.
     */
    export interface EnrollmentFilter {
      contact_id?: EnrollmentFilter.ContactID;

      /**
       * Match contacts that have any of the listed tag IDs.
       */
      contact_tag_ids?: EnrollmentFilter.ContactTagIDs;

      custom_fields?: Array<
        | EnrollmentFilter.StringFilter
        | EnrollmentFilter.NumberFilter
        | EnrollmentFilter.BooleanFilter
        | EnrollmentFilter.RangeFilter
        | EnrollmentFilter.EnumFilter
        | EnrollmentFilter.PresentFilter
      >;

      do_not_call?: EnrollmentFilter.DoNotCall;

      external_id?: EnrollmentFilter.StringFilter | EnrollmentFilter.PresentFilter;

      last_conversation_timestamp?: EnrollmentFilter.NumberFilter | EnrollmentFilter.RangeFilter;

      phone_number?: EnrollmentFilter.PhoneNumber;
    }

    export namespace EnrollmentFilter {
      export interface ContactID {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }

      /**
       * Match contacts that have any of the listed tag IDs.
       */
      export interface ContactTagIDs {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: Array<string>;
      }

      export interface StringFilter {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface NumberFilter {
        /**
         * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
         * than, le: less than or equal
         */
        op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

        type: 'number';

        value: number;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface BooleanFilter {
        op: 'eq';

        type: 'boolean';

        value: boolean;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface RangeFilter {
        /**
         * bt: between
         */
        op: 'bt';

        type: 'range';

        /**
         * [lower_bound, upper_bound]
         */
        value: Array<number>;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface EnumFilter {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: Array<string>;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface PresentFilter {
        /**
         * pr: present (has value), np: not present
         */
        op: 'pr' | 'np';

        type: 'present';

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface DoNotCall {
        op: 'eq';

        type: 'boolean';

        value: boolean;
      }

      export interface StringFilter {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }

      export interface PresentFilter {
        /**
         * pr: present (has value), np: not present
         */
        op: 'pr' | 'np';

        type: 'present';
      }

      export interface NumberFilter {
        /**
         * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
         * than, le: less than or equal
         */
        op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

        type: 'number';

        value: number;
      }

      export interface RangeFilter {
        /**
         * bt: between
         */
        op: 'bt';

        type: 'range';

        /**
         * [lower_bound, upper_bound]
         */
        value: Array<number>;
      }

      export interface PhoneNumber {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }
    }

    /**
     * Contacts the campaign never enrolls, whatever enrollment_filter matches.
     * Conditions are connected with OR.
     */
    export interface ExclusionFilter {
      /**
       * Skip phone numbers matching any of these entries.
       */
      campaign?: Array<ExclusionFilter.Campaign>;

      /**
       * Contacts de-selected from filter-driven enrollment, at most 1,000.
       */
      contact_id?: ExclusionFilter.ContactID;
    }

    export namespace ExclusionFilter {
      /**
       * Phone numbers enrolled in a campaign, optionally narrowed by whether the
       * campaign contacted or connected with them. Conditions are connected with AND.
       */
      export interface Campaign {
        campaign_id: string;

        /**
         * Whether the number engaged with any step of the campaign on any channel: a
         * person answered a call (voicemail excluded) or replied to a message.
         */
        connected?: Campaign.Connected;

        /**
         * Whether any step of the campaign reached out to the number on any channel,
         * answered or not.
         */
        contacted?: Campaign.Contacted;
      }

      export namespace Campaign {
        /**
         * Whether the number engaged with any step of the campaign on any channel: a
         * person answered a call (voicemail excluded) or replied to a message.
         */
        export interface Connected {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }

        /**
         * Whether any step of the campaign reached out to the number on any channel,
         * answered or not.
         */
        export interface Contacted {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }
      }

      /**
       * Contacts de-selected from filter-driven enrollment, at most 1,000.
       */
      export interface ContactID {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: unknown;
      }
    }
  }

  /**
   * The numbers the campaign dials from, how it picks one, and how fast it dials. On
   * update an omitted field is kept and null clears it.
   */
  export interface NumberConfig {
    /**
     * Concurrent calls this campaign may hold. Absent means no per-campaign
     * reservation and org limits apply.
     */
    max_concurrency?: number | null;

    /**
     * Calls per second, keyed by telephony provider.
     */
    max_cps_by_provider?: { [key: string]: number } | null;

    /**
     * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
     * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
     */
    number_auto_fill_config?: NumberConfig.NumberAutoFillConfig | null;

    /**
     * Source numbers to dial from, keyed by number. Every number must be owned by this
     * organization. At most 3000 entries.
     */
    number_pool?: { [key: string]: NumberConfig.NumberPool } | null;

    number_rotation_mode?: 'round_robin' | 'local_presence' | null;
  }

  export namespace NumberConfig {
    /**
     * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
     * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
     */
    export interface NumberAutoFillConfig {
      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      CA?: NumberAutoFillConfig.Ca;

      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      US?: NumberAutoFillConfig.Us;
    }

    export namespace NumberAutoFillConfig {
      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      export interface Ca {
        /**
         * Regular numbers with no area-code preference.
         */
        regular?: number;

        /**
         * Toll-free numbers with no prefix preference.
         */
        toll_free?: number;

        [k: string]: number | undefined;
      }

      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      export interface Us {
        /**
         * Regular numbers with no area-code preference.
         */
        regular?: number;

        /**
         * Toll-free numbers with no prefix preference.
         */
        toll_free?: number;

        [k: string]: number | undefined;
      }
    }

    export interface NumberPool {
      /**
       * Countries and area codes this number serves.
       */
      coverage: Array<NumberPool.Coverage>;

      /**
       * Whether this number also serves leads no coverage entry covers.
       */
      others?: boolean;
    }

    export namespace NumberPool {
      export interface Coverage {
        area_codes: Array<string>;

        country: string;
      }
    }
  }
}

export interface CampaignValidateResponse {
  /**
   * Reasons launch-campaign would reject this campaign. Empty when the campaign is
   * ready to launch.
   */
  problems: Array<string>;
}

export type CampaignCreateParams =
  | CampaignCreateParams.Variant0
  | CampaignCreateParams.Variant1
  | CampaignCreateParams.Variant2;

export declare namespace CampaignCreateParams {
  export interface Variant0 {
    campaign_contact_validation_config?: Variant0.CampaignContactValidationConfig | null;

    /**
     * one_time dials a fixed enrolled list and completes. always_on stays running and
     * enrolls contacts as they are created or updated.
     */
    campaign_type?: 'one_time' | 'always_on';

    /**
     * Which contacts the campaign enrolls.
     */
    contact_source?: Variant0.ContactSource;

    /**
     * Creation-wizard page the draft is parked on. A bookmark only - the server does
     * not enforce step ordering.
     */
    draft_step?: 'contacts' | 'validation' | 'setup' | 'sequence' | 'review';

    /**
     * Name of the campaign. Only used for your own reference.
     */
    name?: string;

    /**
     * The numbers the campaign dials from, how it picks one, and how fast it dials. On
     * update an omitted field is kept and null clears it.
     */
    number_config?: Variant0.NumberConfig;

    /**
     * Unix timestamp in milliseconds. Required when schedule_type is scheduled; must
     * be in the future.
     */
    schedule_timestamp?: number;

    /**
     * Launch the campaign in this request, now or at schedule_timestamp. Omit to
     * create a draft, which places no calls until launch-campaign launches it.
     */
    schedule_type?: 'now' | 'scheduled';

    /**
     * Sequence fields, all optional. Omitted fields stay unchanged, null clears an
     * optional field.
     */
    sequence?: Variant0.Sequence;
  }

  export namespace Variant0 {
    export interface CampaignContactValidationConfig {
      /**
       * Extra contact fields to dedup on.
       */
      additional_dedup?: Array<string>;

      /**
       * Do-not-call registry scrub scope.
       */
      dnc?: CampaignContactValidationConfig.Dnc;

      /**
       * Exclude contacts marked do not call in Retell Contacts.
       */
      internal_dnc?: boolean;

      /**
       * Mobile is never filterable.
       */
      line_type?: CampaignContactValidationConfig.LineType;

      rnd?: CampaignContactValidationConfig.Rnd;

      /**
       * Cross-check against TCPA litigation databases.
       */
      tcpa?: boolean;
    }

    export namespace CampaignContactValidationConfig {
      /**
       * Do-not-call registry scrub scope.
       */
      export interface Dnc {
        federal?: boolean;

        states?: boolean;
      }

      /**
       * Mobile is never filterable.
       */
      export interface LineType {
        filter_landline?: boolean;

        filter_voip?: boolean;
      }

      export interface Rnd {
        consent_age_days: number;
      }
    }

    /**
     * Which contacts the campaign enrolls.
     */
    export interface ContactSource {
      /**
       * Contact filter, same shape as list-contacts filter_criteria. All keys optional
       * and AND'd together.
       */
      enrollment_filter: ContactSource.EnrollmentFilter | null;

      type: 'contact';

      /**
       * Contacts the campaign never enrolls, whatever enrollment_filter matches.
       * Conditions are connected with OR.
       */
      exclusion_filter?: ContactSource.ExclusionFilter;
    }

    export namespace ContactSource {
      /**
       * Contact filter, same shape as list-contacts filter_criteria. All keys optional
       * and AND'd together.
       */
      export interface EnrollmentFilter {
        contact_id?: EnrollmentFilter.ContactID;

        /**
         * Match contacts that have any of the listed tag IDs.
         */
        contact_tag_ids?: EnrollmentFilter.ContactTagIDs;

        custom_fields?: Array<
          | EnrollmentFilter.StringFilter
          | EnrollmentFilter.NumberFilter
          | EnrollmentFilter.BooleanFilter
          | EnrollmentFilter.RangeFilter
          | EnrollmentFilter.EnumFilter
          | EnrollmentFilter.PresentFilter
        >;

        do_not_call?: EnrollmentFilter.DoNotCall;

        external_id?: EnrollmentFilter.StringFilter | EnrollmentFilter.PresentFilter;

        last_conversation_timestamp?: EnrollmentFilter.NumberFilter | EnrollmentFilter.RangeFilter;

        phone_number?: EnrollmentFilter.PhoneNumber;
      }

      export namespace EnrollmentFilter {
        export interface ContactID {
          /**
           * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
           */
          op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

          type: 'string';

          value: string;
        }

        /**
         * Match contacts that have any of the listed tag IDs.
         */
        export interface ContactTagIDs {
          /**
           * in: value is one of the listed values
           */
          op: 'in';

          type: 'enum';

          value: Array<string>;
        }

        export interface StringFilter {
          /**
           * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
           */
          op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

          type: 'string';

          value: string;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface NumberFilter {
          /**
           * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
           * than, le: less than or equal
           */
          op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

          type: 'number';

          value: number;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface BooleanFilter {
          op: 'eq';

          type: 'boolean';

          value: boolean;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface RangeFilter {
          /**
           * bt: between
           */
          op: 'bt';

          type: 'range';

          /**
           * [lower_bound, upper_bound]
           */
          value: Array<number>;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface EnumFilter {
          /**
           * in: value is one of the listed values
           */
          op: 'in';

          type: 'enum';

          value: Array<string>;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface PresentFilter {
          /**
           * pr: present (has value), np: not present
           */
          op: 'pr' | 'np';

          type: 'present';

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface DoNotCall {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }

        export interface StringFilter {
          /**
           * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
           */
          op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

          type: 'string';

          value: string;
        }

        export interface PresentFilter {
          /**
           * pr: present (has value), np: not present
           */
          op: 'pr' | 'np';

          type: 'present';
        }

        export interface NumberFilter {
          /**
           * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
           * than, le: less than or equal
           */
          op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

          type: 'number';

          value: number;
        }

        export interface RangeFilter {
          /**
           * bt: between
           */
          op: 'bt';

          type: 'range';

          /**
           * [lower_bound, upper_bound]
           */
          value: Array<number>;
        }

        export interface PhoneNumber {
          /**
           * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
           */
          op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

          type: 'string';

          value: string;
        }
      }

      /**
       * Contacts the campaign never enrolls, whatever enrollment_filter matches.
       * Conditions are connected with OR.
       */
      export interface ExclusionFilter {
        /**
         * Skip phone numbers matching any of these entries.
         */
        campaign?: Array<ExclusionFilter.Campaign>;

        /**
         * Contacts de-selected from filter-driven enrollment, at most 1,000.
         */
        contact_id?: ExclusionFilter.ContactID;
      }

      export namespace ExclusionFilter {
        /**
         * Phone numbers enrolled in a campaign, optionally narrowed by whether the
         * campaign contacted or connected with them. Conditions are connected with AND.
         */
        export interface Campaign {
          campaign_id: string;

          /**
           * Whether the number engaged with any step of the campaign on any channel: a
           * person answered a call (voicemail excluded) or replied to a message.
           */
          connected?: Campaign.Connected;

          /**
           * Whether any step of the campaign reached out to the number on any channel,
           * answered or not.
           */
          contacted?: Campaign.Contacted;
        }

        export namespace Campaign {
          /**
           * Whether the number engaged with any step of the campaign on any channel: a
           * person answered a call (voicemail excluded) or replied to a message.
           */
          export interface Connected {
            op: 'eq';

            type: 'boolean';

            value: boolean;
          }

          /**
           * Whether any step of the campaign reached out to the number on any channel,
           * answered or not.
           */
          export interface Contacted {
            op: 'eq';

            type: 'boolean';

            value: boolean;
          }
        }

        /**
         * Contacts de-selected from filter-driven enrollment, at most 1,000.
         */
        export interface ContactID {
          /**
           * in: value is one of the listed values
           */
          op: 'in';

          type: 'enum';

          value: unknown;
        }
      }
    }

    /**
     * The numbers the campaign dials from, how it picks one, and how fast it dials. On
     * update an omitted field is kept and null clears it.
     */
    export interface NumberConfig {
      /**
       * Concurrent calls this campaign may hold. Absent means no per-campaign
       * reservation and org limits apply.
       */
      max_concurrency?: number | null;

      /**
       * Calls per second, keyed by telephony provider.
       */
      max_cps_by_provider?: { [key: string]: number } | null;

      /**
       * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
       * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
       */
      number_auto_fill_config?: NumberConfig.NumberAutoFillConfig | null;

      /**
       * Source numbers to dial from, keyed by number. Every number must be owned by this
       * organization. At most 3000 entries.
       */
      number_pool?: { [key: string]: NumberConfig.NumberPool } | null;

      number_rotation_mode?: 'round_robin' | 'local_presence' | null;
    }

    export namespace NumberConfig {
      /**
       * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
       * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
       */
      export interface NumberAutoFillConfig {
        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        CA?: NumberAutoFillConfig.Ca;

        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        US?: NumberAutoFillConfig.Us;
      }

      export namespace NumberAutoFillConfig {
        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        export interface Ca {
          /**
           * Regular numbers with no area-code preference.
           */
          regular?: number;

          /**
           * Toll-free numbers with no prefix preference.
           */
          toll_free?: number;

          [k: string]: number | undefined;
        }

        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        export interface Us {
          /**
           * Regular numbers with no area-code preference.
           */
          regular?: number;

          /**
           * Toll-free numbers with no prefix preference.
           */
          toll_free?: number;

          [k: string]: number | undefined;
        }
      }

      export interface NumberPool {
        /**
         * Countries and area codes this number serves.
         */
        coverage: Array<NumberPool.Coverage>;

        /**
         * Whether this number also serves leads no coverage entry covers.
         */
        others?: boolean;
      }

      export namespace NumberPool {
        export interface Coverage {
          area_codes: Array<string>;

          country: string;
        }
      }
    }

    /**
     * Sequence fields, all optional. Omitted fields stay unchanged, null clears an
     * optional field.
     */
    export interface Sequence {
      /**
       * When the sequence may reach a contact, in the contact's local time. In a
       * sequence patch, omitted fields stay unchanged and null clears
       * exclude_holiday_dates.
       */
      contact_window?: Sequence.ContactWindow;

      enable_callback?: boolean;

      enable_double_dial?: boolean;

      fallback_timezone?: string;

      global_outcomes?: Array<Sequence.GlobalOutcome>;

      /**
       * Nodes keyed by campaign_sequence_node_id. A complete node replaces or adds that
       * node, null deletes it, and omitted nodes remain unchanged.
       */
      nodes?: { [key: string]: Sequence.CampaignSequenceNode | unknown };

      start_node_id?: string;

      timezone_source?: Sequence.Type | Sequence.UnionMember1 | Sequence.UnionMember2;
    }

    export namespace Sequence {
      /**
       * When the sequence may reach a contact, in the contact's local time. In a
       * sequence patch, omitted fields stay unchanged and null clears
       * exclude_holiday_dates.
       */
      export interface ContactWindow {
        exclude_holiday_dates?: ContactWindow.CampaignSequenceHolidayExclusion | unknown;

        /**
         * Launch requires at least one rule.
         */
        rules?: Array<ContactWindow.Rule>;
      }

      export namespace ContactWindow {
        export interface CampaignSequenceHolidayExclusion {
          dates: Array<string>;

          type: 'static';
        }

        /**
         * A window on one day of the week, from start to end in minutes after midnight.
         * 1440 is the end of the day, and start must be less than end.
         */
        export interface Rule {
          /**
           * Day of week. Matches server-side DayOfWeek enum.
           */
          day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

          end: number;

          start: number;
        }
      }

      export interface GlobalOutcome {
        /**
         * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
         * campaign may leave it empty or unresolved until launch.
         */
        destination_node_id: string;

        name: string;

        outcome_id: string;

        transition_condition: GlobalOutcome.CampaignSequencePromptCondition | GlobalOutcome.EquationCondition;

        contact_field_mapping?: Array<GlobalOutcome.ContactFieldMapping>;

        delay_ms?: number;
      }

      export namespace GlobalOutcome {
        export interface CampaignSequencePromptCondition {
          /**
           * Prompt condition text. Must be non-empty to launch.
           */
          prompt: string;

          type: 'prompt';
        }

        export interface EquationCondition {
          equations: Array<EquationCondition.Equation>;

          operator: '||' | '&&';

          type: 'equation';
        }

        export namespace EquationCondition {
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

        export interface ContactFieldMapping {
          /**
           * Contact field to set. Any contact field except phone_number and contact_memory.
           * do_not_call can only be set to true.
           */
          contact_field_name: string;

          value: string | number | boolean;
        }
      }

      export interface CampaignSequenceNode {
        attempts: Array<CampaignSequenceNode.Attempt>;

        campaign_sequence_node_id: string;

        else_outcome: CampaignSequenceNode.ElseOutcome;

        name: string;

        node_type: 'phone_call' | 'sms';

        outcomes: Array<CampaignSequenceNode.Outcome>;

        inbound_agent?: CampaignSequenceNode.InboundAgent;

        outbound_agent?: CampaignSequenceNode.OutboundAgent;
      }

      export namespace CampaignSequenceNode {
        export interface Attempt {
          delay_ms: number;

          /**
           * Voice-only; ignored on sms nodes.
           */
          voicemail_override?: Attempt.VoicemailOverride | null;
        }

        export namespace Attempt {
          /**
           * Voice-only; ignored on sms nodes.
           */
          export interface VoicemailOverride {
            action:
              | VoicemailOverride.VoicemailActionPrompt
              | VoicemailOverride.VoicemailActionStaticText
              | VoicemailOverride.VoicemailActionHangup
              | VoicemailOverride.VoicemailActionBridgeTransfer;

            detection_prompt?: string | null;
          }

          export namespace VoicemailOverride {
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

        export interface ElseOutcome {
          /**
           * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
           * campaign may leave it empty or unresolved until launch.
           */
          destination_node_id: string;

          name: string;

          outcome_id: string;

          transition_condition:
            | ElseOutcome.CampaignSequencePromptCondition
            | ElseOutcome.EquationCondition
            | ElseOutcome.UnionMember2;

          contact_field_mapping?: Array<ElseOutcome.ContactFieldMapping>;

          delay_ms?: number;
        }

        export namespace ElseOutcome {
          export interface CampaignSequencePromptCondition {
            /**
             * Prompt condition text. Must be non-empty to launch.
             */
            prompt: string;

            type: 'prompt';
          }

          export interface EquationCondition {
            equations: Array<EquationCondition.Equation>;

            operator: '||' | '&&';

            type: 'equation';

            prompt?: 'Else';
          }

          export namespace EquationCondition {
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

          export interface UnionMember2 {
            prompt: 'Else';

            type: 'prompt';
          }

          export interface ContactFieldMapping {
            /**
             * Contact field to set. Any contact field except phone_number and contact_memory.
             * do_not_call can only be set to true.
             */
            contact_field_name: string;

            value: string | number | boolean;
          }
        }

        export interface Outcome {
          /**
           * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
           * campaign may leave it empty or unresolved until launch.
           */
          destination_node_id: string;

          name: string;

          outcome_id: string;

          transition_condition: Outcome.CampaignSequencePromptCondition | Outcome.EquationCondition;

          contact_field_mapping?: Array<Outcome.ContactFieldMapping>;

          delay_ms?: number;
        }

        export namespace Outcome {
          export interface CampaignSequencePromptCondition {
            /**
             * Prompt condition text. Must be non-empty to launch.
             */
            prompt: string;

            type: 'prompt';
          }

          export interface EquationCondition {
            equations: Array<EquationCondition.Equation>;

            operator: '||' | '&&';

            type: 'equation';
          }

          export namespace EquationCondition {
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

          export interface ContactFieldMapping {
            /**
             * Contact field to set. Any contact field except phone_number and contact_memory.
             * do_not_call can only be set to true.
             */
            contact_field_name: string;

            value: string | number | boolean;
          }
        }

        export interface InboundAgent {
          agent_id: string;

          type: 'const';

          version?: string | number;
        }

        export interface OutboundAgent {
          agent_id: string;

          type: 'const';

          version?: string | number;
        }
      }

      export interface Type {
        type: 'auto_detect';
      }

      export interface UnionMember1 {
        type: 'dynamic_variable';

        variable_name: string;
      }

      export interface UnionMember2 {
        timezone: string;

        type: 'const';
      }
    }
  }

  export interface Variant1 {
    schedule_type: 'now';

    campaign_contact_validation_config?: Variant1.CampaignContactValidationConfig | null;

    /**
     * one_time dials a fixed enrolled list and completes. always_on stays running and
     * enrolls contacts as they are created or updated.
     */
    campaign_type?: 'one_time' | 'always_on';

    /**
     * Which contacts the campaign enrolls.
     */
    contact_source?: Variant1.ContactSource;

    /**
     * Creation-wizard page the draft is parked on. A bookmark only - the server does
     * not enforce step ordering.
     */
    draft_step?: 'contacts' | 'validation' | 'setup' | 'sequence' | 'review';

    /**
     * Name of the campaign. Only used for your own reference.
     */
    name?: string;

    /**
     * The numbers the campaign dials from, how it picks one, and how fast it dials. On
     * update an omitted field is kept and null clears it.
     */
    number_config?: Variant1.NumberConfig;

    /**
     * Unix timestamp in milliseconds. Required when schedule_type is scheduled; must
     * be in the future.
     */
    schedule_timestamp?: number;

    /**
     * Sequence fields, all optional. Omitted fields stay unchanged, null clears an
     * optional field.
     */
    sequence?: Variant1.Sequence;
  }

  export namespace Variant1 {
    export interface CampaignContactValidationConfig {
      /**
       * Extra contact fields to dedup on.
       */
      additional_dedup?: Array<string>;

      /**
       * Do-not-call registry scrub scope.
       */
      dnc?: CampaignContactValidationConfig.Dnc;

      /**
       * Exclude contacts marked do not call in Retell Contacts.
       */
      internal_dnc?: boolean;

      /**
       * Mobile is never filterable.
       */
      line_type?: CampaignContactValidationConfig.LineType;

      rnd?: CampaignContactValidationConfig.Rnd;

      /**
       * Cross-check against TCPA litigation databases.
       */
      tcpa?: boolean;
    }

    export namespace CampaignContactValidationConfig {
      /**
       * Do-not-call registry scrub scope.
       */
      export interface Dnc {
        federal?: boolean;

        states?: boolean;
      }

      /**
       * Mobile is never filterable.
       */
      export interface LineType {
        filter_landline?: boolean;

        filter_voip?: boolean;
      }

      export interface Rnd {
        consent_age_days: number;
      }
    }

    /**
     * Which contacts the campaign enrolls.
     */
    export interface ContactSource {
      /**
       * Contact filter, same shape as list-contacts filter_criteria. All keys optional
       * and AND'd together.
       */
      enrollment_filter: ContactSource.EnrollmentFilter | null;

      type: 'contact';

      /**
       * Contacts the campaign never enrolls, whatever enrollment_filter matches.
       * Conditions are connected with OR.
       */
      exclusion_filter?: ContactSource.ExclusionFilter;
    }

    export namespace ContactSource {
      /**
       * Contact filter, same shape as list-contacts filter_criteria. All keys optional
       * and AND'd together.
       */
      export interface EnrollmentFilter {
        contact_id?: EnrollmentFilter.ContactID;

        /**
         * Match contacts that have any of the listed tag IDs.
         */
        contact_tag_ids?: EnrollmentFilter.ContactTagIDs;

        custom_fields?: Array<
          | EnrollmentFilter.StringFilter
          | EnrollmentFilter.NumberFilter
          | EnrollmentFilter.BooleanFilter
          | EnrollmentFilter.RangeFilter
          | EnrollmentFilter.EnumFilter
          | EnrollmentFilter.PresentFilter
        >;

        do_not_call?: EnrollmentFilter.DoNotCall;

        external_id?: EnrollmentFilter.StringFilter | EnrollmentFilter.PresentFilter;

        last_conversation_timestamp?: EnrollmentFilter.NumberFilter | EnrollmentFilter.RangeFilter;

        phone_number?: EnrollmentFilter.PhoneNumber;
      }

      export namespace EnrollmentFilter {
        export interface ContactID {
          /**
           * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
           */
          op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

          type: 'string';

          value: string;
        }

        /**
         * Match contacts that have any of the listed tag IDs.
         */
        export interface ContactTagIDs {
          /**
           * in: value is one of the listed values
           */
          op: 'in';

          type: 'enum';

          value: Array<string>;
        }

        export interface StringFilter {
          /**
           * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
           */
          op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

          type: 'string';

          value: string;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface NumberFilter {
          /**
           * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
           * than, le: less than or equal
           */
          op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

          type: 'number';

          value: number;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface BooleanFilter {
          op: 'eq';

          type: 'boolean';

          value: boolean;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface RangeFilter {
          /**
           * bt: between
           */
          op: 'bt';

          type: 'range';

          /**
           * [lower_bound, upper_bound]
           */
          value: Array<number>;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface EnumFilter {
          /**
           * in: value is one of the listed values
           */
          op: 'in';

          type: 'enum';

          value: Array<string>;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface PresentFilter {
          /**
           * pr: present (has value), np: not present
           */
          op: 'pr' | 'np';

          type: 'present';

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface DoNotCall {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }

        export interface StringFilter {
          /**
           * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
           */
          op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

          type: 'string';

          value: string;
        }

        export interface PresentFilter {
          /**
           * pr: present (has value), np: not present
           */
          op: 'pr' | 'np';

          type: 'present';
        }

        export interface NumberFilter {
          /**
           * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
           * than, le: less than or equal
           */
          op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

          type: 'number';

          value: number;
        }

        export interface RangeFilter {
          /**
           * bt: between
           */
          op: 'bt';

          type: 'range';

          /**
           * [lower_bound, upper_bound]
           */
          value: Array<number>;
        }

        export interface PhoneNumber {
          /**
           * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
           */
          op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

          type: 'string';

          value: string;
        }
      }

      /**
       * Contacts the campaign never enrolls, whatever enrollment_filter matches.
       * Conditions are connected with OR.
       */
      export interface ExclusionFilter {
        /**
         * Skip phone numbers matching any of these entries.
         */
        campaign?: Array<ExclusionFilter.Campaign>;

        /**
         * Contacts de-selected from filter-driven enrollment, at most 1,000.
         */
        contact_id?: ExclusionFilter.ContactID;
      }

      export namespace ExclusionFilter {
        /**
         * Phone numbers enrolled in a campaign, optionally narrowed by whether the
         * campaign contacted or connected with them. Conditions are connected with AND.
         */
        export interface Campaign {
          campaign_id: string;

          /**
           * Whether the number engaged with any step of the campaign on any channel: a
           * person answered a call (voicemail excluded) or replied to a message.
           */
          connected?: Campaign.Connected;

          /**
           * Whether any step of the campaign reached out to the number on any channel,
           * answered or not.
           */
          contacted?: Campaign.Contacted;
        }

        export namespace Campaign {
          /**
           * Whether the number engaged with any step of the campaign on any channel: a
           * person answered a call (voicemail excluded) or replied to a message.
           */
          export interface Connected {
            op: 'eq';

            type: 'boolean';

            value: boolean;
          }

          /**
           * Whether any step of the campaign reached out to the number on any channel,
           * answered or not.
           */
          export interface Contacted {
            op: 'eq';

            type: 'boolean';

            value: boolean;
          }
        }

        /**
         * Contacts de-selected from filter-driven enrollment, at most 1,000.
         */
        export interface ContactID {
          /**
           * in: value is one of the listed values
           */
          op: 'in';

          type: 'enum';

          value: unknown;
        }
      }
    }

    /**
     * The numbers the campaign dials from, how it picks one, and how fast it dials. On
     * update an omitted field is kept and null clears it.
     */
    export interface NumberConfig {
      /**
       * Concurrent calls this campaign may hold. Absent means no per-campaign
       * reservation and org limits apply.
       */
      max_concurrency?: number | null;

      /**
       * Calls per second, keyed by telephony provider.
       */
      max_cps_by_provider?: { [key: string]: number } | null;

      /**
       * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
       * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
       */
      number_auto_fill_config?: NumberConfig.NumberAutoFillConfig | null;

      /**
       * Source numbers to dial from, keyed by number. Every number must be owned by this
       * organization. At most 3000 entries.
       */
      number_pool?: { [key: string]: NumberConfig.NumberPool } | null;

      number_rotation_mode?: 'round_robin' | 'local_presence' | null;
    }

    export namespace NumberConfig {
      /**
       * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
       * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
       */
      export interface NumberAutoFillConfig {
        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        CA?: NumberAutoFillConfig.Ca;

        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        US?: NumberAutoFillConfig.Us;
      }

      export namespace NumberAutoFillConfig {
        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        export interface Ca {
          /**
           * Regular numbers with no area-code preference.
           */
          regular?: number;

          /**
           * Toll-free numbers with no prefix preference.
           */
          toll_free?: number;

          [k: string]: number | undefined;
        }

        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        export interface Us {
          /**
           * Regular numbers with no area-code preference.
           */
          regular?: number;

          /**
           * Toll-free numbers with no prefix preference.
           */
          toll_free?: number;

          [k: string]: number | undefined;
        }
      }

      export interface NumberPool {
        /**
         * Countries and area codes this number serves.
         */
        coverage: Array<NumberPool.Coverage>;

        /**
         * Whether this number also serves leads no coverage entry covers.
         */
        others?: boolean;
      }

      export namespace NumberPool {
        export interface Coverage {
          area_codes: Array<string>;

          country: string;
        }
      }
    }

    /**
     * Sequence fields, all optional. Omitted fields stay unchanged, null clears an
     * optional field.
     */
    export interface Sequence {
      /**
       * When the sequence may reach a contact, in the contact's local time. In a
       * sequence patch, omitted fields stay unchanged and null clears
       * exclude_holiday_dates.
       */
      contact_window?: Sequence.ContactWindow;

      enable_callback?: boolean;

      enable_double_dial?: boolean;

      fallback_timezone?: string;

      global_outcomes?: Array<Sequence.GlobalOutcome>;

      /**
       * Nodes keyed by campaign_sequence_node_id. A complete node replaces or adds that
       * node, null deletes it, and omitted nodes remain unchanged.
       */
      nodes?: { [key: string]: Sequence.CampaignSequenceNode | unknown };

      start_node_id?: string;

      timezone_source?: Sequence.Type | Sequence.UnionMember1 | Sequence.UnionMember2;
    }

    export namespace Sequence {
      /**
       * When the sequence may reach a contact, in the contact's local time. In a
       * sequence patch, omitted fields stay unchanged and null clears
       * exclude_holiday_dates.
       */
      export interface ContactWindow {
        exclude_holiday_dates?: ContactWindow.CampaignSequenceHolidayExclusion | unknown;

        /**
         * Launch requires at least one rule.
         */
        rules?: Array<ContactWindow.Rule>;
      }

      export namespace ContactWindow {
        export interface CampaignSequenceHolidayExclusion {
          dates: Array<string>;

          type: 'static';
        }

        /**
         * A window on one day of the week, from start to end in minutes after midnight.
         * 1440 is the end of the day, and start must be less than end.
         */
        export interface Rule {
          /**
           * Day of week. Matches server-side DayOfWeek enum.
           */
          day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

          end: number;

          start: number;
        }
      }

      export interface GlobalOutcome {
        /**
         * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
         * campaign may leave it empty or unresolved until launch.
         */
        destination_node_id: string;

        name: string;

        outcome_id: string;

        transition_condition: GlobalOutcome.CampaignSequencePromptCondition | GlobalOutcome.EquationCondition;

        contact_field_mapping?: Array<GlobalOutcome.ContactFieldMapping>;

        delay_ms?: number;
      }

      export namespace GlobalOutcome {
        export interface CampaignSequencePromptCondition {
          /**
           * Prompt condition text. Must be non-empty to launch.
           */
          prompt: string;

          type: 'prompt';
        }

        export interface EquationCondition {
          equations: Array<EquationCondition.Equation>;

          operator: '||' | '&&';

          type: 'equation';
        }

        export namespace EquationCondition {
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

        export interface ContactFieldMapping {
          /**
           * Contact field to set. Any contact field except phone_number and contact_memory.
           * do_not_call can only be set to true.
           */
          contact_field_name: string;

          value: string | number | boolean;
        }
      }

      export interface CampaignSequenceNode {
        attempts: Array<CampaignSequenceNode.Attempt>;

        campaign_sequence_node_id: string;

        else_outcome: CampaignSequenceNode.ElseOutcome;

        name: string;

        node_type: 'phone_call' | 'sms';

        outcomes: Array<CampaignSequenceNode.Outcome>;

        inbound_agent?: CampaignSequenceNode.InboundAgent;

        outbound_agent?: CampaignSequenceNode.OutboundAgent;
      }

      export namespace CampaignSequenceNode {
        export interface Attempt {
          delay_ms: number;

          /**
           * Voice-only; ignored on sms nodes.
           */
          voicemail_override?: Attempt.VoicemailOverride | null;
        }

        export namespace Attempt {
          /**
           * Voice-only; ignored on sms nodes.
           */
          export interface VoicemailOverride {
            action:
              | VoicemailOverride.VoicemailActionPrompt
              | VoicemailOverride.VoicemailActionStaticText
              | VoicemailOverride.VoicemailActionHangup
              | VoicemailOverride.VoicemailActionBridgeTransfer;

            detection_prompt?: string | null;
          }

          export namespace VoicemailOverride {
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

        export interface ElseOutcome {
          /**
           * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
           * campaign may leave it empty or unresolved until launch.
           */
          destination_node_id: string;

          name: string;

          outcome_id: string;

          transition_condition:
            | ElseOutcome.CampaignSequencePromptCondition
            | ElseOutcome.EquationCondition
            | ElseOutcome.UnionMember2;

          contact_field_mapping?: Array<ElseOutcome.ContactFieldMapping>;

          delay_ms?: number;
        }

        export namespace ElseOutcome {
          export interface CampaignSequencePromptCondition {
            /**
             * Prompt condition text. Must be non-empty to launch.
             */
            prompt: string;

            type: 'prompt';
          }

          export interface EquationCondition {
            equations: Array<EquationCondition.Equation>;

            operator: '||' | '&&';

            type: 'equation';

            prompt?: 'Else';
          }

          export namespace EquationCondition {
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

          export interface UnionMember2 {
            prompt: 'Else';

            type: 'prompt';
          }

          export interface ContactFieldMapping {
            /**
             * Contact field to set. Any contact field except phone_number and contact_memory.
             * do_not_call can only be set to true.
             */
            contact_field_name: string;

            value: string | number | boolean;
          }
        }

        export interface Outcome {
          /**
           * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
           * campaign may leave it empty or unresolved until launch.
           */
          destination_node_id: string;

          name: string;

          outcome_id: string;

          transition_condition: Outcome.CampaignSequencePromptCondition | Outcome.EquationCondition;

          contact_field_mapping?: Array<Outcome.ContactFieldMapping>;

          delay_ms?: number;
        }

        export namespace Outcome {
          export interface CampaignSequencePromptCondition {
            /**
             * Prompt condition text. Must be non-empty to launch.
             */
            prompt: string;

            type: 'prompt';
          }

          export interface EquationCondition {
            equations: Array<EquationCondition.Equation>;

            operator: '||' | '&&';

            type: 'equation';
          }

          export namespace EquationCondition {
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

          export interface ContactFieldMapping {
            /**
             * Contact field to set. Any contact field except phone_number and contact_memory.
             * do_not_call can only be set to true.
             */
            contact_field_name: string;

            value: string | number | boolean;
          }
        }

        export interface InboundAgent {
          agent_id: string;

          type: 'const';

          version?: string | number;
        }

        export interface OutboundAgent {
          agent_id: string;

          type: 'const';

          version?: string | number;
        }
      }

      export interface Type {
        type: 'auto_detect';
      }

      export interface UnionMember1 {
        type: 'dynamic_variable';

        variable_name: string;
      }

      export interface UnionMember2 {
        timezone: string;

        type: 'const';
      }
    }
  }

  export interface Variant2 {
    /**
     * Unix timestamp in milliseconds. Required when schedule_type is scheduled; must
     * be in the future.
     */
    schedule_timestamp: number;

    schedule_type: 'scheduled';

    campaign_contact_validation_config?: Variant2.CampaignContactValidationConfig | null;

    /**
     * one_time dials a fixed enrolled list and completes. always_on stays running and
     * enrolls contacts as they are created or updated.
     */
    campaign_type?: 'one_time' | 'always_on';

    /**
     * Which contacts the campaign enrolls.
     */
    contact_source?: Variant2.ContactSource;

    /**
     * Creation-wizard page the draft is parked on. A bookmark only - the server does
     * not enforce step ordering.
     */
    draft_step?: 'contacts' | 'validation' | 'setup' | 'sequence' | 'review';

    /**
     * Name of the campaign. Only used for your own reference.
     */
    name?: string;

    /**
     * The numbers the campaign dials from, how it picks one, and how fast it dials. On
     * update an omitted field is kept and null clears it.
     */
    number_config?: Variant2.NumberConfig;

    /**
     * Sequence fields, all optional. Omitted fields stay unchanged, null clears an
     * optional field.
     */
    sequence?: Variant2.Sequence;
  }

  export namespace Variant2 {
    export interface CampaignContactValidationConfig {
      /**
       * Extra contact fields to dedup on.
       */
      additional_dedup?: Array<string>;

      /**
       * Do-not-call registry scrub scope.
       */
      dnc?: CampaignContactValidationConfig.Dnc;

      /**
       * Exclude contacts marked do not call in Retell Contacts.
       */
      internal_dnc?: boolean;

      /**
       * Mobile is never filterable.
       */
      line_type?: CampaignContactValidationConfig.LineType;

      rnd?: CampaignContactValidationConfig.Rnd;

      /**
       * Cross-check against TCPA litigation databases.
       */
      tcpa?: boolean;
    }

    export namespace CampaignContactValidationConfig {
      /**
       * Do-not-call registry scrub scope.
       */
      export interface Dnc {
        federal?: boolean;

        states?: boolean;
      }

      /**
       * Mobile is never filterable.
       */
      export interface LineType {
        filter_landline?: boolean;

        filter_voip?: boolean;
      }

      export interface Rnd {
        consent_age_days: number;
      }
    }

    /**
     * Which contacts the campaign enrolls.
     */
    export interface ContactSource {
      /**
       * Contact filter, same shape as list-contacts filter_criteria. All keys optional
       * and AND'd together.
       */
      enrollment_filter: ContactSource.EnrollmentFilter | null;

      type: 'contact';

      /**
       * Contacts the campaign never enrolls, whatever enrollment_filter matches.
       * Conditions are connected with OR.
       */
      exclusion_filter?: ContactSource.ExclusionFilter;
    }

    export namespace ContactSource {
      /**
       * Contact filter, same shape as list-contacts filter_criteria. All keys optional
       * and AND'd together.
       */
      export interface EnrollmentFilter {
        contact_id?: EnrollmentFilter.ContactID;

        /**
         * Match contacts that have any of the listed tag IDs.
         */
        contact_tag_ids?: EnrollmentFilter.ContactTagIDs;

        custom_fields?: Array<
          | EnrollmentFilter.StringFilter
          | EnrollmentFilter.NumberFilter
          | EnrollmentFilter.BooleanFilter
          | EnrollmentFilter.RangeFilter
          | EnrollmentFilter.EnumFilter
          | EnrollmentFilter.PresentFilter
        >;

        do_not_call?: EnrollmentFilter.DoNotCall;

        external_id?: EnrollmentFilter.StringFilter | EnrollmentFilter.PresentFilter;

        last_conversation_timestamp?: EnrollmentFilter.NumberFilter | EnrollmentFilter.RangeFilter;

        phone_number?: EnrollmentFilter.PhoneNumber;
      }

      export namespace EnrollmentFilter {
        export interface ContactID {
          /**
           * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
           */
          op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

          type: 'string';

          value: string;
        }

        /**
         * Match contacts that have any of the listed tag IDs.
         */
        export interface ContactTagIDs {
          /**
           * in: value is one of the listed values
           */
          op: 'in';

          type: 'enum';

          value: Array<string>;
        }

        export interface StringFilter {
          /**
           * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
           */
          op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

          type: 'string';

          value: string;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface NumberFilter {
          /**
           * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
           * than, le: less than or equal
           */
          op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

          type: 'number';

          value: number;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface BooleanFilter {
          op: 'eq';

          type: 'boolean';

          value: boolean;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface RangeFilter {
          /**
           * bt: between
           */
          op: 'bt';

          type: 'range';

          /**
           * [lower_bound, upper_bound]
           */
          value: Array<number>;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface EnumFilter {
          /**
           * in: value is one of the listed values
           */
          op: 'in';

          type: 'enum';

          value: Array<string>;

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface PresentFilter {
          /**
           * pr: present (has value), np: not present
           */
          op: 'pr' | 'np';

          type: 'present';

          /**
           * The field name to filter on.
           */
          key?: string;
        }

        export interface DoNotCall {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }

        export interface StringFilter {
          /**
           * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
           */
          op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

          type: 'string';

          value: string;
        }

        export interface PresentFilter {
          /**
           * pr: present (has value), np: not present
           */
          op: 'pr' | 'np';

          type: 'present';
        }

        export interface NumberFilter {
          /**
           * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
           * than, le: less than or equal
           */
          op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

          type: 'number';

          value: number;
        }

        export interface RangeFilter {
          /**
           * bt: between
           */
          op: 'bt';

          type: 'range';

          /**
           * [lower_bound, upper_bound]
           */
          value: Array<number>;
        }

        export interface PhoneNumber {
          /**
           * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
           */
          op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

          type: 'string';

          value: string;
        }
      }

      /**
       * Contacts the campaign never enrolls, whatever enrollment_filter matches.
       * Conditions are connected with OR.
       */
      export interface ExclusionFilter {
        /**
         * Skip phone numbers matching any of these entries.
         */
        campaign?: Array<ExclusionFilter.Campaign>;

        /**
         * Contacts de-selected from filter-driven enrollment, at most 1,000.
         */
        contact_id?: ExclusionFilter.ContactID;
      }

      export namespace ExclusionFilter {
        /**
         * Phone numbers enrolled in a campaign, optionally narrowed by whether the
         * campaign contacted or connected with them. Conditions are connected with AND.
         */
        export interface Campaign {
          campaign_id: string;

          /**
           * Whether the number engaged with any step of the campaign on any channel: a
           * person answered a call (voicemail excluded) or replied to a message.
           */
          connected?: Campaign.Connected;

          /**
           * Whether any step of the campaign reached out to the number on any channel,
           * answered or not.
           */
          contacted?: Campaign.Contacted;
        }

        export namespace Campaign {
          /**
           * Whether the number engaged with any step of the campaign on any channel: a
           * person answered a call (voicemail excluded) or replied to a message.
           */
          export interface Connected {
            op: 'eq';

            type: 'boolean';

            value: boolean;
          }

          /**
           * Whether any step of the campaign reached out to the number on any channel,
           * answered or not.
           */
          export interface Contacted {
            op: 'eq';

            type: 'boolean';

            value: boolean;
          }
        }

        /**
         * Contacts de-selected from filter-driven enrollment, at most 1,000.
         */
        export interface ContactID {
          /**
           * in: value is one of the listed values
           */
          op: 'in';

          type: 'enum';

          value: unknown;
        }
      }
    }

    /**
     * The numbers the campaign dials from, how it picks one, and how fast it dials. On
     * update an omitted field is kept and null clears it.
     */
    export interface NumberConfig {
      /**
       * Concurrent calls this campaign may hold. Absent means no per-campaign
       * reservation and org limits apply.
       */
      max_concurrency?: number | null;

      /**
       * Calls per second, keyed by telephony provider.
       */
      max_cps_by_provider?: { [key: string]: number } | null;

      /**
       * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
       * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
       */
      number_auto_fill_config?: NumberConfig.NumberAutoFillConfig | null;

      /**
       * Source numbers to dial from, keyed by number. Every number must be owned by this
       * organization. At most 3000 entries.
       */
      number_pool?: { [key: string]: NumberConfig.NumberPool } | null;

      number_rotation_mode?: 'round_robin' | 'local_presence' | null;
    }

    export namespace NumberConfig {
      /**
       * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
       * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
       */
      export interface NumberAutoFillConfig {
        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        CA?: NumberAutoFillConfig.Ca;

        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        US?: NumberAutoFillConfig.Us;
      }

      export namespace NumberAutoFillConfig {
        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        export interface Ca {
          /**
           * Regular numbers with no area-code preference.
           */
          regular?: number;

          /**
           * Toll-free numbers with no prefix preference.
           */
          toll_free?: number;

          [k: string]: number | undefined;
        }

        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        export interface Us {
          /**
           * Regular numbers with no area-code preference.
           */
          regular?: number;

          /**
           * Toll-free numbers with no prefix preference.
           */
          toll_free?: number;

          [k: string]: number | undefined;
        }
      }

      export interface NumberPool {
        /**
         * Countries and area codes this number serves.
         */
        coverage: Array<NumberPool.Coverage>;

        /**
         * Whether this number also serves leads no coverage entry covers.
         */
        others?: boolean;
      }

      export namespace NumberPool {
        export interface Coverage {
          area_codes: Array<string>;

          country: string;
        }
      }
    }

    /**
     * Sequence fields, all optional. Omitted fields stay unchanged, null clears an
     * optional field.
     */
    export interface Sequence {
      /**
       * When the sequence may reach a contact, in the contact's local time. In a
       * sequence patch, omitted fields stay unchanged and null clears
       * exclude_holiday_dates.
       */
      contact_window?: Sequence.ContactWindow;

      enable_callback?: boolean;

      enable_double_dial?: boolean;

      fallback_timezone?: string;

      global_outcomes?: Array<Sequence.GlobalOutcome>;

      /**
       * Nodes keyed by campaign_sequence_node_id. A complete node replaces or adds that
       * node, null deletes it, and omitted nodes remain unchanged.
       */
      nodes?: { [key: string]: Sequence.CampaignSequenceNode | unknown };

      start_node_id?: string;

      timezone_source?: Sequence.Type | Sequence.UnionMember1 | Sequence.UnionMember2;
    }

    export namespace Sequence {
      /**
       * When the sequence may reach a contact, in the contact's local time. In a
       * sequence patch, omitted fields stay unchanged and null clears
       * exclude_holiday_dates.
       */
      export interface ContactWindow {
        exclude_holiday_dates?: ContactWindow.CampaignSequenceHolidayExclusion | unknown;

        /**
         * Launch requires at least one rule.
         */
        rules?: Array<ContactWindow.Rule>;
      }

      export namespace ContactWindow {
        export interface CampaignSequenceHolidayExclusion {
          dates: Array<string>;

          type: 'static';
        }

        /**
         * A window on one day of the week, from start to end in minutes after midnight.
         * 1440 is the end of the day, and start must be less than end.
         */
        export interface Rule {
          /**
           * Day of week. Matches server-side DayOfWeek enum.
           */
          day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

          end: number;

          start: number;
        }
      }

      export interface GlobalOutcome {
        /**
         * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
         * campaign may leave it empty or unresolved until launch.
         */
        destination_node_id: string;

        name: string;

        outcome_id: string;

        transition_condition: GlobalOutcome.CampaignSequencePromptCondition | GlobalOutcome.EquationCondition;

        contact_field_mapping?: Array<GlobalOutcome.ContactFieldMapping>;

        delay_ms?: number;
      }

      export namespace GlobalOutcome {
        export interface CampaignSequencePromptCondition {
          /**
           * Prompt condition text. Must be non-empty to launch.
           */
          prompt: string;

          type: 'prompt';
        }

        export interface EquationCondition {
          equations: Array<EquationCondition.Equation>;

          operator: '||' | '&&';

          type: 'equation';
        }

        export namespace EquationCondition {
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

        export interface ContactFieldMapping {
          /**
           * Contact field to set. Any contact field except phone_number and contact_memory.
           * do_not_call can only be set to true.
           */
          contact_field_name: string;

          value: string | number | boolean;
        }
      }

      export interface CampaignSequenceNode {
        attempts: Array<CampaignSequenceNode.Attempt>;

        campaign_sequence_node_id: string;

        else_outcome: CampaignSequenceNode.ElseOutcome;

        name: string;

        node_type: 'phone_call' | 'sms';

        outcomes: Array<CampaignSequenceNode.Outcome>;

        inbound_agent?: CampaignSequenceNode.InboundAgent;

        outbound_agent?: CampaignSequenceNode.OutboundAgent;
      }

      export namespace CampaignSequenceNode {
        export interface Attempt {
          delay_ms: number;

          /**
           * Voice-only; ignored on sms nodes.
           */
          voicemail_override?: Attempt.VoicemailOverride | null;
        }

        export namespace Attempt {
          /**
           * Voice-only; ignored on sms nodes.
           */
          export interface VoicemailOverride {
            action:
              | VoicemailOverride.VoicemailActionPrompt
              | VoicemailOverride.VoicemailActionStaticText
              | VoicemailOverride.VoicemailActionHangup
              | VoicemailOverride.VoicemailActionBridgeTransfer;

            detection_prompt?: string | null;
          }

          export namespace VoicemailOverride {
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

        export interface ElseOutcome {
          /**
           * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
           * campaign may leave it empty or unresolved until launch.
           */
          destination_node_id: string;

          name: string;

          outcome_id: string;

          transition_condition:
            | ElseOutcome.CampaignSequencePromptCondition
            | ElseOutcome.EquationCondition
            | ElseOutcome.UnionMember2;

          contact_field_mapping?: Array<ElseOutcome.ContactFieldMapping>;

          delay_ms?: number;
        }

        export namespace ElseOutcome {
          export interface CampaignSequencePromptCondition {
            /**
             * Prompt condition text. Must be non-empty to launch.
             */
            prompt: string;

            type: 'prompt';
          }

          export interface EquationCondition {
            equations: Array<EquationCondition.Equation>;

            operator: '||' | '&&';

            type: 'equation';

            prompt?: 'Else';
          }

          export namespace EquationCondition {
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

          export interface UnionMember2 {
            prompt: 'Else';

            type: 'prompt';
          }

          export interface ContactFieldMapping {
            /**
             * Contact field to set. Any contact field except phone_number and contact_memory.
             * do_not_call can only be set to true.
             */
            contact_field_name: string;

            value: string | number | boolean;
          }
        }

        export interface Outcome {
          /**
           * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
           * campaign may leave it empty or unresolved until launch.
           */
          destination_node_id: string;

          name: string;

          outcome_id: string;

          transition_condition: Outcome.CampaignSequencePromptCondition | Outcome.EquationCondition;

          contact_field_mapping?: Array<Outcome.ContactFieldMapping>;

          delay_ms?: number;
        }

        export namespace Outcome {
          export interface CampaignSequencePromptCondition {
            /**
             * Prompt condition text. Must be non-empty to launch.
             */
            prompt: string;

            type: 'prompt';
          }

          export interface EquationCondition {
            equations: Array<EquationCondition.Equation>;

            operator: '||' | '&&';

            type: 'equation';
          }

          export namespace EquationCondition {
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

          export interface ContactFieldMapping {
            /**
             * Contact field to set. Any contact field except phone_number and contact_memory.
             * do_not_call can only be set to true.
             */
            contact_field_name: string;

            value: string | number | boolean;
          }
        }

        export interface InboundAgent {
          agent_id: string;

          type: 'const';

          version?: string | number;
        }

        export interface OutboundAgent {
          agent_id: string;

          type: 'const';

          version?: string | number;
        }
      }

      export interface Type {
        type: 'auto_detect';
      }

      export interface UnionMember1 {
        type: 'dynamic_variable';

        variable_name: string;
      }

      export interface UnionMember2 {
        timezone: string;

        type: 'const';
      }
    }
  }
}

export interface CampaignUpdateParams {
  campaign_contact_validation_config?: CampaignUpdateParams.CampaignContactValidationConfig | null;

  /**
   * Which contacts the campaign enrolls.
   */
  contact_source?: CampaignUpdateParams.ContactSource;

  /**
   * Creation-wizard page the draft is parked on. A bookmark only - the server does
   * not enforce step ordering.
   */
  draft_step?: 'contacts' | 'validation' | 'setup' | 'sequence' | 'review';

  name?: string;

  /**
   * The numbers the campaign dials from, how it picks one, and how fast it dials. On
   * update an omitted field is kept and null clears it.
   */
  number_config?: CampaignUpdateParams.NumberConfig;

  /**
   * Sequence fields, all optional. Omitted fields stay unchanged, null clears an
   * optional field.
   */
  sequence?: CampaignUpdateParams.Sequence;
}

export namespace CampaignUpdateParams {
  export interface CampaignContactValidationConfig {
    /**
     * Extra contact fields to dedup on.
     */
    additional_dedup?: Array<string>;

    /**
     * Do-not-call registry scrub scope.
     */
    dnc?: CampaignContactValidationConfig.Dnc;

    /**
     * Exclude contacts marked do not call in Retell Contacts.
     */
    internal_dnc?: boolean;

    /**
     * Mobile is never filterable.
     */
    line_type?: CampaignContactValidationConfig.LineType;

    rnd?: CampaignContactValidationConfig.Rnd;

    /**
     * Cross-check against TCPA litigation databases.
     */
    tcpa?: boolean;
  }

  export namespace CampaignContactValidationConfig {
    /**
     * Do-not-call registry scrub scope.
     */
    export interface Dnc {
      federal?: boolean;

      states?: boolean;
    }

    /**
     * Mobile is never filterable.
     */
    export interface LineType {
      filter_landline?: boolean;

      filter_voip?: boolean;
    }

    export interface Rnd {
      consent_age_days: number;
    }
  }

  /**
   * Which contacts the campaign enrolls.
   */
  export interface ContactSource {
    /**
     * Contact filter, same shape as list-contacts filter_criteria. All keys optional
     * and AND'd together.
     */
    enrollment_filter: ContactSource.EnrollmentFilter | null;

    type: 'contact';

    /**
     * Contacts the campaign never enrolls, whatever enrollment_filter matches.
     * Conditions are connected with OR.
     */
    exclusion_filter?: ContactSource.ExclusionFilter;
  }

  export namespace ContactSource {
    /**
     * Contact filter, same shape as list-contacts filter_criteria. All keys optional
     * and AND'd together.
     */
    export interface EnrollmentFilter {
      contact_id?: EnrollmentFilter.ContactID;

      /**
       * Match contacts that have any of the listed tag IDs.
       */
      contact_tag_ids?: EnrollmentFilter.ContactTagIDs;

      custom_fields?: Array<
        | EnrollmentFilter.StringFilter
        | EnrollmentFilter.NumberFilter
        | EnrollmentFilter.BooleanFilter
        | EnrollmentFilter.RangeFilter
        | EnrollmentFilter.EnumFilter
        | EnrollmentFilter.PresentFilter
      >;

      do_not_call?: EnrollmentFilter.DoNotCall;

      external_id?: EnrollmentFilter.StringFilter | EnrollmentFilter.PresentFilter;

      last_conversation_timestamp?: EnrollmentFilter.NumberFilter | EnrollmentFilter.RangeFilter;

      phone_number?: EnrollmentFilter.PhoneNumber;
    }

    export namespace EnrollmentFilter {
      export interface ContactID {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }

      /**
       * Match contacts that have any of the listed tag IDs.
       */
      export interface ContactTagIDs {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: Array<string>;
      }

      export interface StringFilter {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface NumberFilter {
        /**
         * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
         * than, le: less than or equal
         */
        op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

        type: 'number';

        value: number;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface BooleanFilter {
        op: 'eq';

        type: 'boolean';

        value: boolean;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface RangeFilter {
        /**
         * bt: between
         */
        op: 'bt';

        type: 'range';

        /**
         * [lower_bound, upper_bound]
         */
        value: Array<number>;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface EnumFilter {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: Array<string>;

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface PresentFilter {
        /**
         * pr: present (has value), np: not present
         */
        op: 'pr' | 'np';

        type: 'present';

        /**
         * The field name to filter on.
         */
        key?: string;
      }

      export interface DoNotCall {
        op: 'eq';

        type: 'boolean';

        value: boolean;
      }

      export interface StringFilter {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }

      export interface PresentFilter {
        /**
         * pr: present (has value), np: not present
         */
        op: 'pr' | 'np';

        type: 'present';
      }

      export interface NumberFilter {
        /**
         * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
         * than, le: less than or equal
         */
        op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

        type: 'number';

        value: number;
      }

      export interface RangeFilter {
        /**
         * bt: between
         */
        op: 'bt';

        type: 'range';

        /**
         * [lower_bound, upper_bound]
         */
        value: Array<number>;
      }

      export interface PhoneNumber {
        /**
         * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
         */
        op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

        type: 'string';

        value: string;
      }
    }

    /**
     * Contacts the campaign never enrolls, whatever enrollment_filter matches.
     * Conditions are connected with OR.
     */
    export interface ExclusionFilter {
      /**
       * Skip phone numbers matching any of these entries.
       */
      campaign?: Array<ExclusionFilter.Campaign>;

      /**
       * Contacts de-selected from filter-driven enrollment, at most 1,000.
       */
      contact_id?: ExclusionFilter.ContactID;
    }

    export namespace ExclusionFilter {
      /**
       * Phone numbers enrolled in a campaign, optionally narrowed by whether the
       * campaign contacted or connected with them. Conditions are connected with AND.
       */
      export interface Campaign {
        campaign_id: string;

        /**
         * Whether the number engaged with any step of the campaign on any channel: a
         * person answered a call (voicemail excluded) or replied to a message.
         */
        connected?: Campaign.Connected;

        /**
         * Whether any step of the campaign reached out to the number on any channel,
         * answered or not.
         */
        contacted?: Campaign.Contacted;
      }

      export namespace Campaign {
        /**
         * Whether the number engaged with any step of the campaign on any channel: a
         * person answered a call (voicemail excluded) or replied to a message.
         */
        export interface Connected {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }

        /**
         * Whether any step of the campaign reached out to the number on any channel,
         * answered or not.
         */
        export interface Contacted {
          op: 'eq';

          type: 'boolean';

          value: boolean;
        }
      }

      /**
       * Contacts de-selected from filter-driven enrollment, at most 1,000.
       */
      export interface ContactID {
        /**
         * in: value is one of the listed values
         */
        op: 'in';

        type: 'enum';

        value: unknown;
      }
    }
  }

  /**
   * The numbers the campaign dials from, how it picks one, and how fast it dials. On
   * update an omitted field is kept and null clears it.
   */
  export interface NumberConfig {
    /**
     * Concurrent calls this campaign may hold. Absent means no per-campaign
     * reservation and org limits apply.
     */
    max_concurrency?: number | null;

    /**
     * Calls per second, keyed by telephony provider.
     */
    max_cps_by_provider?: { [key: string]: number } | null;

    /**
     * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
     * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
     */
    number_auto_fill_config?: NumberConfig.NumberAutoFillConfig | null;

    /**
     * Source numbers to dial from, keyed by number. Every number must be owned by this
     * organization. At most 3000 entries.
     */
    number_pool?: { [key: string]: NumberConfig.NumberPool } | null;

    number_rotation_mode?: 'round_robin' | 'local_presence' | null;
  }

  export namespace NumberConfig {
    /**
     * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
     * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
     */
    export interface NumberAutoFillConfig {
      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      CA?: NumberAutoFillConfig.Ca;

      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      US?: NumberAutoFillConfig.Us;
    }

    export namespace NumberAutoFillConfig {
      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      export interface Ca {
        /**
         * Regular numbers with no area-code preference.
         */
        regular?: number;

        /**
         * Toll-free numbers with no prefix preference.
         */
        toll_free?: number;

        [k: string]: number | undefined;
      }

      /**
       * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
       * so leading zeros are preserved. Omit a selection that buys no numbers.
       */
      export interface Us {
        /**
         * Regular numbers with no area-code preference.
         */
        regular?: number;

        /**
         * Toll-free numbers with no prefix preference.
         */
        toll_free?: number;

        [k: string]: number | undefined;
      }
    }

    export interface NumberPool {
      /**
       * Countries and area codes this number serves.
       */
      coverage: Array<NumberPool.Coverage>;

      /**
       * Whether this number also serves leads no coverage entry covers.
       */
      others?: boolean;
    }

    export namespace NumberPool {
      export interface Coverage {
        area_codes: Array<string>;

        country: string;
      }
    }
  }

  /**
   * Sequence fields, all optional. Omitted fields stay unchanged, null clears an
   * optional field.
   */
  export interface Sequence {
    /**
     * When the sequence may reach a contact, in the contact's local time. In a
     * sequence patch, omitted fields stay unchanged and null clears
     * exclude_holiday_dates.
     */
    contact_window?: Sequence.ContactWindow;

    enable_callback?: boolean;

    enable_double_dial?: boolean;

    fallback_timezone?: string;

    global_outcomes?: Array<Sequence.GlobalOutcome>;

    /**
     * Nodes keyed by campaign_sequence_node_id. A complete node replaces or adds that
     * node, null deletes it, and omitted nodes remain unchanged.
     */
    nodes?: { [key: string]: Sequence.CampaignSequenceNode | unknown };

    start_node_id?: string;

    timezone_source?: Sequence.Type | Sequence.UnionMember1 | Sequence.UnionMember2;
  }

  export namespace Sequence {
    /**
     * When the sequence may reach a contact, in the contact's local time. In a
     * sequence patch, omitted fields stay unchanged and null clears
     * exclude_holiday_dates.
     */
    export interface ContactWindow {
      exclude_holiday_dates?: ContactWindow.CampaignSequenceHolidayExclusion | unknown;

      /**
       * Launch requires at least one rule.
       */
      rules?: Array<ContactWindow.Rule>;
    }

    export namespace ContactWindow {
      export interface CampaignSequenceHolidayExclusion {
        dates: Array<string>;

        type: 'static';
      }

      /**
       * A window on one day of the week, from start to end in minutes after midnight.
       * 1440 is the end of the day, and start must be less than end.
       */
      export interface Rule {
        /**
         * Day of week. Matches server-side DayOfWeek enum.
         */
        day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

        end: number;

        start: number;
      }
    }

    export interface GlobalOutcome {
      /**
       * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
       * campaign may leave it empty or unresolved until launch.
       */
      destination_node_id: string;

      name: string;

      outcome_id: string;

      transition_condition: GlobalOutcome.CampaignSequencePromptCondition | GlobalOutcome.EquationCondition;

      contact_field_mapping?: Array<GlobalOutcome.ContactFieldMapping>;

      delay_ms?: number;
    }

    export namespace GlobalOutcome {
      export interface CampaignSequencePromptCondition {
        /**
         * Prompt condition text. Must be non-empty to launch.
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';
      }

      export namespace EquationCondition {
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

      export interface ContactFieldMapping {
        /**
         * Contact field to set. Any contact field except phone_number and contact_memory.
         * do_not_call can only be set to true.
         */
        contact_field_name: string;

        value: string | number | boolean;
      }
    }

    export interface CampaignSequenceNode {
      attempts: Array<CampaignSequenceNode.Attempt>;

      campaign_sequence_node_id: string;

      else_outcome: CampaignSequenceNode.ElseOutcome;

      name: string;

      node_type: 'phone_call' | 'sms';

      outcomes: Array<CampaignSequenceNode.Outcome>;

      inbound_agent?: CampaignSequenceNode.InboundAgent;

      outbound_agent?: CampaignSequenceNode.OutboundAgent;
    }

    export namespace CampaignSequenceNode {
      export interface Attempt {
        delay_ms: number;

        /**
         * Voice-only; ignored on sms nodes.
         */
        voicemail_override?: Attempt.VoicemailOverride | null;
      }

      export namespace Attempt {
        /**
         * Voice-only; ignored on sms nodes.
         */
        export interface VoicemailOverride {
          action:
            | VoicemailOverride.VoicemailActionPrompt
            | VoicemailOverride.VoicemailActionStaticText
            | VoicemailOverride.VoicemailActionHangup
            | VoicemailOverride.VoicemailActionBridgeTransfer;

          detection_prompt?: string | null;
        }

        export namespace VoicemailOverride {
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

      export interface ElseOutcome {
        /**
         * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
         * campaign may leave it empty or unresolved until launch.
         */
        destination_node_id: string;

        name: string;

        outcome_id: string;

        transition_condition:
          | ElseOutcome.CampaignSequencePromptCondition
          | ElseOutcome.EquationCondition
          | ElseOutcome.UnionMember2;

        contact_field_mapping?: Array<ElseOutcome.ContactFieldMapping>;

        delay_ms?: number;
      }

      export namespace ElseOutcome {
        export interface CampaignSequencePromptCondition {
          /**
           * Prompt condition text. Must be non-empty to launch.
           */
          prompt: string;

          type: 'prompt';
        }

        export interface EquationCondition {
          equations: Array<EquationCondition.Equation>;

          operator: '||' | '&&';

          type: 'equation';

          prompt?: 'Else';
        }

        export namespace EquationCondition {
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

        export interface UnionMember2 {
          prompt: 'Else';

          type: 'prompt';
        }

        export interface ContactFieldMapping {
          /**
           * Contact field to set. Any contact field except phone_number and contact_memory.
           * do_not_call can only be set to true.
           */
          contact_field_name: string;

          value: string | number | boolean;
        }
      }

      export interface Outcome {
        /**
         * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
         * campaign may leave it empty or unresolved until launch.
         */
        destination_node_id: string;

        name: string;

        outcome_id: string;

        transition_condition: Outcome.CampaignSequencePromptCondition | Outcome.EquationCondition;

        contact_field_mapping?: Array<Outcome.ContactFieldMapping>;

        delay_ms?: number;
      }

      export namespace Outcome {
        export interface CampaignSequencePromptCondition {
          /**
           * Prompt condition text. Must be non-empty to launch.
           */
          prompt: string;

          type: 'prompt';
        }

        export interface EquationCondition {
          equations: Array<EquationCondition.Equation>;

          operator: '||' | '&&';

          type: 'equation';
        }

        export namespace EquationCondition {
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

        export interface ContactFieldMapping {
          /**
           * Contact field to set. Any contact field except phone_number and contact_memory.
           * do_not_call can only be set to true.
           */
          contact_field_name: string;

          value: string | number | boolean;
        }
      }

      export interface InboundAgent {
        agent_id: string;

        type: 'const';

        version?: string | number;
      }

      export interface OutboundAgent {
        agent_id: string;

        type: 'const';

        version?: string | number;
      }
    }

    export interface Type {
      type: 'auto_detect';
    }

    export interface UnionMember1 {
      type: 'dynamic_variable';

      variable_name: string;
    }

    export interface UnionMember2 {
      timezone: string;

      type: 'const';
    }
  }
}

export interface CampaignListParams {
  /**
   * Filter criteria for campaigns. All conditions are implicitly connected with AND.
   */
  filter_criteria?: CampaignListParams.FilterCriteria;

  limit?: number;

  /**
   * Cursor from a previous page's pagination_key. Omit for the first page.
   */
  pagination_key?: string;

  /**
   * Matches a substring of the campaign ID or name. Case-sensitive.
   */
  search_query?: string;

  sort_order?: 'ascending' | 'descending';
}

export namespace CampaignListParams {
  /**
   * Filter criteria for campaigns. All conditions are implicitly connected with AND.
   */
  export interface FilterCriteria {
    created_timestamp?: FilterCriteria.NumberFilter | FilterCriteria.RangeFilter;

    status?: FilterCriteria.Status;
  }

  export namespace FilterCriteria {
    export interface NumberFilter {
      /**
       * eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less
       * than, le: less than or equal
       */
      op: 'eq' | 'ne' | 'gt' | 'ge' | 'lt' | 'le';

      type: 'number';

      value: number;
    }

    export interface RangeFilter {
      /**
       * bt: between
       */
      op: 'bt';

      type: 'range';

      /**
       * [lower_bound, upper_bound]
       */
      value: Array<number>;
    }

    export interface Status {
      /**
       * in: value is one of the listed values
       */
      op: 'in';

      type: 'enum';

      value: Array<'draft' | 'launching' | 'scheduled' | 'running' | 'paused' | 'stopped' | 'completed'>;
    }
  }
}

export interface CampaignDuplicateParams {
  /**
   * What the copy takes besides settings. `settings_only` starts the contacts step
   * empty. `settings_and_contacts` also keeps the contact selection.
   * `settings_and_uncontacted_contacts` excludes numbers has been called or texted
   * in the previous campaign.
   */
  mode?: 'settings_only' | 'settings_and_contacts' | 'settings_and_uncontacted_contacts';
}

export type CampaignLaunchParams = CampaignLaunchParams.Variant0 | CampaignLaunchParams.Variant1;

export declare namespace CampaignLaunchParams {
  export interface Variant0 {
    /**
     * Unix timestamp in milliseconds. Required when schedule_type is scheduled; must
     * be in the future.
     */
    schedule_timestamp?: number;

    schedule_type?: 'now';
  }

  export interface Variant1 {
    /**
     * Unix timestamp in milliseconds. Required when schedule_type is scheduled; must
     * be in the future.
     */
    schedule_timestamp: number;

    schedule_type?: 'scheduled';
  }
}

export interface CampaignPurchaseNumbersParams {
  /**
   * The provider to buy every number from.
   */
  number_provider: 'twilio' | 'telnyx';
}

export interface CampaignUploadAndLaunchParams {
  /**
   * The campaign, as JSON. The create-campaign body without campaign_type and
   * contact_source, plus the column mapping and the launch schedule. number_config
   * needs number_pool and number_rotation_mode.
   */
  campaign: CampaignUploadAndLaunchParams.UnionMember0 | CampaignUploadAndLaunchParams.UnionMember1;

  /**
   * The CSV, with a header row.
   */
  file: Uploadable;
}

export namespace CampaignUploadAndLaunchParams {
  export interface UnionMember0 {
    campaign_contact_validation_config?: UnionMember0.CampaignContactValidationConfig | null;

    /**
     * CSV headers mapped to contact fields. field_name is the contact field and
     * external_field_name is the CSV header. Exactly one mapping must target
     * phone_number. Unmapped columns become per-row dynamic variables.
     */
    column_mapping?: Array<UnionMember0.ColumnMapping>;

    /**
     * Country for parsing phone numbers without a country code. Defaults to US.
     */
    default_country?: string;

    /**
     * Name of the campaign. Only used for your own reference.
     */
    name?: string;

    /**
     * The numbers the campaign dials from, how it picks one, and how fast it dials. On
     * update an omitted field is kept and null clears it.
     */
    number_config?: UnionMember0.NumberConfig;

    /**
     * Unix timestamp in milliseconds. Required when schedule_type is scheduled; must
     * be in the future.
     */
    schedule_timestamp?: number;

    schedule_type?: 'now';

    /**
     * Sequence fields, all optional. Omitted fields stay unchanged, null clears an
     * optional field.
     */
    sequence?: UnionMember0.Sequence;
  }

  export namespace UnionMember0 {
    export interface CampaignContactValidationConfig {
      /**
       * Extra contact fields to dedup on.
       */
      additional_dedup?: Array<string>;

      /**
       * Do-not-call registry scrub scope.
       */
      dnc?: CampaignContactValidationConfig.Dnc;

      /**
       * Exclude contacts marked do not call in Retell Contacts.
       */
      internal_dnc?: boolean;

      /**
       * Mobile is never filterable.
       */
      line_type?: CampaignContactValidationConfig.LineType;

      rnd?: CampaignContactValidationConfig.Rnd;

      /**
       * Cross-check against TCPA litigation databases.
       */
      tcpa?: boolean;
    }

    export namespace CampaignContactValidationConfig {
      /**
       * Do-not-call registry scrub scope.
       */
      export interface Dnc {
        federal?: boolean;

        states?: boolean;
      }

      /**
       * Mobile is never filterable.
       */
      export interface LineType {
        filter_landline?: boolean;

        filter_voip?: boolean;
      }

      export interface Rnd {
        consent_age_days: number;
      }
    }

    export interface ColumnMapping {
      /**
       * Field on the CRM's contact object to map to. A name that does not exist there
       * surfaces as an error on the sync job rather than at configuration time.
       */
      external_field_name: string;

      /**
       * Retell contact field, built-in or custom, to map. Types must be compatible with
       * the CRM field on both sides of the sync.
       */
      field_name: string;
    }

    /**
     * The numbers the campaign dials from, how it picks one, and how fast it dials. On
     * update an omitted field is kept and null clears it.
     */
    export interface NumberConfig {
      /**
       * Concurrent calls this campaign may hold. Absent means no per-campaign
       * reservation and org limits apply.
       */
      max_concurrency?: number | null;

      /**
       * Calls per second, keyed by telephony provider.
       */
      max_cps_by_provider?: { [key: string]: number } | null;

      /**
       * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
       * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
       */
      number_auto_fill_config?: NumberConfig.NumberAutoFillConfig | null;

      /**
       * Source numbers to dial from, keyed by number. Every number must be owned by this
       * organization. At most 3000 entries.
       */
      number_pool?: { [key: string]: NumberConfig.NumberPool } | null;

      number_rotation_mode?: 'round_robin' | 'local_presence' | null;
    }

    export namespace NumberConfig {
      /**
       * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
       * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
       */
      export interface NumberAutoFillConfig {
        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        CA?: NumberAutoFillConfig.Ca;

        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        US?: NumberAutoFillConfig.Us;
      }

      export namespace NumberAutoFillConfig {
        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        export interface Ca {
          /**
           * Regular numbers with no area-code preference.
           */
          regular?: number;

          /**
           * Toll-free numbers with no prefix preference.
           */
          toll_free?: number;

          [k: string]: number | undefined;
        }

        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        export interface Us {
          /**
           * Regular numbers with no area-code preference.
           */
          regular?: number;

          /**
           * Toll-free numbers with no prefix preference.
           */
          toll_free?: number;

          [k: string]: number | undefined;
        }
      }

      export interface NumberPool {
        /**
         * Countries and area codes this number serves.
         */
        coverage: Array<NumberPool.Coverage>;

        /**
         * Whether this number also serves leads no coverage entry covers.
         */
        others?: boolean;
      }

      export namespace NumberPool {
        export interface Coverage {
          area_codes: Array<string>;

          country: string;
        }
      }
    }

    /**
     * Sequence fields, all optional. Omitted fields stay unchanged, null clears an
     * optional field.
     */
    export interface Sequence {
      /**
       * When the sequence may reach a contact, in the contact's local time. In a
       * sequence patch, omitted fields stay unchanged and null clears
       * exclude_holiday_dates.
       */
      contact_window?: Sequence.ContactWindow;

      enable_callback?: boolean;

      enable_double_dial?: boolean;

      fallback_timezone?: string;

      global_outcomes?: Array<Sequence.GlobalOutcome>;

      /**
       * Nodes keyed by campaign_sequence_node_id. A complete node replaces or adds that
       * node, null deletes it, and omitted nodes remain unchanged.
       */
      nodes?: { [key: string]: Sequence.CampaignSequenceNode | unknown };

      start_node_id?: string;

      timezone_source?: Sequence.Type | Sequence.UnionMember1 | Sequence.UnionMember2;
    }

    export namespace Sequence {
      /**
       * When the sequence may reach a contact, in the contact's local time. In a
       * sequence patch, omitted fields stay unchanged and null clears
       * exclude_holiday_dates.
       */
      export interface ContactWindow {
        exclude_holiday_dates?: ContactWindow.CampaignSequenceHolidayExclusion | unknown;

        /**
         * Launch requires at least one rule.
         */
        rules?: Array<ContactWindow.Rule>;
      }

      export namespace ContactWindow {
        export interface CampaignSequenceHolidayExclusion {
          dates: Array<string>;

          type: 'static';
        }

        /**
         * A window on one day of the week, from start to end in minutes after midnight.
         * 1440 is the end of the day, and start must be less than end.
         */
        export interface Rule {
          /**
           * Day of week. Matches server-side DayOfWeek enum.
           */
          day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

          end: number;

          start: number;
        }
      }

      export interface GlobalOutcome {
        /**
         * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
         * campaign may leave it empty or unresolved until launch.
         */
        destination_node_id: string;

        name: string;

        outcome_id: string;

        transition_condition: GlobalOutcome.CampaignSequencePromptCondition | GlobalOutcome.EquationCondition;

        contact_field_mapping?: Array<GlobalOutcome.ContactFieldMapping>;

        delay_ms?: number;
      }

      export namespace GlobalOutcome {
        export interface CampaignSequencePromptCondition {
          /**
           * Prompt condition text. Must be non-empty to launch.
           */
          prompt: string;

          type: 'prompt';
        }

        export interface EquationCondition {
          equations: Array<EquationCondition.Equation>;

          operator: '||' | '&&';

          type: 'equation';
        }

        export namespace EquationCondition {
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

        export interface ContactFieldMapping {
          /**
           * Contact field to set. Any contact field except phone_number and contact_memory.
           * do_not_call can only be set to true.
           */
          contact_field_name: string;

          value: string | number | boolean;
        }
      }

      export interface CampaignSequenceNode {
        attempts: Array<CampaignSequenceNode.Attempt>;

        campaign_sequence_node_id: string;

        else_outcome: CampaignSequenceNode.ElseOutcome;

        name: string;

        node_type: 'phone_call' | 'sms';

        outcomes: Array<CampaignSequenceNode.Outcome>;

        inbound_agent?: CampaignSequenceNode.InboundAgent;

        outbound_agent?: CampaignSequenceNode.OutboundAgent;
      }

      export namespace CampaignSequenceNode {
        export interface Attempt {
          delay_ms: number;

          /**
           * Voice-only; ignored on sms nodes.
           */
          voicemail_override?: Attempt.VoicemailOverride | null;
        }

        export namespace Attempt {
          /**
           * Voice-only; ignored on sms nodes.
           */
          export interface VoicemailOverride {
            action:
              | VoicemailOverride.VoicemailActionPrompt
              | VoicemailOverride.VoicemailActionStaticText
              | VoicemailOverride.VoicemailActionHangup
              | VoicemailOverride.VoicemailActionBridgeTransfer;

            detection_prompt?: string | null;
          }

          export namespace VoicemailOverride {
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

        export interface ElseOutcome {
          /**
           * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
           * campaign may leave it empty or unresolved until launch.
           */
          destination_node_id: string;

          name: string;

          outcome_id: string;

          transition_condition:
            | ElseOutcome.CampaignSequencePromptCondition
            | ElseOutcome.EquationCondition
            | ElseOutcome.UnionMember2;

          contact_field_mapping?: Array<ElseOutcome.ContactFieldMapping>;

          delay_ms?: number;
        }

        export namespace ElseOutcome {
          export interface CampaignSequencePromptCondition {
            /**
             * Prompt condition text. Must be non-empty to launch.
             */
            prompt: string;

            type: 'prompt';
          }

          export interface EquationCondition {
            equations: Array<EquationCondition.Equation>;

            operator: '||' | '&&';

            type: 'equation';

            prompt?: 'Else';
          }

          export namespace EquationCondition {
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

          export interface UnionMember2 {
            prompt: 'Else';

            type: 'prompt';
          }

          export interface ContactFieldMapping {
            /**
             * Contact field to set. Any contact field except phone_number and contact_memory.
             * do_not_call can only be set to true.
             */
            contact_field_name: string;

            value: string | number | boolean;
          }
        }

        export interface Outcome {
          /**
           * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
           * campaign may leave it empty or unresolved until launch.
           */
          destination_node_id: string;

          name: string;

          outcome_id: string;

          transition_condition: Outcome.CampaignSequencePromptCondition | Outcome.EquationCondition;

          contact_field_mapping?: Array<Outcome.ContactFieldMapping>;

          delay_ms?: number;
        }

        export namespace Outcome {
          export interface CampaignSequencePromptCondition {
            /**
             * Prompt condition text. Must be non-empty to launch.
             */
            prompt: string;

            type: 'prompt';
          }

          export interface EquationCondition {
            equations: Array<EquationCondition.Equation>;

            operator: '||' | '&&';

            type: 'equation';
          }

          export namespace EquationCondition {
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

          export interface ContactFieldMapping {
            /**
             * Contact field to set. Any contact field except phone_number and contact_memory.
             * do_not_call can only be set to true.
             */
            contact_field_name: string;

            value: string | number | boolean;
          }
        }

        export interface InboundAgent {
          agent_id: string;

          type: 'const';

          version?: string | number;
        }

        export interface OutboundAgent {
          agent_id: string;

          type: 'const';

          version?: string | number;
        }
      }

      export interface Type {
        type: 'auto_detect';
      }

      export interface UnionMember1 {
        type: 'dynamic_variable';

        variable_name: string;
      }

      export interface UnionMember2 {
        timezone: string;

        type: 'const';
      }
    }
  }

  export interface UnionMember1 {
    /**
     * Unix timestamp in milliseconds. Required when schedule_type is scheduled; must
     * be in the future.
     */
    schedule_timestamp: number;

    campaign_contact_validation_config?: UnionMember1.CampaignContactValidationConfig | null;

    /**
     * CSV headers mapped to contact fields. field_name is the contact field and
     * external_field_name is the CSV header. Exactly one mapping must target
     * phone_number. Unmapped columns become per-row dynamic variables.
     */
    column_mapping?: Array<UnionMember1.ColumnMapping>;

    /**
     * Country for parsing phone numbers without a country code. Defaults to US.
     */
    default_country?: string;

    /**
     * Name of the campaign. Only used for your own reference.
     */
    name?: string;

    /**
     * The numbers the campaign dials from, how it picks one, and how fast it dials. On
     * update an omitted field is kept and null clears it.
     */
    number_config?: UnionMember1.NumberConfig;

    schedule_type?: 'scheduled';

    /**
     * Sequence fields, all optional. Omitted fields stay unchanged, null clears an
     * optional field.
     */
    sequence?: UnionMember1.Sequence;
  }

  export namespace UnionMember1 {
    export interface CampaignContactValidationConfig {
      /**
       * Extra contact fields to dedup on.
       */
      additional_dedup?: Array<string>;

      /**
       * Do-not-call registry scrub scope.
       */
      dnc?: CampaignContactValidationConfig.Dnc;

      /**
       * Exclude contacts marked do not call in Retell Contacts.
       */
      internal_dnc?: boolean;

      /**
       * Mobile is never filterable.
       */
      line_type?: CampaignContactValidationConfig.LineType;

      rnd?: CampaignContactValidationConfig.Rnd;

      /**
       * Cross-check against TCPA litigation databases.
       */
      tcpa?: boolean;
    }

    export namespace CampaignContactValidationConfig {
      /**
       * Do-not-call registry scrub scope.
       */
      export interface Dnc {
        federal?: boolean;

        states?: boolean;
      }

      /**
       * Mobile is never filterable.
       */
      export interface LineType {
        filter_landline?: boolean;

        filter_voip?: boolean;
      }

      export interface Rnd {
        consent_age_days: number;
      }
    }

    export interface ColumnMapping {
      /**
       * Field on the CRM's contact object to map to. A name that does not exist there
       * surfaces as an error on the sync job rather than at configuration time.
       */
      external_field_name: string;

      /**
       * Retell contact field, built-in or custom, to map. Types must be compatible with
       * the CRM field on both sides of the sync.
       */
      field_name: string;
    }

    /**
     * The numbers the campaign dials from, how it picks one, and how fast it dials. On
     * update an omitted field is kept and null clears it.
     */
    export interface NumberConfig {
      /**
       * Concurrent calls this campaign may hold. Absent means no per-campaign
       * reservation and org limits apply.
       */
      max_concurrency?: number | null;

      /**
       * Calls per second, keyed by telephony provider.
       */
      max_cps_by_provider?: { [key: string]: number } | null;

      /**
       * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
       * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
       */
      number_auto_fill_config?: NumberConfig.NumberAutoFillConfig | null;

      /**
       * Source numbers to dial from, keyed by number. Every number must be owned by this
       * organization. At most 3000 entries.
       */
      number_pool?: { [key: string]: NumberConfig.NumberPool } | null;

      number_rotation_mode?: 'round_robin' | 'local_presence' | null;
    }

    export namespace NumberConfig {
      /**
       * Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or
       * toll_free. Only US and CA are supported. The counts total at most 3000 numbers.
       */
      export interface NumberAutoFillConfig {
        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        CA?: NumberAutoFillConfig.Ca;

        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        US?: NumberAutoFillConfig.Us;
      }

      export namespace NumberAutoFillConfig {
        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        export interface Ca {
          /**
           * Regular numbers with no area-code preference.
           */
          regular?: number;

          /**
           * Toll-free numbers with no prefix preference.
           */
          toll_free?: number;

          [k: string]: number | undefined;
        }

        /**
         * Counts keyed by area code, regular, or toll_free. Area codes are digit strings,
         * so leading zeros are preserved. Omit a selection that buys no numbers.
         */
        export interface Us {
          /**
           * Regular numbers with no area-code preference.
           */
          regular?: number;

          /**
           * Toll-free numbers with no prefix preference.
           */
          toll_free?: number;

          [k: string]: number | undefined;
        }
      }

      export interface NumberPool {
        /**
         * Countries and area codes this number serves.
         */
        coverage: Array<NumberPool.Coverage>;

        /**
         * Whether this number also serves leads no coverage entry covers.
         */
        others?: boolean;
      }

      export namespace NumberPool {
        export interface Coverage {
          area_codes: Array<string>;

          country: string;
        }
      }
    }

    /**
     * Sequence fields, all optional. Omitted fields stay unchanged, null clears an
     * optional field.
     */
    export interface Sequence {
      /**
       * When the sequence may reach a contact, in the contact's local time. In a
       * sequence patch, omitted fields stay unchanged and null clears
       * exclude_holiday_dates.
       */
      contact_window?: Sequence.ContactWindow;

      enable_callback?: boolean;

      enable_double_dial?: boolean;

      fallback_timezone?: string;

      global_outcomes?: Array<Sequence.GlobalOutcome>;

      /**
       * Nodes keyed by campaign_sequence_node_id. A complete node replaces or adds that
       * node, null deletes it, and omitted nodes remain unchanged.
       */
      nodes?: { [key: string]: Sequence.CampaignSequenceNode | unknown };

      start_node_id?: string;

      timezone_source?: Sequence.Type | Sequence.UnionMember1 | Sequence.UnionMember2;
    }

    export namespace Sequence {
      /**
       * When the sequence may reach a contact, in the contact's local time. In a
       * sequence patch, omitted fields stay unchanged and null clears
       * exclude_holiday_dates.
       */
      export interface ContactWindow {
        exclude_holiday_dates?: ContactWindow.CampaignSequenceHolidayExclusion | unknown;

        /**
         * Launch requires at least one rule.
         */
        rules?: Array<ContactWindow.Rule>;
      }

      export namespace ContactWindow {
        export interface CampaignSequenceHolidayExclusion {
          dates: Array<string>;

          type: 'static';
        }

        /**
         * A window on one day of the week, from start to end in minutes after midnight.
         * 1440 is the end of the day, and start must be less than end.
         */
        export interface Rule {
          /**
           * Day of week. Matches server-side DayOfWeek enum.
           */
          day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

          end: number;

          start: number;
        }
      }

      export interface GlobalOutcome {
        /**
         * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
         * campaign may leave it empty or unresolved until launch.
         */
        destination_node_id: string;

        name: string;

        outcome_id: string;

        transition_condition: GlobalOutcome.CampaignSequencePromptCondition | GlobalOutcome.EquationCondition;

        contact_field_mapping?: Array<GlobalOutcome.ContactFieldMapping>;

        delay_ms?: number;
      }

      export namespace GlobalOutcome {
        export interface CampaignSequencePromptCondition {
          /**
           * Prompt condition text. Must be non-empty to launch.
           */
          prompt: string;

          type: 'prompt';
        }

        export interface EquationCondition {
          equations: Array<EquationCondition.Equation>;

          operator: '||' | '&&';

          type: 'equation';
        }

        export namespace EquationCondition {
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

        export interface ContactFieldMapping {
          /**
           * Contact field to set. Any contact field except phone_number and contact_memory.
           * do_not_call can only be set to true.
           */
          contact_field_name: string;

          value: string | number | boolean;
        }
      }

      export interface CampaignSequenceNode {
        attempts: Array<CampaignSequenceNode.Attempt>;

        campaign_sequence_node_id: string;

        else_outcome: CampaignSequenceNode.ElseOutcome;

        name: string;

        node_type: 'phone_call' | 'sms';

        outcomes: Array<CampaignSequenceNode.Outcome>;

        inbound_agent?: CampaignSequenceNode.InboundAgent;

        outbound_agent?: CampaignSequenceNode.OutboundAgent;
      }

      export namespace CampaignSequenceNode {
        export interface Attempt {
          delay_ms: number;

          /**
           * Voice-only; ignored on sms nodes.
           */
          voicemail_override?: Attempt.VoicemailOverride | null;
        }

        export namespace Attempt {
          /**
           * Voice-only; ignored on sms nodes.
           */
          export interface VoicemailOverride {
            action:
              | VoicemailOverride.VoicemailActionPrompt
              | VoicemailOverride.VoicemailActionStaticText
              | VoicemailOverride.VoicemailActionHangup
              | VoicemailOverride.VoicemailActionBridgeTransfer;

            detection_prompt?: string | null;
          }

          export namespace VoicemailOverride {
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

        export interface ElseOutcome {
          /**
           * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
           * campaign may leave it empty or unresolved until launch.
           */
          destination_node_id: string;

          name: string;

          outcome_id: string;

          transition_condition:
            | ElseOutcome.CampaignSequencePromptCondition
            | ElseOutcome.EquationCondition
            | ElseOutcome.UnionMember2;

          contact_field_mapping?: Array<ElseOutcome.ContactFieldMapping>;

          delay_ms?: number;
        }

        export namespace ElseOutcome {
          export interface CampaignSequencePromptCondition {
            /**
             * Prompt condition text. Must be non-empty to launch.
             */
            prompt: string;

            type: 'prompt';
          }

          export interface EquationCondition {
            equations: Array<EquationCondition.Equation>;

            operator: '||' | '&&';

            type: 'equation';

            prompt?: 'Else';
          }

          export namespace EquationCondition {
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

          export interface UnionMember2 {
            prompt: 'Else';

            type: 'prompt';
          }

          export interface ContactFieldMapping {
            /**
             * Contact field to set. Any contact field except phone_number and contact_memory.
             * do_not_call can only be set to true.
             */
            contact_field_name: string;

            value: string | number | boolean;
          }
        }

        export interface Outcome {
          /**
           * Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft
           * campaign may leave it empty or unresolved until launch.
           */
          destination_node_id: string;

          name: string;

          outcome_id: string;

          transition_condition: Outcome.CampaignSequencePromptCondition | Outcome.EquationCondition;

          contact_field_mapping?: Array<Outcome.ContactFieldMapping>;

          delay_ms?: number;
        }

        export namespace Outcome {
          export interface CampaignSequencePromptCondition {
            /**
             * Prompt condition text. Must be non-empty to launch.
             */
            prompt: string;

            type: 'prompt';
          }

          export interface EquationCondition {
            equations: Array<EquationCondition.Equation>;

            operator: '||' | '&&';

            type: 'equation';
          }

          export namespace EquationCondition {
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

          export interface ContactFieldMapping {
            /**
             * Contact field to set. Any contact field except phone_number and contact_memory.
             * do_not_call can only be set to true.
             */
            contact_field_name: string;

            value: string | number | boolean;
          }
        }

        export interface InboundAgent {
          agent_id: string;

          type: 'const';

          version?: string | number;
        }

        export interface OutboundAgent {
          agent_id: string;

          type: 'const';

          version?: string | number;
        }
      }

      export interface Type {
        type: 'auto_detect';
      }

      export interface UnionMember1 {
        type: 'dynamic_variable';

        variable_name: string;
      }

      export interface UnionMember2 {
        timezone: string;

        type: 'const';
      }
    }
  }
}

export declare namespace Campaign {
  export {
    type CampaignCreateResponse as CampaignCreateResponse,
    type CampaignUpdateResponse as CampaignUpdateResponse,
    type CampaignListResponse as CampaignListResponse,
    type CampaignDuplicateResponse as CampaignDuplicateResponse,
    type CampaignGetResponse as CampaignGetResponse,
    type CampaignLaunchResponse as CampaignLaunchResponse,
    type CampaignPauseResponse as CampaignPauseResponse,
    type CampaignPurchaseNumbersResponse as CampaignPurchaseNumbersResponse,
    type CampaignResumeResponse as CampaignResumeResponse,
    type CampaignStopResponse as CampaignStopResponse,
    type CampaignUploadAndLaunchResponse as CampaignUploadAndLaunchResponse,
    type CampaignValidateResponse as CampaignValidateResponse,
    type CampaignCreateParams as CampaignCreateParams,
    type CampaignUpdateParams as CampaignUpdateParams,
    type CampaignListParams as CampaignListParams,
    type CampaignDuplicateParams as CampaignDuplicateParams,
    type CampaignLaunchParams as CampaignLaunchParams,
    type CampaignPurchaseNumbersParams as CampaignPurchaseNumbersParams,
    type CampaignUploadAndLaunchParams as CampaignUploadAndLaunchParams,
  };
}

// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class CampaignContact extends APIResource {
  /**
   * List a campaign's enrolled contacts and where each is in its sequence, with
   * filters and pagination. Use get-campaign-contact for one contact.
   */
  list(
    campaignID: string,
    body: CampaignContactListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CampaignContactListResponse> {
    return this._client.post(path`/list-campaign-contacts/${campaignID}`, { body, ...options });
  }

  /**
   * Retrieve one contact's state within a campaign.
   */
  get(
    campaignContactID: string,
    params: CampaignContactGetParams,
    options?: RequestOptions,
  ): APIPromise<CampaignContactGetResponse> {
    const { campaign_id } = params;
    return this._client.get(path`/get-campaign-contact/${campaign_id}/${campaignContactID}`, options);
  }

  /**
   * Stop one contact's run through a campaign. Terminal for the contact - no further
   * attempt is scheduled, and a call or chat already in flight finishes without
   * advancing it. Applies to a contact pending validation, enrolled, or in progress;
   * a contact on any other terminal stage returns 409.
   */
  stop(
    campaignContactID: string,
    params: CampaignContactStopParams,
    options?: RequestOptions,
  ): APIPromise<CampaignContactStopResponse> {
    const { campaign_id } = params;
    return this._client.post(path`/stop-campaign-contact/${campaign_id}/${campaignContactID}`, options);
  }
}

export interface CampaignContactListResponse {
  /**
   * Whether more results are available.
   */
  has_more: boolean;

  items: Array<CampaignContactListResponse.Item>;

  /**
   * Total count of the campaign's contacts matching the filter.
   */
  total: number;

  /**
   * Pagination key for the next page.
   */
  pagination_key?: string;
}

export namespace CampaignContactListResponse {
  export interface Item {
    campaign_contact_id: string;

    contact_id: string;

    created_timestamp: number;

    modified_timestamp: number;

    phone_number: string;

    stage:
      | 'pending_validation'
      | 'enrolled'
      | 'enroll_failed'
      | 'in_progress'
      | 'completed'
      | 'stopped'
      | 'failed';

    /**
     * Whether the contact engaged with any step on any channel: a person answered a
     * call (voicemail excluded) or replied to a message.
     */
    connected?: boolean;

    /**
     * Whether any step of the campaign has reached out to this contact on any channel,
     * answered or not.
     */
    contacted?: boolean;

    current_node_id?: string;

    /**
     * Why the contact failed, present when stage is enroll_failed or failed. New
     * values may be added; treat an unknown value as a generic failure.
     */
    failed_reason?:
      | 'duplicated'
      | 'do_not_call'
      | 'federal_dnc'
      | 'area_code_not_subscribed'
      | 'state_dnc'
      | 'tcpa_litigator'
      | 'landline'
      | 'voip'
      | 'reassigned_number'
      | 'validation_timeout'
      | 'invalid_destination'
      | 'destination_not_allowed'
      | 'restricted_destination'
      | 'invalid_agent_type'
      | 'agent_audit_failed'
      | 'no_number_available'
      | 'agent_not_found';

    /**
     * When the next call or message is due, as a Unix timestamp in milliseconds.
     * Present only while the contact is enrolled and waiting for that attempt; absent
     * once the attempt is picked up and on every terminal stage.
     */
    next_attempt_timestamp?: number;
  }
}

export interface CampaignContactGetResponse {
  campaign_contact_id: string;

  contact_id: string;

  conversation_history: Array<CampaignContactGetResponse.Call | CampaignContactGetResponse.Chat>;

  created_timestamp: number;

  modified_timestamp: number;

  node_history: Array<CampaignContactGetResponse.NodeHistory>;

  phone_number: string;

  stage:
    | 'pending_validation'
    | 'enrolled'
    | 'enroll_failed'
    | 'in_progress'
    | 'completed'
    | 'stopped'
    | 'failed';

  /**
   * Whether the contact engaged with any step on any channel: a person answered a
   * call (voicemail excluded) or replied to a message.
   */
  connected?: boolean;

  /**
   * Whether any step of the campaign has reached out to this contact on any channel,
   * answered or not.
   */
  contacted?: boolean;

  current_node_id?: string;

  /**
   * Why the contact failed, present when stage is enroll_failed or failed. New
   * values may be added; treat an unknown value as a generic failure.
   */
  failed_reason?:
    | 'duplicated'
    | 'do_not_call'
    | 'federal_dnc'
    | 'area_code_not_subscribed'
    | 'state_dnc'
    | 'tcpa_litigator'
    | 'landline'
    | 'voip'
    | 'reassigned_number'
    | 'validation_timeout'
    | 'invalid_destination'
    | 'destination_not_allowed'
    | 'restricted_destination'
    | 'invalid_agent_type'
    | 'agent_audit_failed'
    | 'no_number_available'
    | 'agent_not_found';

  /**
   * When the next call or message is due, as a Unix timestamp in milliseconds.
   * Present only while the contact is enrolled and waiting for that attempt; absent
   * once the attempt is picked up and on every terminal stage.
   */
  next_attempt_timestamp?: number;
}

export namespace CampaignContactGetResponse {
  export interface Call {
    call_id: string;

    call_status: 'registered' | 'ongoing' | 'ended' | 'error' | 'not_connected';

    node_id: string;

    type: 'call';

    /**
     * Absent on an inbound call, which is no attempt.
     */
    attempt_index?: number;

    /**
     * The reason the call disconnected.
     */
    disconnection_reason?:
      | 'user_hangup'
      | 'agent_hangup'
      | 'user_requested_dnc'
      | 'user_requested_callback'
      | 'call_transfer'
      | 'voicemail_reached'
      | 'ivr_reached'
      | 'inactivity'
      | 'max_duration_reached'
      | 'concurrency_limit_reached'
      | 'no_concurrency_fallback'
      | 'no_valid_payment'
      | 'credit_exhausted'
      | 'budget_reached'
      | 'scam_detected'
      | 'dial_busy'
      | 'dial_failed'
      | 'dial_no_answer'
      | 'invalid_destination'
      | 'telephony_provider_permission_denied'
      | 'telephony_provider_unavailable'
      | 'sip_routing_error'
      | 'marked_as_spam'
      | 'network_blocked'
      | 'user_declined'
      | 'error_llm_websocket_open'
      | 'error_llm_websocket_lost_connection'
      | 'error_llm_websocket_runtime'
      | 'error_llm_websocket_corrupt_payload'
      | 'error_no_audio_received'
      | 'error_asr'
      | 'error_retell'
      | 'error_unknown'
      | 'error_user_not_joined'
      | 'registered_call_timeout'
      | 'transfer_bridged'
      | 'transfer_cancelled'
      | 'manual_stopped'
      | 'call_take_over';

    duration_ms?: number;

    /**
     * Dialed at the time the lead asked to be called back.
     */
    is_callback?: boolean;

    is_double_dial?: boolean;

    /**
     * Outcome this call settled its node with. Absent when it produced none, such as
     * an unanswered call.
     */
    outcome_id?: string;

    start_timestamp?: number;
  }

  export interface Chat {
    attempt_index: number;

    chat_id: string;

    node_id: string;

    start_timestamp: number;

    type: 'chat';

    chat_status?: 'ongoing' | 'ended' | 'error';

    /**
     * Outcome this chat settled its node with. Absent when it produced none, such as a
     * chat the lead never replied to.
     */
    outcome_id?: string;
  }

  export interface NodeHistory {
    node_id: string;

    attempt_count?: number;

    outcome_id?: string;
  }
}

export interface CampaignContactStopResponse {
  campaign_contact_id: string;

  stage: 'stopped';
}

export interface CampaignContactListParams {
  /**
   * Filter criteria for campaign contacts. All conditions are implicitly connected
   * with AND.
   */
  filter_criteria?: CampaignContactListParams.FilterCriteria;

  limit?: number;

  /**
   * Cursor returned by a previous list response.
   */
  pagination_key?: string;

  sort_order?: 'asc' | 'desc';
}

export namespace CampaignContactListParams {
  /**
   * Filter criteria for campaign contacts. All conditions are implicitly connected
   * with AND.
   */
  export interface FilterCriteria {
    campaign_contact_id?: FilterCriteria.CampaignContactID;

    connected?: FilterCriteria.Connected;

    contact_id?: FilterCriteria.ContactID;

    contacted?: FilterCriteria.Contacted;

    created_timestamp?: FilterCriteria.NumberFilter | FilterCriteria.RangeFilter;

    current_node_id?: FilterCriteria.CurrentNodeID;

    failed_reason?: FilterCriteria.FailedReason;

    phone_number?: FilterCriteria.PhoneNumber;

    stage?: FilterCriteria.Stage;
  }

  export namespace FilterCriteria {
    export interface CampaignContactID {
      /**
       * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
       */
      op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

      type: 'string';

      value: string;
    }

    export interface Connected {
      op: 'eq';

      type: 'boolean';

      value: boolean;
    }

    export interface ContactID {
      /**
       * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
       */
      op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

      type: 'string';

      value: string;
    }

    export interface Contacted {
      op: 'eq';

      type: 'boolean';

      value: boolean;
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

    export interface CurrentNodeID {
      /**
       * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
       */
      op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

      type: 'string';

      value: string;
    }

    export interface FailedReason {
      /**
       * in: value is one of the listed values
       */
      op: 'in';

      type: 'enum';

      value: Array<
        | 'duplicated'
        | 'do_not_call'
        | 'federal_dnc'
        | 'area_code_not_subscribed'
        | 'state_dnc'
        | 'tcpa_litigator'
        | 'landline'
        | 'voip'
        | 'reassigned_number'
        | 'validation_timeout'
        | 'invalid_destination'
        | 'destination_not_allowed'
        | 'restricted_destination'
        | 'invalid_agent_type'
        | 'agent_audit_failed'
        | 'no_number_available'
        | 'agent_not_found'
      >;
    }

    export interface PhoneNumber {
      /**
       * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
       */
      op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

      type: 'string';

      value: string;
    }

    export interface Stage {
      /**
       * in: value is one of the listed values
       */
      op: 'in';

      type: 'enum';

      value: Array<
        | 'pending_validation'
        | 'enrolled'
        | 'enroll_failed'
        | 'in_progress'
        | 'completed'
        | 'stopped'
        | 'failed'
      >;
    }
  }
}

export interface CampaignContactGetParams {
  campaign_id: string;
}

export interface CampaignContactStopParams {
  campaign_id: string;
}

export declare namespace CampaignContact {
  export {
    type CampaignContactListResponse as CampaignContactListResponse,
    type CampaignContactGetResponse as CampaignContactGetResponse,
    type CampaignContactStopResponse as CampaignContactStopResponse,
    type CampaignContactListParams as CampaignContactListParams,
    type CampaignContactGetParams as CampaignContactGetParams,
    type CampaignContactStopParams as CampaignContactStopParams,
  };
}

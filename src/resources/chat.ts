// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as ChatAPI from './chat';
import { APIPromise } from '../core/api-promise';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Chat extends APIResource {
  /**
   * Create a chat session with a chat agent, for a text chat in your own app. Send
   * each user message with create-chat-completion, which returns the agent's reply,
   * and end the chat with end-chat. For SMS use create-sms-chat.
   *
   * @example
   * ```ts
   * const chatResponse = await client.chat.create({
   *   agent_id: 'oBeDLoLOeuAbiuaMFXRtDOLriTJ5tSxD',
   * });
   * ```
   */
  create(body: ChatCreateParams, options?: RequestOptions): APIPromise<ChatResponse> {
    return this._client.post('/create-chat', { body, ...options });
  }

  /**
   * Retrieve details of a specific chat
   *
   * @example
   * ```ts
   * const chatResponse = await client.chat.retrieve(
   *   '16b980523634a6dc504898cda492e939',
   * );
   * ```
   */
  retrieve(chatID: string, options?: RequestOptions): APIPromise<ChatResponse> {
    return this._client.get(path`/get-chat/${chatID}`, options);
  }

  /**
   * Update metadata and sensitive data storage settings for an existing chat.
   *
   * @example
   * ```ts
   * const chatResponse = await client.chat.update(
   *   'chat_98c1a2157aa0559144d67bb0729',
   *   {
   *     data_storage_setting: 'everything',
   *     metadata: {
   *       customer_id: 'cust_123',
   *       notes: 'Follow-up required',
   *     },
   *     override_dynamic_variables: {
   *       additional_discount: '15%',
   *     },
   *   },
   * );
   * ```
   */
  update(chatID: string, body: ChatUpdateParams, options?: RequestOptions): APIPromise<ChatResponse> {
    return this._client.patch(path`/update-chat/${chatID}`, { body, ...options });
  }

  /**
   * List chats with unified cursor pagination response.
   *
   * @example
   * ```ts
   * const chats = await client.chat.list();
   * ```
   */
  list(body: ChatListParams | null | undefined = {}, options?: RequestOptions): APIPromise<ChatListResponse> {
    return this._client.post('/v3/list-chats', {
      body,
      timeout: (this._client as any)._options.timeout ?? 300000,
      ...options,
    });
  }

  /**
   * Delete an existing chat and its messages. An ongoing chat cannot be deleted; end
   * it first with end-chat.
   *
   * @example
   * ```ts
   * await client.chat.delete(
   *   '16b980523634a6dc504898cda492e939',
   * );
   * ```
   */
  delete(chatID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/delete-chat/${chatID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Send a user message to an ongoing chat started by create-chat and get the
   * agent's reply. Fails once the chat has ended. To test an agent without a chat,
   * use agent-playground-completion.
   *
   * @example
   * ```ts
   * const response = await client.chat.createChatCompletion({
   *   chat_id: 'oBeDLoLOeuAbiuaMFXRtDOLriTJ5tSxD',
   *   content: 'hi how are you doing?',
   * });
   * ```
   */
  createChatCompletion(
    body: ChatCreateChatCompletionParams,
    options?: RequestOptions,
  ): APIPromise<ChatCreateChatCompletionResponse> {
    return this._client.post('/create-chat-completion', {
      body,
      timeout: (this._client as any)._options.timeout ?? 300000,
      ...options,
    });
  }

  /**
   * Start an outbound SMS chat conversation with a phone number. The agent is
   * `override_agent_id`, or else the `from_number`'s outbound SMS agent, and must be
   * a chat agent (create-chat-agent); with neither, the request fails. The initial
   * SMS message will be automatically generated and sent based on the agent's
   * configuration.
   *
   * @example
   * ```ts
   * const chatResponse = await client.chat.createSMSChat({
   *   from_number: '+12137771234',
   *   to_number: '+14155551234',
   * });
   * ```
   */
  createSMSChat(body: ChatCreateSMSChatParams, options?: RequestOptions): APIPromise<ChatResponse> {
    return this._client.post('/create-sms-chat', { body, maxRetries: 0, ...options });
  }

  /**
   * End an ongoing chat
   *
   * @example
   * ```ts
   * await client.chat.end('16b980523634a6dc504898cda492e939');
   * ```
   */
  end(chatID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.patch(path`/end-chat/${chatID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Record a user or human transfer-target message in an ongoing escalated chat. SMS
   * chats accept only transfer_target and send SMS before recording. API chats only
   * record; delivery is the customer's responsibility. Idempotency keys are scoped
   * to the chat. A key is remembered for 24 hours after its message is recorded.
   * Concurrent requests for the same chat wait for one another. Reusing a key after
   * success returns 200 with the original message_id and created_timestamp, without
   * sending again. No duplicate-key error is raised. A request that fails before its
   * message is recorded can be retried with the same key. Each execution makes one
   * SMS send attempt. If delivery is uncertain or processing fails after sending, a
   * retried request can send the SMS again and cause duplicates.
   *
   * @example
   * ```ts
   * const response = await client.chat.recordMessage(
   *   'chat_id',
   *   {
   *     idempotency_key: 'x',
   *     message: 'x',
   *     role: 'user',
   *   },
   * );
   * ```
   */
  recordMessage(
    chatID: string,
    body: ChatRecordMessageParams,
    options?: RequestOptions,
  ): APIPromise<ChatRecordMessageResponse> {
    return this._client.post(path`/record-chat-message/${chatID}`, { body, ...options });
  }

  /**
   * Rerun post-chat analysis for a specific chat. This operation incurs charges.
   *
   * @example
   * ```ts
   * const chatResponse = await client.chat.rerunAnalysis(
   *   'chat_16b980523634a6dc504898cda492e939',
   * );
   * ```
   */
  rerunAnalysis(chatID: string, options?: RequestOptions): APIPromise<ChatResponse> {
    return this._client.put(path`/rerun-chat-analysis/${chatID}`, options);
  }
}

export interface ChatResponse {
  /**
   * Corresponding chat agent id of this chat.
   */
  agent_id: string;

  /**
   * Unique id of the chat.
   */
  chat_id: string;

  /**
   * Status of chat.
   *
   * - `ongoing`: Chat session is ongoing, chat agent can receive new message and
   *   generate response.
   * - `ended`: Chat session has ended, and no longer can generate new response.
   * - `error`: Chat encountered error.
   */
  chat_status: 'ongoing' | 'ended' | 'error';

  /**
   * Tag pointing at the agent version used for this chat
   */
  agent_tag?: string | null;

  /**
   * Post chat analysis that includes information such as sentiment, status, summary,
   * and custom defined data to extract. Available after chat ends. Subscribe to
   * `chat_analyzed` webhook event type to receive it once ready.
   */
  chat_analysis?: ChatResponse.ChatAnalysis;

  chat_cost?: ChatResponse.ChatCost;

  /**
   * Type of the chat
   */
  chat_type?: 'api_chat' | 'sms_chat';

  /**
   * Dynamic variables collected from the chat. Only available after the chat ends.
   */
  collected_dynamic_variables?: { [key: string]: string };

  /**
   * Custom attributes for the chat
   */
  custom_attributes?: { [key: string]: string | number | boolean };

  /**
   * End timestamp (milliseconds since epoch) of the chat. Available after chat ends.
   */
  end_timestamp?: number | null;

  /**
   * Whether this chat has been handed to a human.
   */
  is_escalated?: boolean;

  /**
   * Transcript of the chat weaved with tool call invocation and results.
   */
  message_with_tool_calls?: Array<
    | ChatResponse.MessageBase
    | ChatResponse.ToolCallInvocationMessageBase
    | ChatResponse.ToolCallResultMessageBase
    | ChatResponse.UnionMember3
    | ChatResponse.StateTransitionMessageBase
    | ChatResponse.InjectedMessageBase
    | ChatResponse.SMSMessageBase
  >;

  /**
   * An arbitrary object for storage purpose only. You can put anything here like
   * your internal customer id associated with the chat. Not used for processing. You
   * can later get this field from the chat object.
   */
  metadata?: unknown;

  /**
   * Tool call invocations and results of integration tools run after post-chat
   * analysis (post-session). Stored separately from the main transcript. Available
   * after chat ends if post-session integration tools ran.
   */
  post_session_message_with_tool_calls?: Array<
    | ChatResponse.MessageBase
    | ChatResponse.ToolCallInvocationMessageBase
    | ChatResponse.ToolCallResultMessageBase
    | ChatResponse.UnionMember3
    | ChatResponse.StateTransitionMessageBase
    | ChatResponse.InjectedMessageBase
    | ChatResponse.SMSMessageBase
  >;

  /**
   * Tool call invocations and results of integration tools run before the chat's
   * first message (pre-session). Stored separately from the main transcript.
   * Available once pre-session integration tools have run (from the chat's first
   * turn).
   */
  pre_session_message_with_tool_calls?: Array<
    | ChatResponse.MessageBase
    | ChatResponse.ToolCallInvocationMessageBase
    | ChatResponse.ToolCallResultMessageBase
    | ChatResponse.UnionMember3
    | ChatResponse.StateTransitionMessageBase
    | ChatResponse.InjectedMessageBase
    | ChatResponse.SMSMessageBase
  >;

  /**
   * Add optional dynamic variables in key value pairs of string that injects into
   * your Response Engine prompt and tool description. Only applicable for Response
   * Engine.
   */
  retell_llm_dynamic_variables?: { [key: string]: string };

  /**
   * Post-session integration tool call invocations and results, without PII.
   * Available after chat ends if post-session integration tools ran and PII
   * scrubbing is enabled.
   */
  scrubbed_post_session_message_with_tool_calls?: Array<
    | ChatResponse.MessageBase
    | ChatResponse.ToolCallInvocationMessageBase
    | ChatResponse.ToolCallResultMessageBase
    | ChatResponse.UnionMember3
    | ChatResponse.StateTransitionMessageBase
    | ChatResponse.InjectedMessageBase
    | ChatResponse.SMSMessageBase
  >;

  /**
   * Pre-session integration tool call invocations and results, without PII.
   * Available after chat ends if pre-session integration tools ran and PII scrubbing
   * is enabled.
   */
  scrubbed_pre_session_message_with_tool_calls?: Array<
    | ChatResponse.MessageBase
    | ChatResponse.ToolCallInvocationMessageBase
    | ChatResponse.ToolCallResultMessageBase
    | ChatResponse.UnionMember3
    | ChatResponse.StateTransitionMessageBase
    | ChatResponse.InjectedMessageBase
    | ChatResponse.SMSMessageBase
  >;

  /**
   * Begin timestamp (milliseconds since epoch) of the chat. Available after chat
   * starts.
   */
  start_timestamp?: number;

  /**
   * Transcription of the chat, including human replies labeled "Transfer Target".
   */
  transcript?: string;

  /**
   * The version of the agent
   */
  version?: number | null;
}

export namespace ChatResponse {
  /**
   * Post chat analysis that includes information such as sentiment, status, summary,
   * and custom defined data to extract. Available after chat ends. Subscribe to
   * `chat_analyzed` webhook event type to receive it once ready.
   */
  export interface ChatAnalysis {
    /**
     * Whether the agent seems to have a successful chat with the user, where the agent
     * finishes the task, and the call was complete without being cutoff.
     */
    chat_successful?: boolean;

    /**
     * A high level summary of the chat.
     */
    chat_summary?: string;

    /**
     * Custom analysis data that was extracted based on the schema defined in chat
     * agent post chat analysis data. Can be empty if nothing is specified.
     */
    custom_analysis_data?: unknown;

    /**
     * Sentiment of the user in the chat.
     */
    user_sentiment?: 'Negative' | 'Positive' | 'Neutral' | 'Unknown';
  }

  export interface ChatCost {
    /**
     * Combined cost of all individual costs in cents
     */
    combined_cost?: number;

    /**
     * List of products with their unit prices and costs in cents
     */
    product_costs?: Array<ChatCost.ProductCost>;
  }

  export namespace ChatCost {
    export interface ProductCost {
      /**
       * Cost for the product in cents for the duration of the call.
       */
      cost: number;

      /**
       * Product name that has a cost associated with it.
       */
      product: string;

      /**
       * True if this cost item uses transfer-leg telephony pricing.
       */
      is_transfer_leg_cost?: boolean;

      /**
       * Unit price of the product in cents per second.
       */
      unit_price?: number;
    }
  }

  export interface MessageBase {
    /**
     * Content of the message
     */
    content: string;

    /**
     * Whether this message is sent by the AI agent, user, or human transfer target.
     */
    role: 'agent' | 'user' | 'transfer_target';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    customer_defined_metadata?: MessageBase.CustomerDefinedMetadata;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Multimedia attachments received with this message (MMS). Display only; a textual
     * summary of each attachment is already included in content. Response only —
     * supplying it in a request has no effect and is silently ignored. Omitted from
     * PII-scrubbed messages.
     */
    multimedia?: Array<MessageBase.Multimedia>;
  }

  export namespace MessageBase {
    export interface CustomerDefinedMetadata {
      transfer_target_name?: string;
    }

    export interface Multimedia {
      /**
       * URL of the multimedia attachment.
       */
      url: string;

      /**
       * Optional textual summary of the attachment.
       */
      summary?: string;
    }
  }

  export interface ToolCallInvocationMessageBase {
    /**
     * Arguments for this tool call, it's a stringified JSON object.
     */
    arguments: string;

    /**
     * Name of the tool. This is the configured tool name, or the node name for a
     * built-in conversation flow node, so it can contain spaces and non-ASCII
     * characters. To identify the kind of tool, use `type`.
     */
    name: string;

    /**
     * This is a tool call invocation.
     */
    role: 'tool_call_invocation';

    /**
     * Tool call id, globally unique.
     */
    tool_call_id: string;

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Optional thought signature from Google Gemini thinking models. This is used
     * internally to maintain reasoning chain in multi-turn function calling.
     */
    thought_signature?: string;

    /**
     * Kind of tool. Known values are `custom`, `code`, `mcp`, `integration_app`,
     * `end_call`, `transfer_call`, `bridge_transfer`, `cancel_transfer`, `agent_swap`,
     * `press_digit`, `send_sms`, `extract_dynamic_variable`, `adjust_voice_speed`,
     * `kb_search`, `book_appointment_cal`, and `check_availability_cal`. New values
     * can be added. Absent on tool calls sent by a custom LLM, and on some older calls
     * and chats.
     */
    type?: string;
  }

  export interface ToolCallResultMessageBase {
    /**
     * Result of the tool call, can be a string, a stringified json, etc.
     */
    content: string;

    /**
     * This is the result of a tool call.
     */
    role: 'tool_call_result';

    /**
     * Tool call id, globally unique.
     */
    tool_call_id: string;

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Whether the tool call was successful.
     */
    successful?: boolean;
  }

  export interface UnionMember3 {
    /**
     * Create timestamp of the message
     */
    created_timestamp: number;

    /**
     * Unique id of the message
     */
    message_id: string;

    /**
     * This is a node transition.
     */
    role: 'node_transition';

    /**
     * Id of the edge that this transition followed. Set only on normal transitions.
     */
    edge_id?: string;

    /**
     * Former node id
     */
    former_node_id?: string;

    /**
     * Former node name
     */
    former_node_name?: string;

    /**
     * Id of the go-back condition that this transition met. Set only on global_go_back
     * transitions.
     */
    go_back_condition_id?: string;

    /**
     * New node id
     */
    new_node_id?: string;

    /**
     * New node name
     */
    new_node_name?: string;

    /**
     * How this node was reached. "global" means a global node transition,
     * "global_go_back" means returning from a global node, "interrupt_go_back" means
     * going back due to user interruption, and "normal" means a regular edge
     * transition.
     */
    transition_type?: 'global' | 'global_go_back' | 'interrupt_go_back' | 'normal';
  }

  export interface StateTransitionMessageBase {
    /**
     * This is a state transition.
     */
    role: 'state_transition';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Former state name
     */
    former_state_name?: string;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * New state name
     */
    new_state_name?: string;
  }

  export interface InjectedMessageBase {
    /**
     * The injected context text.
     */
    content: string;

    /**
     * External context injected into the conversation via the update-live-call API.
     * Not spoken by either party.
     */
    role: 'injected';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;
  }

  export interface SMSMessageBase {
    /**
     * Text content of the SMS message.
     */
    content: string;

    /**
     * SMS message exchanged during the call (for example received from the user).
     * Woven into the transcript and shown to the agent, but not part of the spoken
     * conversation.
     */
    role: 'sms';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Multimedia attachments (MMS). Display only; not relayed into the spoken
     * conversation.
     */
    multimedia?: Array<SMSMessageBase.Multimedia>;
  }

  export namespace SMSMessageBase {
    export interface Multimedia {
      /**
       * URL of the multimedia attachment.
       */
      url: string;

      /**
       * Optional textual summary of the attachment.
       */
      summary?: string;
    }
  }

  export interface MessageBase {
    /**
     * Content of the message
     */
    content: string;

    /**
     * Whether this message is sent by the AI agent, user, or human transfer target.
     */
    role: 'agent' | 'user' | 'transfer_target';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    customer_defined_metadata?: MessageBase.CustomerDefinedMetadata;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Multimedia attachments received with this message (MMS). Display only; a textual
     * summary of each attachment is already included in content. Response only —
     * supplying it in a request has no effect and is silently ignored. Omitted from
     * PII-scrubbed messages.
     */
    multimedia?: Array<MessageBase.Multimedia>;
  }

  export namespace MessageBase {
    export interface CustomerDefinedMetadata {
      transfer_target_name?: string;
    }

    export interface Multimedia {
      /**
       * URL of the multimedia attachment.
       */
      url: string;

      /**
       * Optional textual summary of the attachment.
       */
      summary?: string;
    }
  }

  export interface ToolCallInvocationMessageBase {
    /**
     * Arguments for this tool call, it's a stringified JSON object.
     */
    arguments: string;

    /**
     * Name of the tool. This is the configured tool name, or the node name for a
     * built-in conversation flow node, so it can contain spaces and non-ASCII
     * characters. To identify the kind of tool, use `type`.
     */
    name: string;

    /**
     * This is a tool call invocation.
     */
    role: 'tool_call_invocation';

    /**
     * Tool call id, globally unique.
     */
    tool_call_id: string;

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Optional thought signature from Google Gemini thinking models. This is used
     * internally to maintain reasoning chain in multi-turn function calling.
     */
    thought_signature?: string;

    /**
     * Kind of tool. Known values are `custom`, `code`, `mcp`, `integration_app`,
     * `end_call`, `transfer_call`, `bridge_transfer`, `cancel_transfer`, `agent_swap`,
     * `press_digit`, `send_sms`, `extract_dynamic_variable`, `adjust_voice_speed`,
     * `kb_search`, `book_appointment_cal`, and `check_availability_cal`. New values
     * can be added. Absent on tool calls sent by a custom LLM, and on some older calls
     * and chats.
     */
    type?: string;
  }

  export interface ToolCallResultMessageBase {
    /**
     * Result of the tool call, can be a string, a stringified json, etc.
     */
    content: string;

    /**
     * This is the result of a tool call.
     */
    role: 'tool_call_result';

    /**
     * Tool call id, globally unique.
     */
    tool_call_id: string;

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Whether the tool call was successful.
     */
    successful?: boolean;
  }

  export interface UnionMember3 {
    /**
     * Create timestamp of the message
     */
    created_timestamp: number;

    /**
     * Unique id of the message
     */
    message_id: string;

    /**
     * This is a node transition.
     */
    role: 'node_transition';

    /**
     * Id of the edge that this transition followed. Set only on normal transitions.
     */
    edge_id?: string;

    /**
     * Former node id
     */
    former_node_id?: string;

    /**
     * Former node name
     */
    former_node_name?: string;

    /**
     * Id of the go-back condition that this transition met. Set only on global_go_back
     * transitions.
     */
    go_back_condition_id?: string;

    /**
     * New node id
     */
    new_node_id?: string;

    /**
     * New node name
     */
    new_node_name?: string;

    /**
     * How this node was reached. "global" means a global node transition,
     * "global_go_back" means returning from a global node, "interrupt_go_back" means
     * going back due to user interruption, and "normal" means a regular edge
     * transition.
     */
    transition_type?: 'global' | 'global_go_back' | 'interrupt_go_back' | 'normal';
  }

  export interface StateTransitionMessageBase {
    /**
     * This is a state transition.
     */
    role: 'state_transition';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Former state name
     */
    former_state_name?: string;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * New state name
     */
    new_state_name?: string;
  }

  export interface InjectedMessageBase {
    /**
     * The injected context text.
     */
    content: string;

    /**
     * External context injected into the conversation via the update-live-call API.
     * Not spoken by either party.
     */
    role: 'injected';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;
  }

  export interface SMSMessageBase {
    /**
     * Text content of the SMS message.
     */
    content: string;

    /**
     * SMS message exchanged during the call (for example received from the user).
     * Woven into the transcript and shown to the agent, but not part of the spoken
     * conversation.
     */
    role: 'sms';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Multimedia attachments (MMS). Display only; not relayed into the spoken
     * conversation.
     */
    multimedia?: Array<SMSMessageBase.Multimedia>;
  }

  export namespace SMSMessageBase {
    export interface Multimedia {
      /**
       * URL of the multimedia attachment.
       */
      url: string;

      /**
       * Optional textual summary of the attachment.
       */
      summary?: string;
    }
  }

  export interface MessageBase {
    /**
     * Content of the message
     */
    content: string;

    /**
     * Whether this message is sent by the AI agent, user, or human transfer target.
     */
    role: 'agent' | 'user' | 'transfer_target';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    customer_defined_metadata?: MessageBase.CustomerDefinedMetadata;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Multimedia attachments received with this message (MMS). Display only; a textual
     * summary of each attachment is already included in content. Response only —
     * supplying it in a request has no effect and is silently ignored. Omitted from
     * PII-scrubbed messages.
     */
    multimedia?: Array<MessageBase.Multimedia>;
  }

  export namespace MessageBase {
    export interface CustomerDefinedMetadata {
      transfer_target_name?: string;
    }

    export interface Multimedia {
      /**
       * URL of the multimedia attachment.
       */
      url: string;

      /**
       * Optional textual summary of the attachment.
       */
      summary?: string;
    }
  }

  export interface ToolCallInvocationMessageBase {
    /**
     * Arguments for this tool call, it's a stringified JSON object.
     */
    arguments: string;

    /**
     * Name of the tool. This is the configured tool name, or the node name for a
     * built-in conversation flow node, so it can contain spaces and non-ASCII
     * characters. To identify the kind of tool, use `type`.
     */
    name: string;

    /**
     * This is a tool call invocation.
     */
    role: 'tool_call_invocation';

    /**
     * Tool call id, globally unique.
     */
    tool_call_id: string;

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Optional thought signature from Google Gemini thinking models. This is used
     * internally to maintain reasoning chain in multi-turn function calling.
     */
    thought_signature?: string;

    /**
     * Kind of tool. Known values are `custom`, `code`, `mcp`, `integration_app`,
     * `end_call`, `transfer_call`, `bridge_transfer`, `cancel_transfer`, `agent_swap`,
     * `press_digit`, `send_sms`, `extract_dynamic_variable`, `adjust_voice_speed`,
     * `kb_search`, `book_appointment_cal`, and `check_availability_cal`. New values
     * can be added. Absent on tool calls sent by a custom LLM, and on some older calls
     * and chats.
     */
    type?: string;
  }

  export interface ToolCallResultMessageBase {
    /**
     * Result of the tool call, can be a string, a stringified json, etc.
     */
    content: string;

    /**
     * This is the result of a tool call.
     */
    role: 'tool_call_result';

    /**
     * Tool call id, globally unique.
     */
    tool_call_id: string;

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Whether the tool call was successful.
     */
    successful?: boolean;
  }

  export interface UnionMember3 {
    /**
     * Create timestamp of the message
     */
    created_timestamp: number;

    /**
     * Unique id of the message
     */
    message_id: string;

    /**
     * This is a node transition.
     */
    role: 'node_transition';

    /**
     * Id of the edge that this transition followed. Set only on normal transitions.
     */
    edge_id?: string;

    /**
     * Former node id
     */
    former_node_id?: string;

    /**
     * Former node name
     */
    former_node_name?: string;

    /**
     * Id of the go-back condition that this transition met. Set only on global_go_back
     * transitions.
     */
    go_back_condition_id?: string;

    /**
     * New node id
     */
    new_node_id?: string;

    /**
     * New node name
     */
    new_node_name?: string;

    /**
     * How this node was reached. "global" means a global node transition,
     * "global_go_back" means returning from a global node, "interrupt_go_back" means
     * going back due to user interruption, and "normal" means a regular edge
     * transition.
     */
    transition_type?: 'global' | 'global_go_back' | 'interrupt_go_back' | 'normal';
  }

  export interface StateTransitionMessageBase {
    /**
     * This is a state transition.
     */
    role: 'state_transition';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Former state name
     */
    former_state_name?: string;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * New state name
     */
    new_state_name?: string;
  }

  export interface InjectedMessageBase {
    /**
     * The injected context text.
     */
    content: string;

    /**
     * External context injected into the conversation via the update-live-call API.
     * Not spoken by either party.
     */
    role: 'injected';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;
  }

  export interface SMSMessageBase {
    /**
     * Text content of the SMS message.
     */
    content: string;

    /**
     * SMS message exchanged during the call (for example received from the user).
     * Woven into the transcript and shown to the agent, but not part of the spoken
     * conversation.
     */
    role: 'sms';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Multimedia attachments (MMS). Display only; not relayed into the spoken
     * conversation.
     */
    multimedia?: Array<SMSMessageBase.Multimedia>;
  }

  export namespace SMSMessageBase {
    export interface Multimedia {
      /**
       * URL of the multimedia attachment.
       */
      url: string;

      /**
       * Optional textual summary of the attachment.
       */
      summary?: string;
    }
  }

  export interface MessageBase {
    /**
     * Content of the message
     */
    content: string;

    /**
     * Whether this message is sent by the AI agent, user, or human transfer target.
     */
    role: 'agent' | 'user' | 'transfer_target';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    customer_defined_metadata?: MessageBase.CustomerDefinedMetadata;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Multimedia attachments received with this message (MMS). Display only; a textual
     * summary of each attachment is already included in content. Response only —
     * supplying it in a request has no effect and is silently ignored. Omitted from
     * PII-scrubbed messages.
     */
    multimedia?: Array<MessageBase.Multimedia>;
  }

  export namespace MessageBase {
    export interface CustomerDefinedMetadata {
      transfer_target_name?: string;
    }

    export interface Multimedia {
      /**
       * URL of the multimedia attachment.
       */
      url: string;

      /**
       * Optional textual summary of the attachment.
       */
      summary?: string;
    }
  }

  export interface ToolCallInvocationMessageBase {
    /**
     * Arguments for this tool call, it's a stringified JSON object.
     */
    arguments: string;

    /**
     * Name of the tool. This is the configured tool name, or the node name for a
     * built-in conversation flow node, so it can contain spaces and non-ASCII
     * characters. To identify the kind of tool, use `type`.
     */
    name: string;

    /**
     * This is a tool call invocation.
     */
    role: 'tool_call_invocation';

    /**
     * Tool call id, globally unique.
     */
    tool_call_id: string;

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Optional thought signature from Google Gemini thinking models. This is used
     * internally to maintain reasoning chain in multi-turn function calling.
     */
    thought_signature?: string;

    /**
     * Kind of tool. Known values are `custom`, `code`, `mcp`, `integration_app`,
     * `end_call`, `transfer_call`, `bridge_transfer`, `cancel_transfer`, `agent_swap`,
     * `press_digit`, `send_sms`, `extract_dynamic_variable`, `adjust_voice_speed`,
     * `kb_search`, `book_appointment_cal`, and `check_availability_cal`. New values
     * can be added. Absent on tool calls sent by a custom LLM, and on some older calls
     * and chats.
     */
    type?: string;
  }

  export interface ToolCallResultMessageBase {
    /**
     * Result of the tool call, can be a string, a stringified json, etc.
     */
    content: string;

    /**
     * This is the result of a tool call.
     */
    role: 'tool_call_result';

    /**
     * Tool call id, globally unique.
     */
    tool_call_id: string;

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Whether the tool call was successful.
     */
    successful?: boolean;
  }

  export interface UnionMember3 {
    /**
     * Create timestamp of the message
     */
    created_timestamp: number;

    /**
     * Unique id of the message
     */
    message_id: string;

    /**
     * This is a node transition.
     */
    role: 'node_transition';

    /**
     * Id of the edge that this transition followed. Set only on normal transitions.
     */
    edge_id?: string;

    /**
     * Former node id
     */
    former_node_id?: string;

    /**
     * Former node name
     */
    former_node_name?: string;

    /**
     * Id of the go-back condition that this transition met. Set only on global_go_back
     * transitions.
     */
    go_back_condition_id?: string;

    /**
     * New node id
     */
    new_node_id?: string;

    /**
     * New node name
     */
    new_node_name?: string;

    /**
     * How this node was reached. "global" means a global node transition,
     * "global_go_back" means returning from a global node, "interrupt_go_back" means
     * going back due to user interruption, and "normal" means a regular edge
     * transition.
     */
    transition_type?: 'global' | 'global_go_back' | 'interrupt_go_back' | 'normal';
  }

  export interface StateTransitionMessageBase {
    /**
     * This is a state transition.
     */
    role: 'state_transition';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Former state name
     */
    former_state_name?: string;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * New state name
     */
    new_state_name?: string;
  }

  export interface InjectedMessageBase {
    /**
     * The injected context text.
     */
    content: string;

    /**
     * External context injected into the conversation via the update-live-call API.
     * Not spoken by either party.
     */
    role: 'injected';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;
  }

  export interface SMSMessageBase {
    /**
     * Text content of the SMS message.
     */
    content: string;

    /**
     * SMS message exchanged during the call (for example received from the user).
     * Woven into the transcript and shown to the agent, but not part of the spoken
     * conversation.
     */
    role: 'sms';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Multimedia attachments (MMS). Display only; not relayed into the spoken
     * conversation.
     */
    multimedia?: Array<SMSMessageBase.Multimedia>;
  }

  export namespace SMSMessageBase {
    export interface Multimedia {
      /**
       * URL of the multimedia attachment.
       */
      url: string;

      /**
       * Optional textual summary of the attachment.
       */
      summary?: string;
    }
  }

  export interface MessageBase {
    /**
     * Content of the message
     */
    content: string;

    /**
     * Whether this message is sent by the AI agent, user, or human transfer target.
     */
    role: 'agent' | 'user' | 'transfer_target';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    customer_defined_metadata?: MessageBase.CustomerDefinedMetadata;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Multimedia attachments received with this message (MMS). Display only; a textual
     * summary of each attachment is already included in content. Response only —
     * supplying it in a request has no effect and is silently ignored. Omitted from
     * PII-scrubbed messages.
     */
    multimedia?: Array<MessageBase.Multimedia>;
  }

  export namespace MessageBase {
    export interface CustomerDefinedMetadata {
      transfer_target_name?: string;
    }

    export interface Multimedia {
      /**
       * URL of the multimedia attachment.
       */
      url: string;

      /**
       * Optional textual summary of the attachment.
       */
      summary?: string;
    }
  }

  export interface ToolCallInvocationMessageBase {
    /**
     * Arguments for this tool call, it's a stringified JSON object.
     */
    arguments: string;

    /**
     * Name of the tool. This is the configured tool name, or the node name for a
     * built-in conversation flow node, so it can contain spaces and non-ASCII
     * characters. To identify the kind of tool, use `type`.
     */
    name: string;

    /**
     * This is a tool call invocation.
     */
    role: 'tool_call_invocation';

    /**
     * Tool call id, globally unique.
     */
    tool_call_id: string;

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Optional thought signature from Google Gemini thinking models. This is used
     * internally to maintain reasoning chain in multi-turn function calling.
     */
    thought_signature?: string;

    /**
     * Kind of tool. Known values are `custom`, `code`, `mcp`, `integration_app`,
     * `end_call`, `transfer_call`, `bridge_transfer`, `cancel_transfer`, `agent_swap`,
     * `press_digit`, `send_sms`, `extract_dynamic_variable`, `adjust_voice_speed`,
     * `kb_search`, `book_appointment_cal`, and `check_availability_cal`. New values
     * can be added. Absent on tool calls sent by a custom LLM, and on some older calls
     * and chats.
     */
    type?: string;
  }

  export interface ToolCallResultMessageBase {
    /**
     * Result of the tool call, can be a string, a stringified json, etc.
     */
    content: string;

    /**
     * This is the result of a tool call.
     */
    role: 'tool_call_result';

    /**
     * Tool call id, globally unique.
     */
    tool_call_id: string;

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Whether the tool call was successful.
     */
    successful?: boolean;
  }

  export interface UnionMember3 {
    /**
     * Create timestamp of the message
     */
    created_timestamp: number;

    /**
     * Unique id of the message
     */
    message_id: string;

    /**
     * This is a node transition.
     */
    role: 'node_transition';

    /**
     * Id of the edge that this transition followed. Set only on normal transitions.
     */
    edge_id?: string;

    /**
     * Former node id
     */
    former_node_id?: string;

    /**
     * Former node name
     */
    former_node_name?: string;

    /**
     * Id of the go-back condition that this transition met. Set only on global_go_back
     * transitions.
     */
    go_back_condition_id?: string;

    /**
     * New node id
     */
    new_node_id?: string;

    /**
     * New node name
     */
    new_node_name?: string;

    /**
     * How this node was reached. "global" means a global node transition,
     * "global_go_back" means returning from a global node, "interrupt_go_back" means
     * going back due to user interruption, and "normal" means a regular edge
     * transition.
     */
    transition_type?: 'global' | 'global_go_back' | 'interrupt_go_back' | 'normal';
  }

  export interface StateTransitionMessageBase {
    /**
     * This is a state transition.
     */
    role: 'state_transition';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Former state name
     */
    former_state_name?: string;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * New state name
     */
    new_state_name?: string;
  }

  export interface InjectedMessageBase {
    /**
     * The injected context text.
     */
    content: string;

    /**
     * External context injected into the conversation via the update-live-call API.
     * Not spoken by either party.
     */
    role: 'injected';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;
  }

  export interface SMSMessageBase {
    /**
     * Text content of the SMS message.
     */
    content: string;

    /**
     * SMS message exchanged during the call (for example received from the user).
     * Woven into the transcript and shown to the agent, but not part of the spoken
     * conversation.
     */
    role: 'sms';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Multimedia attachments (MMS). Display only; not relayed into the spoken
     * conversation.
     */
    multimedia?: Array<SMSMessageBase.Multimedia>;
  }

  export namespace SMSMessageBase {
    export interface Multimedia {
      /**
       * URL of the multimedia attachment.
       */
      url: string;

      /**
       * Optional textual summary of the attachment.
       */
      summary?: string;
    }
  }
}

export interface ChatListResponse {
  /**
   * Whether more results are available.
   */
  has_more: boolean;

  items: Array<ChatListResponse.Item>;

  /**
   * Pagination key for the next page.
   */
  pagination_key?: string;

  /**
   * Total number of chats matching `filter_criteria`. Only present when
   * `include_total` is true.
   */
  total?: number;
}

export namespace ChatListResponse {
  /**
   * V3 list chats response. Transcript fields are intentionally omitted.
   */
  export interface Item extends ChatAPI.ChatResponse {}
}

export interface ChatCreateChatCompletionResponse {
  /**
   * New messages generated by the agent during this completion, including any tool
   * call invocations and their results. Does not include the original input
   * messages.
   */
  messages: Array<
    | ChatCreateChatCompletionResponse.MessageBase
    | ChatCreateChatCompletionResponse.ToolCallInvocationMessageBase
    | ChatCreateChatCompletionResponse.ToolCallResultMessageBase
    | ChatCreateChatCompletionResponse.UnionMember3
    | ChatCreateChatCompletionResponse.StateTransitionMessageBase
    | ChatCreateChatCompletionResponse.InjectedMessageBase
    | ChatCreateChatCompletionResponse.SMSMessageBase
  >;
}

export namespace ChatCreateChatCompletionResponse {
  export interface MessageBase {
    /**
     * Content of the message
     */
    content: string;

    /**
     * Whether this message is sent by the AI agent, user, or human transfer target.
     */
    role: 'agent' | 'user' | 'transfer_target';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    customer_defined_metadata?: MessageBase.CustomerDefinedMetadata;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Multimedia attachments received with this message (MMS). Display only; a textual
     * summary of each attachment is already included in content. Response only —
     * supplying it in a request has no effect and is silently ignored. Omitted from
     * PII-scrubbed messages.
     */
    multimedia?: Array<MessageBase.Multimedia>;
  }

  export namespace MessageBase {
    export interface CustomerDefinedMetadata {
      transfer_target_name?: string;
    }

    export interface Multimedia {
      /**
       * URL of the multimedia attachment.
       */
      url: string;

      /**
       * Optional textual summary of the attachment.
       */
      summary?: string;
    }
  }

  export interface ToolCallInvocationMessageBase {
    /**
     * Arguments for this tool call, it's a stringified JSON object.
     */
    arguments: string;

    /**
     * Name of the tool. This is the configured tool name, or the node name for a
     * built-in conversation flow node, so it can contain spaces and non-ASCII
     * characters. To identify the kind of tool, use `type`.
     */
    name: string;

    /**
     * This is a tool call invocation.
     */
    role: 'tool_call_invocation';

    /**
     * Tool call id, globally unique.
     */
    tool_call_id: string;

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Optional thought signature from Google Gemini thinking models. This is used
     * internally to maintain reasoning chain in multi-turn function calling.
     */
    thought_signature?: string;

    /**
     * Kind of tool. Known values are `custom`, `code`, `mcp`, `integration_app`,
     * `end_call`, `transfer_call`, `bridge_transfer`, `cancel_transfer`, `agent_swap`,
     * `press_digit`, `send_sms`, `extract_dynamic_variable`, `adjust_voice_speed`,
     * `kb_search`, `book_appointment_cal`, and `check_availability_cal`. New values
     * can be added. Absent on tool calls sent by a custom LLM, and on some older calls
     * and chats.
     */
    type?: string;
  }

  export interface ToolCallResultMessageBase {
    /**
     * Result of the tool call, can be a string, a stringified json, etc.
     */
    content: string;

    /**
     * This is the result of a tool call.
     */
    role: 'tool_call_result';

    /**
     * Tool call id, globally unique.
     */
    tool_call_id: string;

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Whether the tool call was successful.
     */
    successful?: boolean;
  }

  export interface UnionMember3 {
    /**
     * Create timestamp of the message
     */
    created_timestamp: number;

    /**
     * Unique id of the message
     */
    message_id: string;

    /**
     * This is a node transition.
     */
    role: 'node_transition';

    /**
     * Id of the edge that this transition followed. Set only on normal transitions.
     */
    edge_id?: string;

    /**
     * Former node id
     */
    former_node_id?: string;

    /**
     * Former node name
     */
    former_node_name?: string;

    /**
     * Id of the go-back condition that this transition met. Set only on global_go_back
     * transitions.
     */
    go_back_condition_id?: string;

    /**
     * New node id
     */
    new_node_id?: string;

    /**
     * New node name
     */
    new_node_name?: string;

    /**
     * How this node was reached. "global" means a global node transition,
     * "global_go_back" means returning from a global node, "interrupt_go_back" means
     * going back due to user interruption, and "normal" means a regular edge
     * transition.
     */
    transition_type?: 'global' | 'global_go_back' | 'interrupt_go_back' | 'normal';
  }

  export interface StateTransitionMessageBase {
    /**
     * This is a state transition.
     */
    role: 'state_transition';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Former state name
     */
    former_state_name?: string;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * New state name
     */
    new_state_name?: string;
  }

  export interface InjectedMessageBase {
    /**
     * The injected context text.
     */
    content: string;

    /**
     * External context injected into the conversation via the update-live-call API.
     * Not spoken by either party.
     */
    role: 'injected';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;
  }

  export interface SMSMessageBase {
    /**
     * Text content of the SMS message.
     */
    content: string;

    /**
     * SMS message exchanged during the call (for example received from the user).
     * Woven into the transcript and shown to the agent, but not part of the spoken
     * conversation.
     */
    role: 'sms';

    /**
     * Create timestamp of the message
     */
    created_timestamp?: number;

    /**
     * Unique id of the message
     */
    message_id?: string;

    /**
     * Multimedia attachments (MMS). Display only; not relayed into the spoken
     * conversation.
     */
    multimedia?: Array<SMSMessageBase.Multimedia>;
  }

  export namespace SMSMessageBase {
    export interface Multimedia {
      /**
       * URL of the multimedia attachment.
       */
      url: string;

      /**
       * Optional textual summary of the attachment.
       */
      summary?: string;
    }
  }
}

export interface ChatRecordMessageResponse {
  created_timestamp: number;

  message_id: string;
}

export interface ChatCreateParams {
  /**
   * The chat agent to use for the chat.
   */
  agent_id: string;

  /**
   * Override settings for this chat session. Supplied overrides are saved when the
   * chat is created and do not modify the saved agent or response engine. Swapped
   * agents use their own settings.
   */
  agent_override?: ChatCreateParams.AgentOverride;

  /**
   * The version of the chat agent to use for the chat. If not provided, will default
   * to latest version.
   */
  agent_version?: string | number;

  /**
   * An arbitrary object for storage purpose only. You can put anything here like
   * your internal customer id associated with the chat. Not used for processing. You
   * can later get this field from the chat object.
   */
  metadata?: unknown;

  /**
   * Add optional dynamic variables in key value pairs of string that injects into
   * your Response Engine prompt and tool description. Only applicable for Response
   * Engine.
   */
  retell_llm_dynamic_variables?: { [key: string]: string };
}

export namespace ChatCreateParams {
  /**
   * Override settings for this chat session. Supplied overrides are saved when the
   * chat is created and do not modify the saved agent or response engine. Swapped
   * agents use their own settings.
   */
  export interface AgentOverride {
    /**
     * Override chat agent settings for this session. Only Retell LLM and conversation
     * flow response engines are supported. An overridden response engine without a
     * version uses its latest version, resolved when the chat is created.
     */
    agent?: AgentOverride.Agent;

    /**
     * Settings for this chat's conversation flow response engine. Nodes, prompts, and
     * tools cannot be overridden. Node knowledge bases remain additive, and node
     * retrieval settings take precedence.
     */
    conversation_flow?: AgentOverride.ConversationFlow;

    /**
     * Settings for this chat's Retell LLM response engine. Prompts and tools cannot be
     * overridden.
     */
    retell_llm?: AgentOverride.RetellLlm;
  }

  export namespace AgentOverride {
    /**
     * Override chat agent settings for this session. Only Retell LLM and conversation
     * flow response engines are supported. An overridden response engine without a
     * version uses its latest version, resolved when the chat is created.
     */
    export interface Agent {
      /**
       * The name of the chat agent. Only used for your own reference.
       */
      agent_name?: string | null;

      /**
       * Message to display when the chat is automatically closed.
       */
      auto_close_message?: string | null;

      /**
       * Contact memory settings for phone calls and SMS chats. Creating an agent
       * defaults enable_update to false and enable_read to true. Updates only change the
       * supplied flags; omitted flags stay unchanged and an empty object has no effect.
       * Set a flag to false to disable it. The configuration cannot be cleared. Existing
       * agents without this configuration have both disabled.
       */
      contact_memory_config?: Agent.ContactMemoryConfig;

      /**
       * Number of days to retain call/chat data before automatic deletion. Must be
       * between 1 and 730 days. If not set, data is retained forever (no automatic
       * deletion).
       */
      data_storage_retention_days?: number | null;

      /**
       * Controls what data is stored for this agent. "everything" stores all data
       * including transcripts and recordings. "everything_except_pii" stores data but
       * excludes PII when possible based on PII configuration. "basic_attributes_only"
       * stores only basic metadata. If not set, defaults to "everything".
       */
      data_storage_setting?: 'everything' | 'everything_except_pii' | 'basic_attributes_only' | null;

      /**
       * If users stay silent for a period after agent speech, end the chat. The minimum
       * value allowed is 120,000 ms (2 minutes). The maximum value allowed is
       * 259,200,000 ms (72 hours). By default, this is set to 3,600,000 (1 hour).
       */
      end_chat_after_silence_ms?: number | null;

      /**
       * Configuration for guardrail checks to detect and prevent prohibited topics in
       * agent output and user input.
       */
      guardrail_config?: Agent.GuardrailConfig;

      /**
       * Enable and customize handbook prompts. Sending this field replaces the complete
       * handbook configuration. Voice-only handbooks are not available for chat agents.
       */
      handbook_config?: Agent.HandbookConfig;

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
       * Whether this agent opts in to signed url for public log. If not set, default
       * value of false will apply.
       */
      opt_in_signed_url?: boolean;

      /**
       * Configuration for PII scrubbing from transcripts and recordings.
       */
      pii_config?: Agent.PiiConfig;

      /**
       * Post chat analysis data to extract from the chat. This data will augment the
       * pre-defined variables extracted in the chat analysis. This will be available
       * after the chat ends.
       */
      post_chat_analysis_data?: Array<
        | Agent.StringAnalysisData
        | Agent.EnumAnalysisData
        | Agent.BooleanAnalysisData
        | Agent.NumberAnalysisData
        | Agent.ChatPresetAnalysisData
      > | null;

      /**
       * The model to use for post chat analysis. Defaults to tell-1 when the agent is
       * created without one.
       */
      post_chat_analysis_model?:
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
       * Integration (Agent Functions) tools run as a dependency graph at chat end, after
       * post-chat analysis. Each tool can be gated by a condition. Set to null to clear.
       */
      post_session_tools?: Array<
        Agent.AppTool | Agent.CustomTool | Agent.CodeTool | Agent.SendSMSTool
      > | null;

      /**
       * Integration (Agent Functions) tools run as a dependency graph before the chat's
       * first message. Outputs are injected as dynamic variables. Set to null to clear.
       */
      pre_session_tools?: Array<Agent.AppTool | Agent.CustomTool | Agent.CodeTool> | null;

      /**
       * The Response Engine to attach to the agent. It is used to generate responses for
       * the agent. You need to create a Response Engine first before attaching it to an
       * agent.
       */
      response_engine?:
        | Agent.ResponseEngineRetellLm
        | Agent.ResponseEngineCustomLm
        | Agent.ResponseEngineConversationFlow;

      /**
       * The expiration time for the signed url in milliseconds. Only applicable when
       * opt_in_signed_url is true. If not set, default value of 86400000 (24 hours) will
       * apply.
       */
      signed_url_expiration_ms?: number | null;

      /**
       * IANA timezone for the agent (e.g. America/New_York). Defaults to
       * America/Los_Angeles if not set.
       */
      timezone?: string | null;

      /**
       * Optional title of the chat agent version. Used for your own reference.
       */
      version_title?: string | null;

      /**
       * Which webhook events this agent should receive. If not set, defaults to
       * chat_started, chat_ended, chat_analyzed.
       */
      webhook_events?: Array<'chat_started' | 'chat_ended' | 'chat_analyzed' | 'transcript_updated'> | null;

      /**
       * The timeout for the webhook in milliseconds. If not set, default value of 10000
       * will apply.
       */
      webhook_timeout_ms?: number;

      /**
       * The webhook for agent to listen to chat events. See what events it would get at
       * [webhook doc](/features/webhook). If set, will binds webhook events for this
       * agent to the specified url, and will ignore the account level webhook for this
       * agent. Set to `null` to remove webhook url from this agent.
       */
      webhook_url?: string | null;
    }

    export namespace Agent {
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
       * handbook configuration. Voice-only handbooks are not available for chat agents.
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
        high_empathy?: HandbookConfig.HighEmpathy;

        /**
         * Configuration for an enabled handbook. Omit custom_prompt or set it to null to
         * use the Retell-provided prompt. An empty string intentionally injects no prompt
         * for this handbook.
         */
        scope_boundaries?: HandbookConfig.ScopeBoundaries;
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
        export interface HighEmpathy {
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
       * System preset for post-chat analysis (chat agents). Use in
       * post_chat_analysis_data to override prompts or mark fields optional.
       */
      export interface ChatPresetAnalysisData {
        /**
         * Preset identifier for chat agent analysis.
         */
        name: 'chat_summary' | 'chat_successful' | 'user_sentiment';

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
        sms_destination?:
          | SendSMSTool.DestinationCustomerNumber
          | SendSMSTool.DestinationPhoneNumber
          | unknown;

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
    }

    /**
     * Settings for this chat's conversation flow response engine. Nodes, prompts, and
     * tools cannot be overridden. Node knowledge bases remain additive, and node
     * retrieval settings take precedence.
     */
    export interface ConversationFlow {
      /**
       * Replaces the flow's retrieval settings. Omitted keys use defaults of 3 for top_k
       * and 0.6 for filter_score. Null resets to these defaults.
       */
      kb_config?: ConversationFlow.KBConfig | unknown;

      /**
       * Replaces the flow's knowledge base IDs. Omit to inherit them, or set to null or
       * an empty array to clear them. Node knowledge bases are unaffected.
       */
      knowledge_base_ids?: Array<string> | null;

      /**
       * Model settings for this chat. Omitted settings are inherited. type is required
       * when primary is supplied. Chat supports cascading text models without a backup
       * model.
       */
      model_config?: ConversationFlow.ModelConfig;

      /**
       * Who starts the chat.
       */
      start_speaker?: 'user' | 'agent';
    }

    export namespace ConversationFlow {
      export interface KBConfig {
        /**
         * Similarity threshold for filtering search results
         */
        filter_score?: number;

        /**
         * Max number of chunks to retrieve for always-on search. As-needed search uses an
         * adaptive limit.
         */
        top_k?: number;
      }

      /**
       * Model settings for this chat. Omitted settings are inherited. type is required
       * when primary is supplied. Chat supports cascading text models without a backup
       * model.
       */
      export interface ModelConfig {
        /**
         * Set to null to remove an inherited backup model.
         */
        backup?: unknown | null;

        primary?: ModelConfig.Primary;

        /**
         * Randomness of the response, from 0 to 1. Defaults to 0; a lower value is
         * recommended for tool calling.
         */
        temperature?: number;

        type?: 'cascading';
      }

      export namespace ModelConfig {
        export interface Primary {
          /**
           * Available LLM models for agents.
           */
          model:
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
            | 'gemini-4-argon';

          /**
           * Capacity tier for a model. standard is always available. fast draws from
           * dedicated capacity for lower, steadier latency, and ultrafast is faster still on
           * voice agents; faster tiers cost more. Each model offers its own set of tiers,
           * and a tier the model does not offer is rejected.
           */
          tier?: 'standard' | 'fast' | 'ultrafast';
        }
      }
    }

    /**
     * Settings for this chat's Retell LLM response engine. Prompts and tools cannot be
     * overridden.
     */
    export interface RetellLlm {
      /**
       * First message from the agent. Null generates the opening message dynamically; an
       * empty string waits for the user to speak first.
       */
      begin_message?: string | null;

      /**
       * Replaces the retrieval settings. Omitted keys use defaults of 3 for top_k and
       * 0.6 for filter_score. Null resets to these defaults.
       */
      kb_config?: RetellLlm.KBConfig | unknown;

      /**
       * Replaces the engine's knowledge base IDs. Omit to inherit them, or set to null
       * or an empty array to clear them.
       */
      knowledge_base_ids?: Array<string> | null;

      /**
       * Model settings for this chat. Omitted settings are inherited. type is required
       * when primary is supplied. Chat supports cascading text models without a backup
       * model.
       */
      model_config?: RetellLlm.ModelConfig;

      /**
       * Who starts the chat.
       */
      start_speaker?: 'user' | 'agent';
    }

    export namespace RetellLlm {
      export interface KBConfig {
        /**
         * Similarity threshold for filtering search results
         */
        filter_score?: number;

        /**
         * Max number of chunks to retrieve for always-on search. As-needed search uses an
         * adaptive limit.
         */
        top_k?: number;
      }

      /**
       * Model settings for this chat. Omitted settings are inherited. type is required
       * when primary is supplied. Chat supports cascading text models without a backup
       * model.
       */
      export interface ModelConfig {
        /**
         * Set to null to remove an inherited backup model.
         */
        backup?: unknown | null;

        primary?: ModelConfig.Primary;

        /**
         * Randomness of the response, from 0 to 1. Defaults to 0; a lower value is
         * recommended for tool calling.
         */
        temperature?: number;

        type?: 'cascading';
      }

      export namespace ModelConfig {
        export interface Primary {
          /**
           * Available LLM models for agents.
           */
          model:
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
            | 'gemini-4-argon';

          /**
           * Capacity tier for a model. standard is always available. fast draws from
           * dedicated capacity for lower, steadier latency, and ultrafast is faster still on
           * voice agents; faster tiers cost more. Each model offers its own set of tiers,
           * and a tier the model does not offer is rejected.
           */
          tier?: 'standard' | 'fast' | 'ultrafast';
        }
      }
    }
  }
}

export interface ChatUpdateParams {
  /**
   * Custom attributes for the chat, as key-value pairs. Each attribute must first be
   * defined for your organization in the Retell dashboard (Chat History → Actions →
   * Custom attributes) before it can be set here. The object key must match the id
   * of an existing organization-level custom attribute; keys that do not match a
   * defined attribute are ignored and will not be saved. Values must be a string,
   * number, or boolean.
   */
  custom_attributes?: { [key: string]: string | number | boolean };

  /**
   * Data storage setting for this chat. Overrides the agent's default setting.
   * "everything" stores all data, "basic_attributes_only" stores only metadata.
   * Cannot be downgraded from more restrictive to less restrictive settings.
   */
  data_storage_setting?: 'everything' | 'basic_attributes_only';

  /**
   * An arbitrary object for storage purpose only. You can put anything here like
   * your internal customer id associated with the chat. Not used for processing. You
   * can later get this field from the chat object. Size limited to 50kB max.
   */
  metadata?: unknown;

  /**
   * Override dynamic variables represented as key-value pairs of strings. Setting
   * this will override or add the dynamic variables set in the agent during the
   * call. Only need to set the delta where you want to override, no need to set the
   * entire dynamic variables object. Setting this to null will remove any existing
   * override.
   */
  override_dynamic_variables?: { [key: string]: string } | null;
}

export interface ChatListParams {
  /**
   * Filter criteria for chats to retrieve.
   */
  filter_criteria?: ChatListParams.FilterCriteria;

  /**
   * Whether to include `total` (count of all chats matching `filter_criteria`,
   * ignoring `limit`/`skip`/`pagination_key`) in the response. Defaults to false.
   * Each enabled request triggers an additional aggregate query, so opt in only when
   * the total is needed.
   */
  include_total?: boolean;

  /**
   * Maximum number of chats to return.
   */
  limit?: number;

  /**
   * Opaque pagination cursor from a previous response.
   */
  pagination_key?: string;

  /**
   * Number of records to skip for pagination.
   */
  skip?: number;

  /**
   * Sort chats by `start_timestamp` in ascending or descending order.
   */
  sort_order?: 'ascending' | 'descending';
}

export namespace ChatListParams {
  /**
   * Filter criteria for chats to retrieve.
   */
  export interface FilterCriteria {
    /**
     * Filter by agent(s). Agent filters are connected by OR.
     */
    agent?: Array<FilterCriteria.Agent>;

    /**
     * Filter by the agent's phone number for SMS chats.
     */
    agent_number?: FilterCriteria.AgentNumber;

    /**
     * Filter by agent environment tag(s) (e.g. "prod", "staging").
     */
    agent_tag?: FilterCriteria.AgentTag;

    /**
     * Filter by chat ID.
     */
    chat_id?: FilterCriteria.StringFilter | FilterCriteria.EnumFilter;

    chat_status?: FilterCriteria.ChatStatus;

    /**
     * Filter by whether the chat was successful.
     */
    chat_successful?: FilterCriteria.ChatSuccessful;

    chat_type?: FilterCriteria.ChatType;

    /**
     * Filter by total chat cost in cents.
     */
    combined_cost?: FilterCriteria.NumberFilter | FilterCriteria.RangeFilter;

    /**
     * Filter by custom post-chat analysis outputs. Each filter `key` matches the
     * configured output's `name`.
     */
    custom_analysis_data?: Array<
      | FilterCriteria.StringFilter
      | FilterCriteria.NumberFilter
      | FilterCriteria.BooleanFilter
      | FilterCriteria.RangeFilter
      | FilterCriteria.EnumFilter
      | FilterCriteria.PresentFilter
    >;

    /**
     * Filter by organization-level attributes that attach business context to chats,
     * such as customer tier or campaign, so chats can be organized and filtered
     * consistently in Chat History. Use the attribute ID as `key` and the chat's
     * attribute value as `value`.
     */
    custom_attributes?: Array<
      | FilterCriteria.StringFilter
      | FilterCriteria.NumberFilter
      | FilterCriteria.BooleanFilter
      | FilterCriteria.RangeFilter
      | FilterCriteria.EnumFilter
      | FilterCriteria.PresentFilter
    >;

    data_storage_setting?: FilterCriteria.DataStorageSetting;

    direction?: FilterCriteria.Direction;

    disconnection_reason?: FilterCriteria.DisconnectionReason;

    /**
     * Filter by chat duration in milliseconds.
     */
    duration_ms?: FilterCriteria.NumberFilter | FilterCriteria.RangeFilter;

    /**
     * Filter by chat end timestamp (epoch ms).
     */
    end_timestamp?: FilterCriteria.NumberFilter | FilterCriteria.RangeFilter;

    is_escalated?: FilterCriteria.IsEscalated;

    /**
     * Filter by chat start timestamp (epoch ms).
     */
    start_timestamp?: FilterCriteria.NumberFilter | FilterCriteria.RangeFilter;

    /**
     * Filter by the user's phone number for SMS chats.
     */
    user_number?: FilterCriteria.UserNumber;

    user_sentiment?: FilterCriteria.UserSentiment;
  }

  export namespace FilterCriteria {
    export interface Agent {
      /**
       * The agent ID to filter on.
       */
      agent_id: string;

      /**
       * Specific versions to filter on. If omitted or empty, all versions are included.
       */
      version?: Array<number>;
    }

    /**
     * Filter by the agent's phone number for SMS chats.
     */
    export interface AgentNumber {
      /**
       * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
       */
      op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

      type: 'string';

      value: string;
    }

    /**
     * Filter by agent environment tag(s) (e.g. "prod", "staging").
     */
    export interface AgentTag {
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
    }

    export interface EnumFilter {
      /**
       * in: value is one of the listed values
       */
      op: 'in';

      type: 'enum';

      value: Array<string>;
    }

    export interface ChatStatus {
      /**
       * in: value is one of the listed values
       */
      op: 'in';

      type: 'enum';

      value: Array<'ongoing' | 'ended' | 'error'>;
    }

    /**
     * Filter by whether the chat was successful.
     */
    export interface ChatSuccessful {
      op: 'eq';

      type: 'boolean';

      value: boolean;
    }

    export interface ChatType {
      /**
       * in: value is one of the listed values
       */
      op: 'in';

      type: 'enum';

      value: Array<'api_chat' | 'sms_chat'>;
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

    export interface DataStorageSetting {
      /**
       * in: value is one of the listed values
       */
      op: 'in';

      type: 'enum';

      value: Array<'everything' | 'everything_except_pii' | 'basic_attributes_only'>;
    }

    export interface Direction {
      /**
       * in: value is one of the listed values
       */
      op: 'in';

      type: 'enum';

      value: Array<'inbound' | 'outbound'>;
    }

    export interface DisconnectionReason {
      /**
       * in: value is one of the listed values
       */
      op: 'in';

      type: 'enum';

      value: Array<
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
        | 'call_take_over'
      >;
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

    export interface IsEscalated {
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

    /**
     * Filter by the user's phone number for SMS chats.
     */
    export interface UserNumber {
      /**
       * eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains
       */
      op: 'eq' | 'ne' | 'sw' | 'ew' | 'co';

      type: 'string';

      value: string;
    }

    export interface UserSentiment {
      /**
       * in: value is one of the listed values
       */
      op: 'in';

      type: 'enum';

      value: Array<'Negative' | 'Positive' | 'Neutral' | 'Unknown'>;
    }
  }
}

export interface ChatCreateChatCompletionParams {
  /**
   * Unique id of the chat to create completion.
   */
  chat_id: string;

  /**
   * User message to generate agent chat completion. The message is stored before the
   * agent replies. An empty string stores no message and only has the agent take its
   * turn.
   */
  content: string;

  /**
   * Identifies this user message for 24 hours, so that a request retried with the
   * same key does not store the message a second time. Without it, every request
   * stores a new message.
   */
  idempotency_key?: string;
}

export interface ChatCreateSMSChatParams {
  /**
   * The phone number to send SMS from in E.164 format. Must be a number purchased
   * from Retell or imported to Retell with SMS capability.
   */
  from_number: string;

  /**
   * The phone number to send SMS to in E.164 format
   */
  to_number: string;

  /**
   * If true, the chat is rejected with a 400 error when the contact for to_number is
   * marked do_not_call. The check is skipped when the organization has opted out of
   * contacts. If omitted, the default value is false.
   */
  honor_internal_dnc?: boolean;

  /**
   * An arbitrary object for storage purpose only. You can put anything here like
   * your internal customer id associated with the chat. Not used for processing. You
   * can later get this field from the chat object.
   */
  metadata?: unknown;

  /**
   * For this particular chat, override the agent used with this agent id. This does
   * not bind the agent to this number, this is for one time override.
   */
  override_agent_id?: string;

  /**
   * For this particular chat, override the agent version used with this version.
   * This does not bind the agent version to this number, this is for one time
   * override.
   */
  override_agent_version?: string | number;

  /**
   * Add optional dynamic variables in key value pairs of string that injects into
   * your Response Engine prompt and tool description. Only applicable for Response
   * Engine.
   */
  retell_llm_dynamic_variables?: { [key: string]: string };
}

export type ChatRecordMessageParams = ChatRecordMessageParams.Variant0 | ChatRecordMessageParams.Variant1;

export declare namespace ChatRecordMessageParams {
  export interface Variant0 {
    idempotency_key: string;

    message: string;

    role: 'user';
  }

  export interface Variant1 {
    idempotency_key: string;

    message: string;

    role: 'transfer_target';

    metadata?: Variant1.Metadata;
  }

  export namespace Variant1 {
    export interface Metadata {
      transfer_target_name?: string;
    }
  }
}

export declare namespace Chat {
  export {
    type ChatResponse as ChatResponse,
    type ChatListResponse as ChatListResponse,
    type ChatCreateChatCompletionResponse as ChatCreateChatCompletionResponse,
    type ChatRecordMessageResponse as ChatRecordMessageResponse,
    type ChatCreateParams as ChatCreateParams,
    type ChatUpdateParams as ChatUpdateParams,
    type ChatListParams as ChatListParams,
    type ChatCreateChatCompletionParams as ChatCreateChatCompletionParams,
    type ChatCreateSMSChatParams as ChatCreateSMSChatParams,
    type ChatRecordMessageParams as ChatRecordMessageParams,
  };
}

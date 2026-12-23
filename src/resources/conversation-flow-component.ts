// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class ConversationFlowComponent extends APIResource {
  /**
   * Create a new shared conversation flow component
   *
   * @example
   * ```ts
   * const conversationFlowComponentResponse =
   *   await client.conversationFlowComponent.create({
   *     name: 'Customer Information Collector',
   *     nodes: [
   *       {
   *         id: 'collect_info',
   *         instruction: {
   *           text: 'Ask the customer for their name and contact information.',
   *           type: 'prompt',
   *         },
   *         type: 'conversation',
   *       },
   *     ],
   *   });
   * ```
   */
  create(
    body: ConversationFlowComponentCreateParams,
    options?: RequestOptions,
  ): APIPromise<ConversationFlowComponentResponse> {
    return this._client.post('/create-conversation-flow-component', { body, ...options });
  }

  /**
   * Get a shared conversation flow component
   *
   * @example
   * ```ts
   * const conversationFlowComponentResponse =
   *   await client.conversationFlowComponent.retrieve(
   *     'conversation_flow_component_id',
   *   );
   * ```
   */
  retrieve(
    conversationFlowComponentID: string,
    options?: RequestOptions,
  ): APIPromise<ConversationFlowComponentResponse> {
    return this._client.get(path`/get-conversation-flow-component/${conversationFlowComponentID}`, options);
  }

  /**
   * Update an existing shared conversation flow component. Shared components have no
   * versions, so the change applies at once to every flow that uses it, published
   * versions included.
   *
   * @example
   * ```ts
   * const conversationFlowComponentResponse =
   *   await client.conversationFlowComponent.update(
   *     'conversation_flow_component_id',
   *   );
   * ```
   */
  update(
    conversationFlowComponentID: string,
    body: ConversationFlowComponentUpdateParams,
    options?: RequestOptions,
  ): APIPromise<ConversationFlowComponentResponse> {
    return this._client.patch(path`/update-conversation-flow-component/${conversationFlowComponentID}`, {
      body,
      ...options,
    });
  }

  /**
   * List shared conversation flow components with pagination
   *
   * @example
   * ```ts
   * const conversationFlowComponents =
   *   await client.conversationFlowComponent.list();
   * ```
   */
  list(
    query: ConversationFlowComponentListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ConversationFlowComponentListResponse> {
    return this._client.get('/v2/list-conversation-flow-components', { query, ...options });
  }

  /**
   * Delete a shared conversation flow component. When deleting a shared component,
   * creates local copies for all linked conversation flows.
   *
   * @example
   * ```ts
   * await client.conversationFlowComponent.delete(
   *   'conversation_flow_component_id',
   * );
   * ```
   */
  delete(conversationFlowComponentID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/delete-conversation-flow-component/${conversationFlowComponentID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export interface ConversationFlowComponentResponse {
  /**
   * Unique identifier for the component
   */
  conversation_flow_component_id: string;

  /**
   * Name of the component
   */
  name: string;

  /**
   * Nodes that make up the component
   */
  nodes: Array<
    | ConversationFlowComponentResponse.ConversationNode
    | ConversationFlowComponentResponse.SubagentNode
    | ConversationFlowComponentResponse.EndNode
    | ConversationFlowComponentResponse.FunctionNode
    | ConversationFlowComponentResponse.CodeNode
    | ConversationFlowComponentResponse.EscalateChatNode
    | ConversationFlowComponentResponse.TransferCallNode
    | ConversationFlowComponentResponse.PressDigitNode
    | ConversationFlowComponentResponse.BranchNode
    | ConversationFlowComponentResponse.SMSNode
    | ConversationFlowComponentResponse.ExtractDynamicVariablesNode
    | ConversationFlowComponentResponse.AgentSwapNode
    | ConversationFlowComponentResponse.McpNode
    | ConversationFlowComponentResponse.ComponentNode
    | ConversationFlowComponentResponse.BridgeTransferNode
    | ConversationFlowComponentResponse.CancelTransferNode
  >;

  /**
   * Timestamp of last user modification
   */
  user_modified_timestamp: number;

  /**
   * Display position for the begin tag in the frontend
   */
  begin_tag_display_position?: ConversationFlowComponentResponse.BeginTagDisplayPosition | null;

  /**
   * If enabled, the whole component will be converted as a Single Prompt agent.
   */
  flex_mode?: boolean | null;

  /**
   * IDs of conversation flows linked to this shared component
   */
  linked_conversation_flow_ids?: Array<string>;

  /**
   * A list of MCP server configurations to use for this component
   */
  mcps?: Array<ConversationFlowComponentResponse.Mcp> | null;

  /**
   * Visual annotations displayed on the flow canvas.
   */
  notes?: Array<ConversationFlowComponentResponse.Note> | null;

  /**
   * ID of the starting node
   */
  start_node_id?: string | null;

  /**
   * Tools available within the component
   */
  tools?: Array<
    ConversationFlowComponentResponse.CustomTool | ConversationFlowComponentResponse.AppTool
  > | null;
}

export namespace ConversationFlowComponentResponse {
  export interface ConversationNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    instruction: ConversationNode.NodeInstructionPrompt | ConversationNode.NodeInstructionStaticText;

    /**
     * Type of the node
     */
    type: 'conversation';

    /**
     * If set, overrides the agent-level allow_dtmf_interruption for this node only.
     */
    allow_dtmf_interruption?: boolean | null;

    /**
     * For conversation and subagent nodes, transitions unconditionally after the user
     * responds. Use as the node's only outgoing edge.
     */
    always_edge?: ConversationNode.AlwaysEdge;

    /**
     * If set, replaces the agent-level boosted_keywords while this node is active. Set
     * to an empty list to disable boosted keywords for this node. Entries may
     * reference dynamic variables with `{{variable}}` syntax, resolved when the node
     * is entered.
     */
    boosted_keywords?: Array<string> | null;

    /**
     * Custom transcription settings. Required when stt_mode is custom.
     */
    custom_stt_config?: ConversationNode.CustomSttConfig | null;

    /**
     * Position for frontend display
     */
    display_position?: ConversationNode.DisplayPosition;

    edges?: Array<ConversationNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: ConversationNode.ElseEdge;

    finetune_conversation_examples?: Array<ConversationNode.FinetuneConversationExample>;

    finetune_transition_examples?: Array<ConversationNode.FinetuneTransitionExample>;

    global_node_setting?: ConversationNode.GlobalNodeSetting;

    interruption_sensitivity?: number | null;

    /**
     * Knowledge base configuration for RAG retrieval at the node level. If
     * kb_instruction is set here, it overrides the flow-level kb_instruction.
     */
    kb_config?: ConversationNode.KBConfig;

    /**
     * Knowledge base IDs for RAG (Retrieval-Augmented Generation).
     */
    knowledge_base_ids?: Array<string> | null;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: ConversationNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If set, overrides the agent-level reminder_max_count for this node only. Set to
     * 0 to disable reminders for this node.
     */
    reminder_max_count?: number | null;

    /**
     * If set (in milliseconds), overrides the agent-level reminder_trigger_ms for this
     * node only.
     */
    reminder_trigger_ms?: number | null;

    responsiveness?: number | null;

    /**
     * For conversation and subagent nodes, transitions after the agent finishes
     * speaking, without waiting for a user response. Use as the node's only outgoing
     * edge.
     */
    skip_response_edge?: ConversationNode.SkipResponseEdge;

    /**
     * Allow skipping this node when its questions are already answered in the current
     * conversation or in saved contact memory when memory reading is enabled.
     */
    skippable?: boolean;

    /**
     * Balance between speed and accuracy. Fast optimizes for speed using the provider
     * configuration, accurate optimizes for accuracy using the provider configuration,
     * and custom uses custom_stt_config.
     */
    stt_mode?: 'fast' | 'accurate' | 'custom' | null;

    voice_speed?: number | null;
  }

  export namespace ConversationNode {
    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * For conversation and subagent nodes, transitions unconditionally after the user
     * responds. Use as the node's only outgoing edge.
     */
    export interface AlwaysEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | AlwaysEdge.PromptCondition
        | AlwaysEdge.EquationCondition
        | AlwaysEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace AlwaysEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Always" for always edge
         */
        prompt?: 'Always';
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
        /**
         * Must be "Always" for always edge
         */
        prompt: 'Always';

        type: 'prompt';
      }
    }

    /**
     * Custom transcription settings. Required when stt_mode is custom.
     */
    export interface CustomSttConfig {
      /**
       * Endpointing timeout in milliseconds. Minimum is 100 for Azure, 10 for Deepgram,
       * 500 for Soniox, 100 for AssemblyAI, and 100 for Muse. Muse detects turn ends
       * itself and ignores this value.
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
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneConversationExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the conversation should be.
       */
      transcript: Array<
        | FinetuneConversationExample.UnionMember0
        | FinetuneConversationExample.UnionMember1
        | FinetuneConversationExample.UnionMember2
      >;
    }

    export namespace FinetuneConversationExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Knowledge base configuration for RAG retrieval at the node level. If
     * kb_instruction is set here, it overrides the flow-level kb_instruction.
     */
    export interface KBConfig {
      /**
       * Similarity threshold for filtering search results
       */
      filter_score?: number;

      /**
       * Max number of knowledge base chunks to retrieve
       */
      top_k?: number;
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

    /**
     * For conversation and subagent nodes, transitions after the agent finishes
     * speaking, without waiting for a user response. Use as the node's only outgoing
     * edge.
     */
    export interface SkipResponseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | SkipResponseEdge.PromptCondition
        | SkipResponseEdge.EquationCondition
        | SkipResponseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace SkipResponseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Skip response" for skip response edge
         */
        prompt?: 'Skip response';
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
        /**
         * Must be "Skip response" for skip response edge
         */
        prompt: 'Skip response';

        type: 'prompt';
      }
    }
  }

  export interface SubagentNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    instruction: SubagentNode.Instruction;

    /**
     * Type of the node
     */
    type: 'subagent';

    /**
     * If set, overrides the agent-level allow_dtmf_interruption for this node only.
     */
    allow_dtmf_interruption?: boolean | null;

    /**
     * For conversation and subagent nodes, transitions unconditionally after the user
     * responds. Use as the node's only outgoing edge.
     */
    always_edge?: SubagentNode.AlwaysEdge;

    /**
     * If set, replaces the agent-level boosted_keywords while this node is active. Set
     * to an empty list to disable boosted keywords for this node. Entries may
     * reference dynamic variables with `{{variable}}` syntax, resolved when the node
     * is entered.
     */
    boosted_keywords?: Array<string> | null;

    /**
     * Custom transcription settings. Required when stt_mode is custom.
     */
    custom_stt_config?: SubagentNode.CustomSttConfig | null;

    /**
     * Position for frontend display
     */
    display_position?: SubagentNode.DisplayPosition;

    edges?: Array<SubagentNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: SubagentNode.ElseEdge;

    finetune_conversation_examples?: Array<SubagentNode.FinetuneConversationExample>;

    finetune_transition_examples?: Array<SubagentNode.FinetuneTransitionExample>;

    global_node_setting?: SubagentNode.GlobalNodeSetting;

    interruption_sensitivity?: number | null;

    /**
     * Knowledge base configuration for RAG retrieval at the node level. If
     * kb_instruction is set here, it overrides the flow-level kb_instruction.
     */
    kb_config?: SubagentNode.KBConfig;

    /**
     * Knowledge base IDs for RAG (Retrieval-Augmented Generation).
     */
    knowledge_base_ids?: Array<string> | null;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: SubagentNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If set, overrides the agent-level reminder_max_count for this node only. Set to
     * 0 to disable reminders for this node.
     */
    reminder_max_count?: number | null;

    /**
     * If set (in milliseconds), overrides the agent-level reminder_trigger_ms for this
     * node only.
     */
    reminder_trigger_ms?: number | null;

    responsiveness?: number | null;

    /**
     * For conversation and subagent nodes, transitions after the agent finishes
     * speaking, without waiting for a user response. Use as the node's only outgoing
     * edge.
     */
    skip_response_edge?: SubagentNode.SkipResponseEdge;

    /**
     * Allow skipping this node when its questions are already answered in the current
     * conversation or in saved contact memory when memory reading is enabled.
     */
    skippable?: boolean;

    /**
     * Balance between speed and accuracy. Fast optimizes for speed using the provider
     * configuration, accurate optimizes for accuracy using the provider configuration,
     * and custom uses custom_stt_config.
     */
    stt_mode?: 'fast' | 'accurate' | 'custom' | null;

    /**
     * The tool ids of the tools defined in main conversation flow or component that
     * can be used in this subagent node.
     */
    tool_ids?: Array<string> | null;

    /**
     * The tools owned by this subagent node. This includes other tool types like
     * transfer_call, agent_swap, etc.
     */
    tools?: Array<
      | SubagentNode.EscalateChatTool
      | SubagentNode.EndCallTool
      | SubagentNode.TransferCallTool
      | SubagentNode.AgentSwapTool
      | SubagentNode.PressDigitTool
      | SubagentNode.SendSMSTool
      | SubagentNode.CustomTool
      | SubagentNode.CodeTool
      | SubagentNode.ExtractDynamicVariableTool
      | SubagentNode.BridgeTransferTool
      | SubagentNode.CancelTransferTool
      | SubagentNode.McpTool
      | SubagentNode.AppTool
    > | null;

    voice_speed?: number | null;
  }

  export namespace SubagentNode {
    export interface Instruction {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    /**
     * For conversation and subagent nodes, transitions unconditionally after the user
     * responds. Use as the node's only outgoing edge.
     */
    export interface AlwaysEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | AlwaysEdge.PromptCondition
        | AlwaysEdge.EquationCondition
        | AlwaysEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace AlwaysEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Always" for always edge
         */
        prompt?: 'Always';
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
        /**
         * Must be "Always" for always edge
         */
        prompt: 'Always';

        type: 'prompt';
      }
    }

    /**
     * Custom transcription settings. Required when stt_mode is custom.
     */
    export interface CustomSttConfig {
      /**
       * Endpointing timeout in milliseconds. Minimum is 100 for Azure, 10 for Deepgram,
       * 500 for Soniox, 100 for AssemblyAI, and 100 for Muse. Muse detects turn ends
       * itself and ignores this value.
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
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneConversationExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the conversation should be.
       */
      transcript: Array<
        | FinetuneConversationExample.UnionMember0
        | FinetuneConversationExample.UnionMember1
        | FinetuneConversationExample.UnionMember2
      >;
    }

    export namespace FinetuneConversationExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Knowledge base configuration for RAG retrieval at the node level. If
     * kb_instruction is set here, it overrides the flow-level kb_instruction.
     */
    export interface KBConfig {
      /**
       * Similarity threshold for filtering search results
       */
      filter_score?: number;

      /**
       * Max number of knowledge base chunks to retrieve
       */
      top_k?: number;
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

    /**
     * For conversation and subagent nodes, transitions after the agent finishes
     * speaking, without waiting for a user response. Use as the node's only outgoing
     * edge.
     */
    export interface SkipResponseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | SkipResponseEdge.PromptCondition
        | SkipResponseEdge.EquationCondition
        | SkipResponseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace SkipResponseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Skip response" for skip response edge
         */
        prompt?: 'Skip response';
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
        /**
         * Must be "Skip response" for skip response edge
         */
        prompt: 'Skip response';

        type: 'prompt';
      }
    }

    export interface EscalateChatTool {
      destination: EscalateChatTool.Destination;

      /**
       * What the agent says once the destination webhook returns a 2xx response, right
       * before the human takes over.
       */
      handoff_message: EscalateChatTool.NodeInstructionPrompt | EscalateChatTool.NodeInstructionStaticText;

      name: string;

      type: 'escalate_chat';

      description?: string;
    }

    export namespace EscalateChatTool {
      export interface Destination {
        destination: Destination.Destination;

        type: 'webhook';
      }

      export namespace Destination {
        export interface Destination {
          method: 'POST' | 'PUT';

          /**
           * Customer webhook URL for transfer requests and forwarded SMS messages.
           */
          url: string;

          headers?: { [key: string]: string };

          max_retry?: number;

          /**
           * Customer-defined fields nested in args on chat_transfer_requested events, in the
           * same format as custom function parameters. A property with const is sent as that
           * fixed value, with dynamic variables such as {{customer_id}} resolved. Any other
           * property is inferred by the LLM from its description.
           */
          parameters?: Destination.Parameters;

          query_params?: { [key: string]: string };

          timeout_ms?: number;
        }

        export namespace Destination {
          /**
           * Customer-defined fields nested in args on chat_transfer_requested events, in the
           * same format as custom function parameters. A property with const is sent as that
           * fixed value, with dynamic variables such as {{customer_id}} resolved. Any other
           * property is inferred by the LLM from its description.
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
      }

      export interface NodeInstructionPrompt {
        /**
         * The prompt text for the instruction
         */
        text: string;

        /**
         * Type of instruction
         */
        type: 'prompt';
      }

      export interface NodeInstructionStaticText {
        /**
         * The static text for the instruction
         */
        text: string;

        /**
         * Type of instruction
         */
        type: 'static_text';
      }
    }

    export interface EndCallTool {
      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state transitions). Must be consisted of
       * a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64
       * (no space allowed).
       */
      name: string;

      type: 'end_call';

      /**
       * Custom SIP headers sent on the outgoing BYE when ending the call. Header names
       * must start with X- or x-. Supports dynamic variables.
       */
      custom_sip_headers?: { [key: string]: string };

      /**
       * Describes what the tool does, sometimes can also include information about when
       * to call the tool.
       */
      description?: string;

      /**
       * Describes what to say to user when ending the call. Only applicable when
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
       * If true, will speak during execution.
       */
      speak_during_execution?: boolean;
    }

    export interface TransferCallTool {
      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state edges).
       */
      name: string;

      transfer_destination:
        | TransferCallTool.TransferDestinationPredefined
        | TransferCallTool.TransferDestinationInferred;

      transfer_option:
        | TransferCallTool.TransferOptionColdTransfer
        | TransferCallTool.TransferOptionWarmTransfer
        | TransferCallTool.TransferOptionAgenticWarmTransfer;

      type: 'transfer_call';

      /**
       * Custom SIP headers to be added to the call.
       */
      custom_sip_headers?: { [key: string]: string };

      /**
       * Describes what the tool does, sometimes can also include information about when
       * to call the tool.
       */
      description?: string;

      /**
       * Describes what to say to user when transferring the call. Only applicable when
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
       * If true, the e.164 validation will be ignored for the from_number. This can be
       * useful when you want to dial to internal pseudo numbers. This only applies when
       * you are using custom telephony and does not apply when you are using Retell
       * Telephony. If omitted, the default value is false.
       */
      ignore_e164_validation?: boolean;

      /**
       * If true, will speak during execution.
       */
      speak_during_execution?: boolean;
    }

    export namespace TransferCallTool {
      export interface TransferDestinationPredefined {
        /**
         * The number to transfer to in E.164 format or a dynamic variable like
         * {{transfer_number}}.
         */
        number: string;

        /**
         * The type of transfer destination.
         */
        type: 'predefined';

        /**
         * Extension digits to dial after the main number connects. Sent via DTMF. Allow
         * digits, '\*', '#', or a dynamic variable like {{extension}}.
         */
        extension?: string;
      }

      export interface TransferDestinationInferred {
        /**
         * The prompt to be used to help infer the transfer destination. The model will
         * take the global prompt, the call transcript, and this prompt together to deduce
         * the right number to transfer to. Can contain dynamic variables.
         */
        prompt: string;

        /**
         * The type of transfer destination.
         */
        type: 'inferred';
      }

      export interface TransferOptionColdTransfer {
        /**
         * The type of the transfer.
         */
        type: 'cold_transfer';

        /**
         * The mode of the cold transfer. If set to `sip_refer`, will use SIP REFER to
         * transfer the call. If set to `sip_invite`, will use SIP INVITE to transfer the
         * call.
         */
        cold_transfer_mode?: 'sip_refer' | 'sip_invite';

        /**
         * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
         * `custom`. Must reference an audio asset owned by the organization (see
         * create-asset).
         */
        custom_on_hold_music_asset_id?: string;

        /**
         * The music to play while the caller is being transferred. If omitted, preserves
         * the existing transfer audio behavior. Use `custom` together with
         * `custom_on_hold_music_asset_id` to play an uploaded audio asset.
         */
        on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

        /**
         * If set to true, will show transferee (the user, not the AI agent) as caller when
         * transferring. Requires the telephony side to support caller id override. Retell
         * Twilio numbers support this option. This parameter takes effect only when
         * `cold_transfer_mode` is set to `sip_invite`. When using `sip_refer`, this option
         * is not available. Retell Twilio numbers always use user's number as the caller
         * id when using `sip refer` cold transfer mode.
         */
        show_transferee_as_caller?: boolean;

        /**
         * Override the ring duration for this specific transfer, in milliseconds. If not
         * set, falls back to the agent-level `ring_duration_ms`.
         */
        transfer_ring_duration_ms?: number;
      }

      export interface TransferOptionWarmTransfer {
        /**
         * The type of the transfer.
         */
        type: 'warm_transfer';

        /**
         * The time to wait before considering transfer fails.
         */
        agent_detection_timeout_ms?: number;

        /**
         * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
         * `custom`. Must reference an audio asset owned by the organization (see
         * create-asset).
         */
        custom_on_hold_music_asset_id?: string;

        /**
         * Whether to play an audio cue when bridging the call. Defaults to true.
         */
        enable_bridge_audio_cue?: boolean;

        /**
         * IVR navigation option to run when doing human detection. This prompt will guide
         * the AI on how to navigate the IVR system.
         */
        ivr_option?: TransferOptionWarmTransfer.IvrOption;

        /**
         * The music to play while the caller is being transferred. Use `custom` together
         * with `custom_on_hold_music_asset_id` to play an uploaded audio asset.
         */
        on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

        /**
         * If true, skips human detection during the transfer. Defaults to false.
         */
        opt_out_human_detection?: boolean;

        /**
         * If set, when transfer is connected, will say the handoff message only to the
         * agent receiving the transfer. Can leave either a static message or a dynamic one
         * based on prompt. Set to null to disable warm handoff.
         */
        private_handoff_option?:
          | TransferOptionWarmTransfer.WarmTransferPrompt
          | TransferOptionWarmTransfer.WarmTransferStaticMessage;

        /**
         * If set, when transfer is successful, will say the handoff message to both the
         * transferee and the agent receiving the transfer. Can leave either a static
         * message or a dynamic one based on prompt. Set to null to disable warm handoff.
         */
        public_handoff_option?:
          | TransferOptionWarmTransfer.WarmTransferPrompt
          | TransferOptionWarmTransfer.WarmTransferStaticMessage;

        /**
         * If set to true, will show transferee (the user, not the AI agent) as caller when
         * transferring, requires the telephony side to support caller id override. Retell
         * Twilio numbers support this option.
         */
        show_transferee_as_caller?: boolean;

        /**
         * Override the ring duration for this specific transfer, in milliseconds. If not
         * set, falls back to the agent-level `ring_duration_ms`.
         */
        transfer_ring_duration_ms?: number;
      }

      export namespace TransferOptionWarmTransfer {
        /**
         * IVR navigation option to run when doing human detection. This prompt will guide
         * the AI on how to navigate the IVR system.
         */
        export interface IvrOption {
          /**
           * The prompt to be used for warm handoff. Can contain dynamic variables.
           */
          prompt?: string;

          type?: 'prompt';
        }

        export interface WarmTransferPrompt {
          /**
           * The prompt to be used for warm handoff. Can contain dynamic variables.
           */
          prompt?: string;

          type?: 'prompt';
        }

        export interface WarmTransferStaticMessage {
          /**
           * The static message to be used for warm handoff. Can contain dynamic variables.
           */
          message?: string;

          type?: 'static_message';
        }

        export interface WarmTransferPrompt {
          /**
           * The prompt to be used for warm handoff. Can contain dynamic variables.
           */
          prompt?: string;

          type?: 'prompt';
        }

        export interface WarmTransferStaticMessage {
          /**
           * The static message to be used for warm handoff. Can contain dynamic variables.
           */
          message?: string;

          type?: 'static_message';
        }
      }

      export interface TransferOptionAgenticWarmTransfer {
        /**
         * Configuration for agentic warm transfer. Required for agentic warm transfer.
         */
        agentic_transfer_config: TransferOptionAgenticWarmTransfer.AgenticTransferConfig;

        /**
         * The type of the transfer.
         */
        type: 'agentic_warm_transfer';

        /**
         * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
         * `custom`. Must reference an audio asset owned by the organization (see
         * create-asset).
         */
        custom_on_hold_music_asset_id?: string;

        /**
         * Whether to play an audio cue when bridging the call. Defaults to true.
         */
        enable_bridge_audio_cue?: boolean;

        /**
         * The music to play while the caller is being transferred. Use `custom` together
         * with `custom_on_hold_music_asset_id` to play an uploaded audio asset.
         */
        on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

        /**
         * If set, when transfer is successful, will say the handoff message to both the
         * transferee and the agent receiving the transfer. Can leave either a static
         * message or a dynamic one based on prompt. Set to null to disable warm handoff.
         */
        public_handoff_option?:
          | TransferOptionAgenticWarmTransfer.WarmTransferPrompt
          | TransferOptionAgenticWarmTransfer.WarmTransferStaticMessage;

        /**
         * If set to true, will show transferee (the user, not the AI agent) as caller when
         * transferring, requires the telephony side to support caller id override. Retell
         * Twilio numbers support this option.
         */
        show_transferee_as_caller?: boolean;

        /**
         * Override the ring duration for this specific transfer, in milliseconds. If not
         * set, falls back to the agent-level `ring_duration_ms`.
         */
        transfer_ring_duration_ms?: number;
      }

      export namespace TransferOptionAgenticWarmTransfer {
        /**
         * Configuration for agentic warm transfer. Required for agentic warm transfer.
         */
        export interface AgenticTransferConfig {
          /**
           * The action to take when the transfer agent times out without making a decision.
           * Defaults to cancel_transfer.
           */
          action_on_timeout?: 'bridge_transfer' | 'cancel_transfer';

          /**
           * The agent that will mediate the transfer decision.
           */
          transfer_agent?: AgenticTransferConfig.TransferAgent;

          /**
           * The maximum time to wait for the transfer agent to make a decision, in
           * milliseconds. Defaults to 30000 (30 seconds).
           */
          transfer_timeout_ms?: number;
        }

        export namespace AgenticTransferConfig {
          /**
           * The agent that will mediate the transfer decision.
           */
          export interface TransferAgent {
            /**
             * The agent ID of the transfer agent. This agent must have isTransferAgent set to
             * true and should use bridge_transfer and cancel_transfer tools (for Retell LLM)
             * or BridgeTransferNode and CancelTransferNode (for Conversation Flow).
             */
            agent_id: string;

            /**
             * The version of the transfer agent to use.
             */
            agent_version: string | number;
          }
        }

        export interface WarmTransferPrompt {
          /**
           * The prompt to be used for warm handoff. Can contain dynamic variables.
           */
          prompt?: string;

          type?: 'prompt';
        }

        export interface WarmTransferStaticMessage {
          /**
           * The static message to be used for warm handoff. Can contain dynamic variables.
           */
          message?: string;

          type?: 'static_message';
        }
      }
    }

    export interface AgentSwapTool {
      /**
       * The id of the agent to swap to, or a dynamic variable like {{target_agent_id}}.
       */
      agent_id: string;

      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state edges).
       */
      name: string;

      /**
       * Post call analysis setting for the agent swap.
       */
      post_call_analysis_setting: 'both_agents' | 'only_destination_agent';

      type: 'agent_swap';

      /**
       * The version of the agent to swap to. If not specified, will use the latest
       * version.
       */
      agent_version?: string | number;

      /**
       * Describes what the tool does, sometimes can also include information about when
       * to call the tool.
       */
      description?: string;

      /**
       * The message for the agent to speak when executing agent swap.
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
       * If true, keep the current language when swapping agents. Defaults to false.
       */
      keep_current_language?: boolean;

      /**
       * If true, keep the current voice and ambient sound settings when swapping agents.
       * Otherwise, use the destination agent's voice and ambient sound settings.
       * Defaults to false.
       */
      keep_current_voice?: boolean;

      speak_during_execution?: boolean;

      /**
       * If true, restart the max call duration timer at the swap using the destination
       * agent's max_call_duration_ms, capped so the whole call never exceeds 2 hours.
       * Otherwise, the timer already running is left unchanged. Voice calls only.
       * Defaults to false.
       */
      use_swap_agent_max_duration?: boolean;

      /**
       * Webhook setting for the agent swap, defaults to only source.
       */
      webhook_setting?: 'both_agents' | 'only_destination_agent' | 'only_source_agent';
    }

    export interface PressDigitTool {
      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state transitions). Must be consisted of
       * a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64
       * (no space allowed).
       */
      name: string;

      type: 'press_digit';

      /**
       * Delay in milliseconds before pressing the digit, because a lot of IVR systems
       * speak very slowly, and a delay can make sure the agent hears the full menu.
       * Default to 1000 ms (1s). Valid range is 0 to 5000 ms (inclusive).
       */
      delay_ms?: number;

      /**
       * Describes what the tool does, sometimes can also include information about when
       * to call the tool.
       */
      description?: string;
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

    export interface ExtractDynamicVariableTool {
      /**
       * Describes what the tool does, sometimes can also include information about when
       * to call the tool.
       */
      description: string;

      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
       * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
       * allowed).
       */
      name: string;

      type: 'extract_dynamic_variable';

      /**
       * The variables to be extracted.
       */
      variables: Array<
        | ExtractDynamicVariableTool.StringAnalysisData
        | ExtractDynamicVariableTool.EnumAnalysisData
        | ExtractDynamicVariableTool.BooleanAnalysisData
        | ExtractDynamicVariableTool.NumberAnalysisData
      >;

      /**
       * If true, play a typing sound on the agent audio track while this tool is
       * executing.
       */
      enable_typing_sound?: boolean;
    }

    export namespace ExtractDynamicVariableTool {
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
    }

    export interface BridgeTransferTool {
      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state transitions). Must be consisted of
       * a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64
       * (no space allowed).
       */
      name: string;

      type: 'bridge_transfer';

      /**
       * Describes what the tool does. This tool is only available to transfer agents
       * (agents with isTransferAgent set to true) in agentic warm transfer mode. When
       * invoked, it bridges the original caller to the transfer target and ends the
       * transfer agent call.
       */
      description?: string;

      /**
       * Describes what to say to user when bridging the transfer. Only applicable when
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
       * If true, will speak during execution.
       */
      speak_during_execution?: boolean;
    }

    export interface CancelTransferTool {
      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state transitions). Must be consisted of
       * a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64
       * (no space allowed).
       */
      name: string;

      type: 'cancel_transfer';

      /**
       * Describes what the tool does. This tool is only available to transfer agents
       * (agents with isTransferAgent set to true) in agentic warm transfer mode. When
       * invoked, it cancels the transfer, returns the original caller to the main agent,
       * and ends the transfer agent call.
       */
      description?: string;

      /**
       * Describes what to say to user when cancelling the transfer. Only applicable when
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
       * If true, will speak during execution.
       */
      speak_during_execution?: boolean;
    }

    export interface McpTool {
      /**
       * Description of the MCP tool.
       */
      description: string;

      /**
       * Name of the MCP tool.
       */
      name: string;

      type: 'mcp';

      /**
       * If true, play a typing sound on the agent audio track while this MCP tool is
       * executing.
       */
      enable_typing_sound?: boolean;

      /**
       * The description for the sentence agent say during execution. Only applicable
       * when speak_during_execution is true. Can write what to say or even provide
       * examples. The default is "The message you will say to callee when calling this
       * tool. Make sure it fits into the conversation smoothly.".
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
       * The input schema of the MCP tool.
       */
      input_schema?: { [key: string]: string };

      /**
       * Unique id of the MCP.
       */
      mcp_id?: string;

      /**
       * Response variables to add to dynamic variables, key is the variable name, value
       * is the path to the variable in the response
       */
      response_variables?: { [key: string]: string };

      /**
       * Determines whether the agent would call LLM another time and speak when the
       * result of function is obtained. Usually this needs to get turned on so user can
       * get update for the function call.
       */
      speak_after_execution?: boolean;

      /**
       * Determines whether the agent would say sentence like "One moment, let me check
       * that." when executing the function. Recommend to turn on if your function call
       * takes over 1s (including network) to complete, so that your agent remains
       * responsive.
       */
      speak_during_execution?: boolean;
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
  }

  export interface EndNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Type of the node
     */
    type: 'end';

    /**
     * Custom SIP headers sent on the outgoing BYE when ending the call. Header names
     * must start with X- or x-. Supports dynamic variables.
     */
    custom_sip_headers?: { [key: string]: string };

    /**
     * Position for frontend display
     */
    display_position?: EndNode.DisplayPosition;

    global_node_setting?: EndNode.GlobalNodeSetting;

    /**
     * What to say when ending the call, only used when speak during execution
     */
    instruction?: EndNode.NodeInstructionPrompt | EndNode.NodeInstructionStaticText;

    /**
     * Overrides the agent's interruption sensitivity while this node is active. Set to
     * 0 to prevent speech interruptions. Omit or set to null to inherit the agent
     * setting. Not applied in Flex Mode.
     */
    interruption_sensitivity?: number | null;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: EndNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;
  }

  export namespace EndNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface FunctionNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Tool ID for function nodes
     */
    tool_id: string;

    /**
     * Tool type for function nodes
     */
    tool_type: 'local' | 'shared';

    /**
     * Type of the node
     */
    type: 'function';

    /**
     * Whether to wait for tool result
     */
    wait_for_result: boolean;

    /**
     * Position for frontend display
     */
    display_position?: FunctionNode.DisplayPosition;

    edges?: Array<FunctionNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: FunctionNode.ElseEdge;

    /**
     * If true, play a typing sound while this function executes.
     */
    enable_typing_sound?: boolean;

    finetune_transition_examples?: Array<FunctionNode.FinetuneTransitionExample>;

    global_node_setting?: FunctionNode.GlobalNodeSetting;

    instruction?: FunctionNode.NodeInstructionPrompt | FunctionNode.NodeInstructionStaticText;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: FunctionNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * During voice calls, finish speaking before starting this function. If the caller
     * interrupts the speech, start the function when playback stops. Cannot be enabled
     * with speak_during_execution. Ignored for chat and pre/post-session tools.
     */
    speak_before_execution?: boolean;

    /**
     * Whether to speak during tool execution
     */
    speak_during_execution?: boolean;
  }

  export namespace FunctionNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface CodeNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * JavaScript code to execute in the sandbox.
     */
    code: string;

    /**
     * Type of the node
     */
    type: 'code';

    /**
     * Whether to wait for code execution result
     */
    wait_for_result: boolean;

    /**
     * Position for frontend display
     */
    display_position?: CodeNode.DisplayPosition;

    edges?: Array<CodeNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: CodeNode.ElseEdge;

    /**
     * If true, play a typing sound while code executes.
     */
    enable_typing_sound?: boolean;

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    finetune_transition_examples?: Array<CodeNode.FinetuneTransitionExample>;

    global_node_setting?: CodeNode.GlobalNodeSetting;

    instruction?: CodeNode.NodeInstructionPrompt | CodeNode.NodeInstructionStaticText;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: CodeNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * A mapping of variable names to JSON paths in the code execution result. These
     * mapped values will be extracted and added as dynamic variables.
     */
    response_variables?: { [key: string]: string };

    /**
     * Whether to speak during code execution
     */
    speak_during_execution?: boolean;

    /**
     * The maximum time in milliseconds the code can run before it's considered
     * timeout. Defaults to 30,000 ms (30 s).
     */
    timeout_ms?: number;
  }

  export namespace CodeNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface EscalateChatNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    destination: EscalateChatNode.Destination;

    edge: EscalateChatNode.Edge;

    /**
     * The last message the AI agent sends to the end user after a successful
     * escalation.
     */
    handoff_message: EscalateChatNode.NodeInstructionPrompt | EscalateChatNode.NodeInstructionStaticText;

    type: 'escalate_chat';

    /**
     * Position for frontend display
     */
    display_position?: EscalateChatNode.DisplayPosition;

    global_node_setting?: EscalateChatNode.GlobalNodeSetting;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: EscalateChatNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;
  }

  export namespace EscalateChatNode {
    export interface Destination {
      destination: Destination.Destination;

      type: 'webhook';
    }

    export namespace Destination {
      export interface Destination {
        method: 'POST' | 'PUT';

        /**
         * Customer webhook URL for transfer requests and forwarded SMS messages.
         */
        url: string;

        headers?: { [key: string]: string };

        max_retry?: number;

        /**
         * Customer-defined fields nested in args on chat_transfer_requested events, in the
         * same format as custom function parameters. A property with const is sent as that
         * fixed value, with dynamic variables such as {{customer_id}} resolved. Any other
         * property is inferred by the LLM from its description.
         */
        parameters?: Destination.Parameters;

        query_params?: { [key: string]: string };

        timeout_ms?: number;
      }

      export namespace Destination {
        /**
         * Customer-defined fields nested in args on chat_transfer_requested events, in the
         * same format as custom function parameters. A property with const is sent as that
         * fixed value, with dynamic variables such as {{customer_id}} resolved. Any other
         * property is inferred by the LLM from its description.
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
    }

    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition | Edge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        prompt?: 'Escalation failed';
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
        prompt: 'Escalation failed';

        type: 'prompt';
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface TransferCallNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Transition followed by a transfer_call or agent_swap node when the transfer
     * fails. Evaluated after the transfer attempt finishes.
     */
    edge: TransferCallNode.Edge;

    transfer_destination:
      | TransferCallNode.TransferDestinationPredefined
      | TransferCallNode.TransferDestinationInferred;

    transfer_option:
      | TransferCallNode.TransferOptionColdTransfer
      | TransferCallNode.TransferOptionWarmTransfer
      | TransferCallNode.TransferOptionAgenticWarmTransfer;

    /**
     * Type of the node
     */
    type: 'transfer_call';

    /**
     * Custom SIP headers for transfer calls
     */
    custom_sip_headers?: { [key: string]: string };

    /**
     * Position for frontend display
     */
    display_position?: TransferCallNode.DisplayPosition;

    global_node_setting?: TransferCallNode.GlobalNodeSetting;

    /**
     * If true, the e.164 validation will be ignored for the from_number. This can be
     * useful when you want to dial to internal pseudo numbers. This only applies when
     * you are using custom telephony and does not apply when you are using Retell
     * Telephony. If omitted, the default value is false.
     */
    ignore_e164_validation?: boolean;

    /**
     * What to say when transferring the call, only used when speak during execution
     */
    instruction?: TransferCallNode.NodeInstructionPrompt | TransferCallNode.NodeInstructionStaticText;

    /**
     * Overrides interruption sensitivity for this node's speech before the transfer
     * starts. Set to 0 to prevent speech interruptions. Omit or set to null to inherit
     * the agent setting. Does not change interruption or cancellation during transfer.
     * Not applied in Flex Mode.
     */
    interruption_sensitivity?: number | null;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: TransferCallNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;

    /**
     * Overrides voice speed for this node's speech and warm-transfer handoff messages.
     * Omit or set to null to inherit the agent setting. A configured transfer agent
     * keeps its own settings. Not applied in Flex Mode.
     */
    voice_speed?: number | null;
  }

  export namespace TransferCallNode {
    /**
     * Transition followed by a transfer_call or agent_swap node when the transfer
     * fails. Evaluated after the transfer attempt finishes.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition | Edge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Transfer failed" for transfer failed edge
         */
        prompt?: 'Transfer failed';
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
        /**
         * Must be "Transfer failed" for transfer failed edge
         */
        prompt: 'Transfer failed';

        type: 'prompt';
      }
    }

    export interface TransferDestinationPredefined {
      /**
       * The number to transfer to in E.164 format or a dynamic variable like
       * {{transfer_number}}.
       */
      number: string;

      /**
       * The type of transfer destination.
       */
      type: 'predefined';

      /**
       * Extension digits to dial after the main number connects. Sent via DTMF. Allow
       * digits, '\*', '#', or a dynamic variable like {{extension}}.
       */
      extension?: string;
    }

    export interface TransferDestinationInferred {
      /**
       * The prompt to be used to help infer the transfer destination. The model will
       * take the global prompt, the call transcript, and this prompt together to deduce
       * the right number to transfer to. Can contain dynamic variables.
       */
      prompt: string;

      /**
       * The type of transfer destination.
       */
      type: 'inferred';
    }

    export interface TransferOptionColdTransfer {
      /**
       * The type of the transfer.
       */
      type: 'cold_transfer';

      /**
       * The mode of the cold transfer. If set to `sip_refer`, will use SIP REFER to
       * transfer the call. If set to `sip_invite`, will use SIP INVITE to transfer the
       * call.
       */
      cold_transfer_mode?: 'sip_refer' | 'sip_invite';

      /**
       * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
       * `custom`. Must reference an audio asset owned by the organization (see
       * create-asset).
       */
      custom_on_hold_music_asset_id?: string;

      /**
       * The music to play while the caller is being transferred. If omitted, preserves
       * the existing transfer audio behavior. Use `custom` together with
       * `custom_on_hold_music_asset_id` to play an uploaded audio asset.
       */
      on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

      /**
       * If set to true, will show transferee (the user, not the AI agent) as caller when
       * transferring. Requires the telephony side to support caller id override. Retell
       * Twilio numbers support this option. This parameter takes effect only when
       * `cold_transfer_mode` is set to `sip_invite`. When using `sip_refer`, this option
       * is not available. Retell Twilio numbers always use user's number as the caller
       * id when using `sip refer` cold transfer mode.
       */
      show_transferee_as_caller?: boolean;

      /**
       * Override the ring duration for this specific transfer, in milliseconds. If not
       * set, falls back to the agent-level `ring_duration_ms`.
       */
      transfer_ring_duration_ms?: number;
    }

    export interface TransferOptionWarmTransfer {
      /**
       * The type of the transfer.
       */
      type: 'warm_transfer';

      /**
       * The time to wait before considering transfer fails.
       */
      agent_detection_timeout_ms?: number;

      /**
       * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
       * `custom`. Must reference an audio asset owned by the organization (see
       * create-asset).
       */
      custom_on_hold_music_asset_id?: string;

      /**
       * Whether to play an audio cue when bridging the call. Defaults to true.
       */
      enable_bridge_audio_cue?: boolean;

      /**
       * IVR navigation option to run when doing human detection. This prompt will guide
       * the AI on how to navigate the IVR system.
       */
      ivr_option?: TransferOptionWarmTransfer.IvrOption;

      /**
       * The music to play while the caller is being transferred. Use `custom` together
       * with `custom_on_hold_music_asset_id` to play an uploaded audio asset.
       */
      on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

      /**
       * If true, skips human detection during the transfer. Defaults to false.
       */
      opt_out_human_detection?: boolean;

      /**
       * If set, when transfer is connected, will say the handoff message only to the
       * agent receiving the transfer. Can leave either a static message or a dynamic one
       * based on prompt. Set to null to disable warm handoff.
       */
      private_handoff_option?:
        | TransferOptionWarmTransfer.WarmTransferPrompt
        | TransferOptionWarmTransfer.WarmTransferStaticMessage;

      /**
       * If set, when transfer is successful, will say the handoff message to both the
       * transferee and the agent receiving the transfer. Can leave either a static
       * message or a dynamic one based on prompt. Set to null to disable warm handoff.
       */
      public_handoff_option?:
        | TransferOptionWarmTransfer.WarmTransferPrompt
        | TransferOptionWarmTransfer.WarmTransferStaticMessage;

      /**
       * If set to true, will show transferee (the user, not the AI agent) as caller when
       * transferring, requires the telephony side to support caller id override. Retell
       * Twilio numbers support this option.
       */
      show_transferee_as_caller?: boolean;

      /**
       * Override the ring duration for this specific transfer, in milliseconds. If not
       * set, falls back to the agent-level `ring_duration_ms`.
       */
      transfer_ring_duration_ms?: number;
    }

    export namespace TransferOptionWarmTransfer {
      /**
       * IVR navigation option to run when doing human detection. This prompt will guide
       * the AI on how to navigate the IVR system.
       */
      export interface IvrOption {
        /**
         * The prompt to be used for warm handoff. Can contain dynamic variables.
         */
        prompt?: string;

        type?: 'prompt';
      }

      export interface WarmTransferPrompt {
        /**
         * The prompt to be used for warm handoff. Can contain dynamic variables.
         */
        prompt?: string;

        type?: 'prompt';
      }

      export interface WarmTransferStaticMessage {
        /**
         * The static message to be used for warm handoff. Can contain dynamic variables.
         */
        message?: string;

        type?: 'static_message';
      }

      export interface WarmTransferPrompt {
        /**
         * The prompt to be used for warm handoff. Can contain dynamic variables.
         */
        prompt?: string;

        type?: 'prompt';
      }

      export interface WarmTransferStaticMessage {
        /**
         * The static message to be used for warm handoff. Can contain dynamic variables.
         */
        message?: string;

        type?: 'static_message';
      }
    }

    export interface TransferOptionAgenticWarmTransfer {
      /**
       * Configuration for agentic warm transfer. Required for agentic warm transfer.
       */
      agentic_transfer_config: TransferOptionAgenticWarmTransfer.AgenticTransferConfig;

      /**
       * The type of the transfer.
       */
      type: 'agentic_warm_transfer';

      /**
       * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
       * `custom`. Must reference an audio asset owned by the organization (see
       * create-asset).
       */
      custom_on_hold_music_asset_id?: string;

      /**
       * Whether to play an audio cue when bridging the call. Defaults to true.
       */
      enable_bridge_audio_cue?: boolean;

      /**
       * The music to play while the caller is being transferred. Use `custom` together
       * with `custom_on_hold_music_asset_id` to play an uploaded audio asset.
       */
      on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

      /**
       * If set, when transfer is successful, will say the handoff message to both the
       * transferee and the agent receiving the transfer. Can leave either a static
       * message or a dynamic one based on prompt. Set to null to disable warm handoff.
       */
      public_handoff_option?:
        | TransferOptionAgenticWarmTransfer.WarmTransferPrompt
        | TransferOptionAgenticWarmTransfer.WarmTransferStaticMessage;

      /**
       * If set to true, will show transferee (the user, not the AI agent) as caller when
       * transferring, requires the telephony side to support caller id override. Retell
       * Twilio numbers support this option.
       */
      show_transferee_as_caller?: boolean;

      /**
       * Override the ring duration for this specific transfer, in milliseconds. If not
       * set, falls back to the agent-level `ring_duration_ms`.
       */
      transfer_ring_duration_ms?: number;
    }

    export namespace TransferOptionAgenticWarmTransfer {
      /**
       * Configuration for agentic warm transfer. Required for agentic warm transfer.
       */
      export interface AgenticTransferConfig {
        /**
         * The action to take when the transfer agent times out without making a decision.
         * Defaults to cancel_transfer.
         */
        action_on_timeout?: 'bridge_transfer' | 'cancel_transfer';

        /**
         * The agent that will mediate the transfer decision.
         */
        transfer_agent?: AgenticTransferConfig.TransferAgent;

        /**
         * The maximum time to wait for the transfer agent to make a decision, in
         * milliseconds. Defaults to 30000 (30 seconds).
         */
        transfer_timeout_ms?: number;
      }

      export namespace AgenticTransferConfig {
        /**
         * The agent that will mediate the transfer decision.
         */
        export interface TransferAgent {
          /**
           * The agent ID of the transfer agent. This agent must have isTransferAgent set to
           * true and should use bridge_transfer and cancel_transfer tools (for Retell LLM)
           * or BridgeTransferNode and CancelTransferNode (for Conversation Flow).
           */
          agent_id: string;

          /**
           * The version of the transfer agent to use.
           */
          agent_version: string | number;
        }
      }

      export interface WarmTransferPrompt {
        /**
         * The prompt to be used for warm handoff. Can contain dynamic variables.
         */
        prompt?: string;

        type?: 'prompt';
      }

      export interface WarmTransferStaticMessage {
        /**
         * The static message to be used for warm handoff. Can contain dynamic variables.
         */
        message?: string;

        type?: 'static_message';
      }
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface PressDigitNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    instruction: PressDigitNode.Instruction;

    /**
     * Type of the node
     */
    type: 'press_digit';

    /**
     * Delay in milliseconds before pressing the digit
     */
    delay_ms?: number;

    /**
     * Position for frontend display
     */
    display_position?: PressDigitNode.DisplayPosition;

    edges?: Array<PressDigitNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: PressDigitNode.ElseEdge;

    finetune_transition_examples?: Array<PressDigitNode.FinetuneTransitionExample>;

    global_node_setting?: PressDigitNode.GlobalNodeSetting;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: PressDigitNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;
  }

  export namespace PressDigitNode {
    export interface Instruction {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface BranchNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge: BranchNode.ElseEdge;

    /**
     * Type of the node
     */
    type: 'branch';

    /**
     * Position for frontend display
     */
    display_position?: BranchNode.DisplayPosition;

    edges?: Array<BranchNode.Edge>;

    finetune_transition_examples?: Array<BranchNode.FinetuneTransitionExample>;

    global_node_setting?: BranchNode.GlobalNodeSetting;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: BranchNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;
  }

  export namespace BranchNode {
    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface SMSNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Transition followed by an SMS node when generating the message content or
     * sending the message fails.
     */
    failed_edge: SMSNode.FailedEdge;

    instruction:
      | SMSNode.NodeInstructionPrompt
      | SMSNode.NodeInstructionStaticText
      | SMSNode.SMSInstructionTemplate;

    /**
     * Transition followed by an SMS node after the send operation reports success.
     */
    success_edge: SMSNode.SuccessEdge;

    /**
     * Type of the node
     */
    type: 'sms';

    /**
     * Position for frontend display
     */
    display_position?: SMSNode.DisplayPosition;

    global_node_setting?: SMSNode.GlobalNodeSetting;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: SMSNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * SMS destination number configuration. If omitted, the message is sent to the
     * customer number on the call.
     */
    sms_destination?: SMSNode.DestinationCustomerNumber | SMSNode.DestinationPhoneNumber | unknown;

    /**
     * SMS sender number configuration. If omitted, the message is sent from the
     * agent's phone number.
     */
    sms_sender?: SMSNode.SenderCurrentNumber | SMSNode.SenderRetellLongCode | unknown;
  }

  export namespace SMSNode {
    /**
     * Transition followed by an SMS node when generating the message content or
     * sending the message fails.
     */
    export interface FailedEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | FailedEdge.PromptCondition
        | FailedEdge.EquationCondition
        | FailedEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace FailedEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Failed to send" for SMS failed edge
         */
        prompt?: 'Failed to send';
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
        /**
         * Must be "Failed to send" for SMS failed edge
         */
        prompt: 'Failed to send';

        type: 'prompt';
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    export interface SMSInstructionTemplate {
      /**
       * The template to use for the instruction. "info_collection" sends a predefined
       * message requesting information from the user.
       */
      template: 'info_collection';

      /**
       * Type of instruction
       */
      type: 'template';
    }

    /**
     * Transition followed by an SMS node after the send operation reports success.
     */
    export interface SuccessEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | SuccessEdge.PromptCondition
        | SuccessEdge.EquationCondition
        | SuccessEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace SuccessEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Sent successfully" for SMS success edge
         */
        prompt?: 'Sent successfully';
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
        /**
         * Must be "Sent successfully" for SMS success edge
         */
        prompt: 'Sent successfully';

        type: 'prompt';
      }
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface ExtractDynamicVariablesNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Type of the node
     */
    type: 'extract_dynamic_variables';

    variables: Array<
      | ExtractDynamicVariablesNode.StringAnalysisData
      | ExtractDynamicVariablesNode.EnumAnalysisData
      | ExtractDynamicVariablesNode.BooleanAnalysisData
      | ExtractDynamicVariablesNode.NumberAnalysisData
    >;

    /**
     * Position for frontend display
     */
    display_position?: ExtractDynamicVariablesNode.DisplayPosition;

    edges?: Array<ExtractDynamicVariablesNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: ExtractDynamicVariablesNode.ElseEdge;

    /**
     * If true, play a typing sound while this extract step executes.
     */
    enable_typing_sound?: boolean;

    finetune_transition_examples?: Array<ExtractDynamicVariablesNode.FinetuneTransitionExample>;

    global_node_setting?: ExtractDynamicVariablesNode.GlobalNodeSetting;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: ExtractDynamicVariablesNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;
  }

  export namespace ExtractDynamicVariablesNode {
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
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface AgentSwapNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * The ID of the agent to swap to, or a dynamic variable like {{target_agent_id}}.
     */
    agent_id: string;

    /**
     * Edge to transition to if agent swap fails
     */
    edge: AgentSwapNode.Edge;

    /**
     * Post call analysis setting for the agent swap
     */
    post_call_analysis_setting: 'both_agents' | 'only_destination_agent';

    /**
     * Type of the node
     */
    type: 'agent_swap';

    /**
     * The version of the agent to swap to. If not specified, will use the latest
     * version
     */
    agent_version?: string | number;

    /**
     * Position for frontend display
     */
    display_position?: AgentSwapNode.DisplayPosition;

    global_node_setting?: AgentSwapNode.GlobalNodeSetting;

    /**
     * What to say when swapping agents, only used when speak during execution
     */
    instruction?: AgentSwapNode.NodeInstructionPrompt | AgentSwapNode.NodeInstructionStaticText;

    /**
     * If true, keep the current language when swapping agents. Defaults to false.
     */
    keep_current_language?: boolean;

    /**
     * If true, keep the current voice and ambient sound settings when swapping agents.
     * Otherwise, use the destination agent's voice and ambient sound settings.
     * Defaults to false.
     */
    keep_current_voice?: boolean;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: AgentSwapNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;

    /**
     * If true, restart the max call duration timer at the swap using the destination
     * agent's max_call_duration_ms, capped so the whole call never exceeds 2 hours.
     * Otherwise, the timer already running is left unchanged. Voice calls only.
     * Defaults to false.
     */
    use_swap_agent_max_duration?: boolean;

    /**
     * Webhook setting for the agent swap, defaults to only source.
     */
    webhook_setting?: 'both_agents' | 'only_destination_agent' | 'only_source_agent';
  }

  export namespace AgentSwapNode {
    /**
     * Edge to transition to if agent swap fails
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition | Edge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Transfer failed" for transfer failed edge
         */
        prompt?: 'Transfer failed';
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
        /**
         * Must be "Transfer failed" for transfer failed edge
         */
        prompt: 'Transfer failed';

        type: 'prompt';
      }
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface McpNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Unique ID of the MCP server
     */
    mcp_id: string;

    /**
     * Name of the MCP tool to call
     */
    mcp_tool_name: string;

    /**
     * Type of the node
     */
    type: 'mcp';

    /**
     * If true, will wait for result before transitioning to next node
     */
    wait_for_result: boolean;

    /**
     * Position for frontend display
     */
    display_position?: McpNode.DisplayPosition;

    edges?: Array<McpNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: McpNode.ElseEdge;

    /**
     * If true, play a typing sound while MCP tool executes.
     */
    enable_typing_sound?: boolean;

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    finetune_transition_examples?: Array<McpNode.FinetuneTransitionExample>;

    global_node_setting?: McpNode.GlobalNodeSetting;

    /**
     * What to say when calling the function, only used when speak during execution
     */
    instruction?: McpNode.NodeInstructionPrompt | McpNode.NodeInstructionStaticText;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: McpNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * Response variables to add to dynamic variables, key is the variable name, value
     * is the path to the variable in the response
     */
    response_variables?: { [key: string]: string };

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;
  }

  export namespace McpNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface ComponentNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * The reference ID of the component
     */
    component_id: string;

    /**
     * Type of component:
     *
     * - local: stored in conversation flow's components array
     * - shared: stored in stand-alone conversation-flow-component table
     */
    component_type: 'local' | 'shared';

    /**
     * Default edge when no other conditions are met
     */
    else_edge: ComponentNode.ElseEdge;

    /**
     * Type of the node
     */
    type: 'component';

    /**
     * Position for frontend display
     */
    display_position?: ComponentNode.DisplayPosition;

    /**
     * Array of edges for conditional transitions
     */
    edges?: Array<ComponentNode.Edge>;

    finetune_transition_examples?: Array<ComponentNode.FinetuneTransitionExample>;

    global_node_setting?: ComponentNode.GlobalNodeSetting;

    /**
     * Optional name for display purposes
     */
    name?: string;
  }

  export namespace ComponentNode {
    /**
     * Default edge when no other conditions are met
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }
  }

  export interface BridgeTransferNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Type of the node - initiates a warm transfer by bridging the call
     */
    type: 'bridge_transfer';

    /**
     * Position for frontend display
     */
    display_position?: BridgeTransferNode.DisplayPosition;

    global_node_setting?: BridgeTransferNode.GlobalNodeSetting;

    /**
     * Describes what to say to user when bridging the transfer. Only applicable when
     * speak_during_execution is true.
     */
    instruction?: BridgeTransferNode.NodeInstructionPrompt | BridgeTransferNode.NodeInstructionStaticText;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: BridgeTransferNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;
  }

  export namespace BridgeTransferNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface CancelTransferNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Type of the node - cancels the warm transfer and ends the transfer agent call
     */
    type: 'cancel_transfer';

    /**
     * Position for frontend display
     */
    display_position?: CancelTransferNode.DisplayPosition;

    global_node_setting?: CancelTransferNode.GlobalNodeSetting;

    /**
     * Describes what to say to user when cancelling the transfer. Only applicable when
     * speak_during_execution is true.
     */
    instruction?: CancelTransferNode.NodeInstructionPrompt | CancelTransferNode.NodeInstructionStaticText;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: CancelTransferNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;
  }

  export namespace CancelTransferNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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
   * Display position for the begin tag in the frontend
   */
  export interface BeginTagDisplayPosition {
    x?: number;

    y?: number;
  }

  export interface Mcp {
    name: string;

    /**
     * The URL of the MCP server.
     */
    url: string;

    /**
     * Headers to add to the MCP connection request.
     */
    headers?: { [key: string]: string };

    /**
     * Query parameters to append to the MCP connection request URL.
     */
    query_params?: { [key: string]: string };

    /**
     * Maximum time to wait for an MCP tool call to return (in milliseconds). Values
     * below 60,000 are treated as 60,000, and values above 600,000 are treated as
     * 600,000. Default to 60,000 ms (1 minute).
     */
    timeout_ms?: number;
  }

  export interface Note {
    /**
     * Unique identifier for the note.
     */
    id: string;

    /**
     * Text content of the note, can contain refs to images in the format
     * "<image:asset_id>"
     */
    content: string;

    /**
     * Position of the note on the canvas.
     */
    display_position: Note.DisplayPosition;

    /**
     * Dimensions of the note on the canvas.
     */
    size: Note.Size;
  }

  export namespace Note {
    /**
     * Position of the note on the canvas.
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * Dimensions of the note on the canvas.
     */
    export interface Size {
      height?: number;

      width?: number;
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

    /**
     * Unique identifier for the tool
     */
    tool_id?: string;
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

    /**
     * Unique identifier for the tool
     */
    tool_id?: string;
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
}

export interface ConversationFlowComponentListResponse {
  /**
   * Whether more results are available.
   */
  has_more: boolean;

  items: Array<ConversationFlowComponentResponse>;

  /**
   * Pagination key for the next page.
   */
  pagination_key?: string;
}

export interface ConversationFlowComponentCreateParams {
  /**
   * Name of the component
   */
  name: string;

  /**
   * Nodes that make up the component
   */
  nodes: Array<
    | ConversationFlowComponentCreateParams.ConversationNode
    | ConversationFlowComponentCreateParams.SubagentNode
    | ConversationFlowComponentCreateParams.EndNode
    | ConversationFlowComponentCreateParams.FunctionNode
    | ConversationFlowComponentCreateParams.CodeNode
    | ConversationFlowComponentCreateParams.EscalateChatNode
    | ConversationFlowComponentCreateParams.TransferCallNode
    | ConversationFlowComponentCreateParams.PressDigitNode
    | ConversationFlowComponentCreateParams.BranchNode
    | ConversationFlowComponentCreateParams.SMSNode
    | ConversationFlowComponentCreateParams.ExtractDynamicVariablesNode
    | ConversationFlowComponentCreateParams.AgentSwapNode
    | ConversationFlowComponentCreateParams.McpNode
    | ConversationFlowComponentCreateParams.ComponentNode
    | ConversationFlowComponentCreateParams.BridgeTransferNode
    | ConversationFlowComponentCreateParams.CancelTransferNode
  >;

  /**
   * Display position for the begin tag in the frontend
   */
  begin_tag_display_position?: ConversationFlowComponentCreateParams.BeginTagDisplayPosition | null;

  /**
   * If enabled, the whole component will be converted as a Single Prompt agent.
   */
  flex_mode?: boolean | null;

  /**
   * A list of MCP server configurations to use for this component
   */
  mcps?: Array<ConversationFlowComponentCreateParams.Mcp> | null;

  /**
   * Visual annotations displayed on the flow canvas.
   */
  notes?: Array<ConversationFlowComponentCreateParams.Note> | null;

  /**
   * ID of the starting node
   */
  start_node_id?: string | null;

  /**
   * Tools available within the component
   */
  tools?: Array<
    ConversationFlowComponentCreateParams.CustomTool | ConversationFlowComponentCreateParams.AppTool
  > | null;
}

export namespace ConversationFlowComponentCreateParams {
  export interface ConversationNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    instruction: ConversationNode.NodeInstructionPrompt | ConversationNode.NodeInstructionStaticText;

    /**
     * Type of the node
     */
    type: 'conversation';

    /**
     * If set, overrides the agent-level allow_dtmf_interruption for this node only.
     */
    allow_dtmf_interruption?: boolean | null;

    /**
     * For conversation and subagent nodes, transitions unconditionally after the user
     * responds. Use as the node's only outgoing edge.
     */
    always_edge?: ConversationNode.AlwaysEdge;

    /**
     * If set, replaces the agent-level boosted_keywords while this node is active. Set
     * to an empty list to disable boosted keywords for this node. Entries may
     * reference dynamic variables with `{{variable}}` syntax, resolved when the node
     * is entered.
     */
    boosted_keywords?: Array<string> | null;

    /**
     * Custom transcription settings. Required when stt_mode is custom.
     */
    custom_stt_config?: ConversationNode.CustomSttConfig | null;

    /**
     * Position for frontend display
     */
    display_position?: ConversationNode.DisplayPosition;

    edges?: Array<ConversationNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: ConversationNode.ElseEdge;

    finetune_conversation_examples?: Array<ConversationNode.FinetuneConversationExample>;

    finetune_transition_examples?: Array<ConversationNode.FinetuneTransitionExample>;

    global_node_setting?: ConversationNode.GlobalNodeSetting;

    interruption_sensitivity?: number | null;

    /**
     * Knowledge base configuration for RAG retrieval at the node level. If
     * kb_instruction is set here, it overrides the flow-level kb_instruction.
     */
    kb_config?: ConversationNode.KBConfig;

    /**
     * Knowledge base IDs for RAG (Retrieval-Augmented Generation).
     */
    knowledge_base_ids?: Array<string> | null;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: ConversationNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If set, overrides the agent-level reminder_max_count for this node only. Set to
     * 0 to disable reminders for this node.
     */
    reminder_max_count?: number | null;

    /**
     * If set (in milliseconds), overrides the agent-level reminder_trigger_ms for this
     * node only.
     */
    reminder_trigger_ms?: number | null;

    responsiveness?: number | null;

    /**
     * For conversation and subagent nodes, transitions after the agent finishes
     * speaking, without waiting for a user response. Use as the node's only outgoing
     * edge.
     */
    skip_response_edge?: ConversationNode.SkipResponseEdge;

    /**
     * Allow skipping this node when its questions are already answered in the current
     * conversation or in saved contact memory when memory reading is enabled.
     */
    skippable?: boolean;

    /**
     * Balance between speed and accuracy. Fast optimizes for speed using the provider
     * configuration, accurate optimizes for accuracy using the provider configuration,
     * and custom uses custom_stt_config.
     */
    stt_mode?: 'fast' | 'accurate' | 'custom' | null;

    voice_speed?: number | null;
  }

  export namespace ConversationNode {
    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * For conversation and subagent nodes, transitions unconditionally after the user
     * responds. Use as the node's only outgoing edge.
     */
    export interface AlwaysEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | AlwaysEdge.PromptCondition
        | AlwaysEdge.EquationCondition
        | AlwaysEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace AlwaysEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Always" for always edge
         */
        prompt?: 'Always';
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
        /**
         * Must be "Always" for always edge
         */
        prompt: 'Always';

        type: 'prompt';
      }
    }

    /**
     * Custom transcription settings. Required when stt_mode is custom.
     */
    export interface CustomSttConfig {
      /**
       * Endpointing timeout in milliseconds. Minimum is 100 for Azure, 10 for Deepgram,
       * 500 for Soniox, 100 for AssemblyAI, and 100 for Muse. Muse detects turn ends
       * itself and ignores this value.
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
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneConversationExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the conversation should be.
       */
      transcript: Array<
        | FinetuneConversationExample.UnionMember0
        | FinetuneConversationExample.UnionMember1
        | FinetuneConversationExample.UnionMember2
      >;
    }

    export namespace FinetuneConversationExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Knowledge base configuration for RAG retrieval at the node level. If
     * kb_instruction is set here, it overrides the flow-level kb_instruction.
     */
    export interface KBConfig {
      /**
       * Similarity threshold for filtering search results
       */
      filter_score?: number;

      /**
       * Max number of knowledge base chunks to retrieve
       */
      top_k?: number;
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

    /**
     * For conversation and subagent nodes, transitions after the agent finishes
     * speaking, without waiting for a user response. Use as the node's only outgoing
     * edge.
     */
    export interface SkipResponseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | SkipResponseEdge.PromptCondition
        | SkipResponseEdge.EquationCondition
        | SkipResponseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace SkipResponseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Skip response" for skip response edge
         */
        prompt?: 'Skip response';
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
        /**
         * Must be "Skip response" for skip response edge
         */
        prompt: 'Skip response';

        type: 'prompt';
      }
    }
  }

  export interface SubagentNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    instruction: SubagentNode.Instruction;

    /**
     * Type of the node
     */
    type: 'subagent';

    /**
     * If set, overrides the agent-level allow_dtmf_interruption for this node only.
     */
    allow_dtmf_interruption?: boolean | null;

    /**
     * For conversation and subagent nodes, transitions unconditionally after the user
     * responds. Use as the node's only outgoing edge.
     */
    always_edge?: SubagentNode.AlwaysEdge;

    /**
     * If set, replaces the agent-level boosted_keywords while this node is active. Set
     * to an empty list to disable boosted keywords for this node. Entries may
     * reference dynamic variables with `{{variable}}` syntax, resolved when the node
     * is entered.
     */
    boosted_keywords?: Array<string> | null;

    /**
     * Custom transcription settings. Required when stt_mode is custom.
     */
    custom_stt_config?: SubagentNode.CustomSttConfig | null;

    /**
     * Position for frontend display
     */
    display_position?: SubagentNode.DisplayPosition;

    edges?: Array<SubagentNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: SubagentNode.ElseEdge;

    finetune_conversation_examples?: Array<SubagentNode.FinetuneConversationExample>;

    finetune_transition_examples?: Array<SubagentNode.FinetuneTransitionExample>;

    global_node_setting?: SubagentNode.GlobalNodeSetting;

    interruption_sensitivity?: number | null;

    /**
     * Knowledge base configuration for RAG retrieval at the node level. If
     * kb_instruction is set here, it overrides the flow-level kb_instruction.
     */
    kb_config?: SubagentNode.KBConfig;

    /**
     * Knowledge base IDs for RAG (Retrieval-Augmented Generation).
     */
    knowledge_base_ids?: Array<string> | null;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: SubagentNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If set, overrides the agent-level reminder_max_count for this node only. Set to
     * 0 to disable reminders for this node.
     */
    reminder_max_count?: number | null;

    /**
     * If set (in milliseconds), overrides the agent-level reminder_trigger_ms for this
     * node only.
     */
    reminder_trigger_ms?: number | null;

    responsiveness?: number | null;

    /**
     * For conversation and subagent nodes, transitions after the agent finishes
     * speaking, without waiting for a user response. Use as the node's only outgoing
     * edge.
     */
    skip_response_edge?: SubagentNode.SkipResponseEdge;

    /**
     * Allow skipping this node when its questions are already answered in the current
     * conversation or in saved contact memory when memory reading is enabled.
     */
    skippable?: boolean;

    /**
     * Balance between speed and accuracy. Fast optimizes for speed using the provider
     * configuration, accurate optimizes for accuracy using the provider configuration,
     * and custom uses custom_stt_config.
     */
    stt_mode?: 'fast' | 'accurate' | 'custom' | null;

    /**
     * The tool ids of the tools defined in main conversation flow or component that
     * can be used in this subagent node.
     */
    tool_ids?: Array<string> | null;

    /**
     * The tools owned by this subagent node. This includes other tool types like
     * transfer_call, agent_swap, etc.
     */
    tools?: Array<
      | SubagentNode.EscalateChatTool
      | SubagentNode.EndCallTool
      | SubagentNode.TransferCallTool
      | SubagentNode.AgentSwapTool
      | SubagentNode.PressDigitTool
      | SubagentNode.SendSMSTool
      | SubagentNode.CustomTool
      | SubagentNode.CodeTool
      | SubagentNode.ExtractDynamicVariableTool
      | SubagentNode.BridgeTransferTool
      | SubagentNode.CancelTransferTool
      | SubagentNode.McpTool
      | SubagentNode.AppTool
    > | null;

    voice_speed?: number | null;
  }

  export namespace SubagentNode {
    export interface Instruction {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    /**
     * For conversation and subagent nodes, transitions unconditionally after the user
     * responds. Use as the node's only outgoing edge.
     */
    export interface AlwaysEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | AlwaysEdge.PromptCondition
        | AlwaysEdge.EquationCondition
        | AlwaysEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace AlwaysEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Always" for always edge
         */
        prompt?: 'Always';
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
        /**
         * Must be "Always" for always edge
         */
        prompt: 'Always';

        type: 'prompt';
      }
    }

    /**
     * Custom transcription settings. Required when stt_mode is custom.
     */
    export interface CustomSttConfig {
      /**
       * Endpointing timeout in milliseconds. Minimum is 100 for Azure, 10 for Deepgram,
       * 500 for Soniox, 100 for AssemblyAI, and 100 for Muse. Muse detects turn ends
       * itself and ignores this value.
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
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneConversationExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the conversation should be.
       */
      transcript: Array<
        | FinetuneConversationExample.UnionMember0
        | FinetuneConversationExample.UnionMember1
        | FinetuneConversationExample.UnionMember2
      >;
    }

    export namespace FinetuneConversationExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Knowledge base configuration for RAG retrieval at the node level. If
     * kb_instruction is set here, it overrides the flow-level kb_instruction.
     */
    export interface KBConfig {
      /**
       * Similarity threshold for filtering search results
       */
      filter_score?: number;

      /**
       * Max number of knowledge base chunks to retrieve
       */
      top_k?: number;
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

    /**
     * For conversation and subagent nodes, transitions after the agent finishes
     * speaking, without waiting for a user response. Use as the node's only outgoing
     * edge.
     */
    export interface SkipResponseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | SkipResponseEdge.PromptCondition
        | SkipResponseEdge.EquationCondition
        | SkipResponseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace SkipResponseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Skip response" for skip response edge
         */
        prompt?: 'Skip response';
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
        /**
         * Must be "Skip response" for skip response edge
         */
        prompt: 'Skip response';

        type: 'prompt';
      }
    }

    export interface EscalateChatTool {
      destination: EscalateChatTool.Destination;

      /**
       * What the agent says once the destination webhook returns a 2xx response, right
       * before the human takes over.
       */
      handoff_message: EscalateChatTool.NodeInstructionPrompt | EscalateChatTool.NodeInstructionStaticText;

      name: string;

      type: 'escalate_chat';

      description?: string;
    }

    export namespace EscalateChatTool {
      export interface Destination {
        destination: Destination.Destination;

        type: 'webhook';
      }

      export namespace Destination {
        export interface Destination {
          method: 'POST' | 'PUT';

          /**
           * Customer webhook URL for transfer requests and forwarded SMS messages.
           */
          url: string;

          headers?: { [key: string]: string };

          max_retry?: number;

          /**
           * Customer-defined fields nested in args on chat_transfer_requested events, in the
           * same format as custom function parameters. A property with const is sent as that
           * fixed value, with dynamic variables such as {{customer_id}} resolved. Any other
           * property is inferred by the LLM from its description.
           */
          parameters?: Destination.Parameters;

          query_params?: { [key: string]: string };

          timeout_ms?: number;
        }

        export namespace Destination {
          /**
           * Customer-defined fields nested in args on chat_transfer_requested events, in the
           * same format as custom function parameters. A property with const is sent as that
           * fixed value, with dynamic variables such as {{customer_id}} resolved. Any other
           * property is inferred by the LLM from its description.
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
      }

      export interface NodeInstructionPrompt {
        /**
         * The prompt text for the instruction
         */
        text: string;

        /**
         * Type of instruction
         */
        type: 'prompt';
      }

      export interface NodeInstructionStaticText {
        /**
         * The static text for the instruction
         */
        text: string;

        /**
         * Type of instruction
         */
        type: 'static_text';
      }
    }

    export interface EndCallTool {
      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state transitions). Must be consisted of
       * a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64
       * (no space allowed).
       */
      name: string;

      type: 'end_call';

      /**
       * Custom SIP headers sent on the outgoing BYE when ending the call. Header names
       * must start with X- or x-. Supports dynamic variables.
       */
      custom_sip_headers?: { [key: string]: string };

      /**
       * Describes what the tool does, sometimes can also include information about when
       * to call the tool.
       */
      description?: string;

      /**
       * Describes what to say to user when ending the call. Only applicable when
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
       * If true, will speak during execution.
       */
      speak_during_execution?: boolean;
    }

    export interface TransferCallTool {
      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state edges).
       */
      name: string;

      transfer_destination:
        | TransferCallTool.TransferDestinationPredefined
        | TransferCallTool.TransferDestinationInferred;

      transfer_option:
        | TransferCallTool.TransferOptionColdTransfer
        | TransferCallTool.TransferOptionWarmTransfer
        | TransferCallTool.TransferOptionAgenticWarmTransfer;

      type: 'transfer_call';

      /**
       * Custom SIP headers to be added to the call.
       */
      custom_sip_headers?: { [key: string]: string };

      /**
       * Describes what the tool does, sometimes can also include information about when
       * to call the tool.
       */
      description?: string;

      /**
       * Describes what to say to user when transferring the call. Only applicable when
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
       * If true, the e.164 validation will be ignored for the from_number. This can be
       * useful when you want to dial to internal pseudo numbers. This only applies when
       * you are using custom telephony and does not apply when you are using Retell
       * Telephony. If omitted, the default value is false.
       */
      ignore_e164_validation?: boolean;

      /**
       * If true, will speak during execution.
       */
      speak_during_execution?: boolean;
    }

    export namespace TransferCallTool {
      export interface TransferDestinationPredefined {
        /**
         * The number to transfer to in E.164 format or a dynamic variable like
         * {{transfer_number}}.
         */
        number: string;

        /**
         * The type of transfer destination.
         */
        type: 'predefined';

        /**
         * Extension digits to dial after the main number connects. Sent via DTMF. Allow
         * digits, '\*', '#', or a dynamic variable like {{extension}}.
         */
        extension?: string;
      }

      export interface TransferDestinationInferred {
        /**
         * The prompt to be used to help infer the transfer destination. The model will
         * take the global prompt, the call transcript, and this prompt together to deduce
         * the right number to transfer to. Can contain dynamic variables.
         */
        prompt: string;

        /**
         * The type of transfer destination.
         */
        type: 'inferred';
      }

      export interface TransferOptionColdTransfer {
        /**
         * The type of the transfer.
         */
        type: 'cold_transfer';

        /**
         * The mode of the cold transfer. If set to `sip_refer`, will use SIP REFER to
         * transfer the call. If set to `sip_invite`, will use SIP INVITE to transfer the
         * call.
         */
        cold_transfer_mode?: 'sip_refer' | 'sip_invite';

        /**
         * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
         * `custom`. Must reference an audio asset owned by the organization (see
         * create-asset).
         */
        custom_on_hold_music_asset_id?: string;

        /**
         * The music to play while the caller is being transferred. If omitted, preserves
         * the existing transfer audio behavior. Use `custom` together with
         * `custom_on_hold_music_asset_id` to play an uploaded audio asset.
         */
        on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

        /**
         * If set to true, will show transferee (the user, not the AI agent) as caller when
         * transferring. Requires the telephony side to support caller id override. Retell
         * Twilio numbers support this option. This parameter takes effect only when
         * `cold_transfer_mode` is set to `sip_invite`. When using `sip_refer`, this option
         * is not available. Retell Twilio numbers always use user's number as the caller
         * id when using `sip refer` cold transfer mode.
         */
        show_transferee_as_caller?: boolean;

        /**
         * Override the ring duration for this specific transfer, in milliseconds. If not
         * set, falls back to the agent-level `ring_duration_ms`.
         */
        transfer_ring_duration_ms?: number;
      }

      export interface TransferOptionWarmTransfer {
        /**
         * The type of the transfer.
         */
        type: 'warm_transfer';

        /**
         * The time to wait before considering transfer fails.
         */
        agent_detection_timeout_ms?: number;

        /**
         * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
         * `custom`. Must reference an audio asset owned by the organization (see
         * create-asset).
         */
        custom_on_hold_music_asset_id?: string;

        /**
         * Whether to play an audio cue when bridging the call. Defaults to true.
         */
        enable_bridge_audio_cue?: boolean;

        /**
         * IVR navigation option to run when doing human detection. This prompt will guide
         * the AI on how to navigate the IVR system.
         */
        ivr_option?: TransferOptionWarmTransfer.IvrOption;

        /**
         * The music to play while the caller is being transferred. Use `custom` together
         * with `custom_on_hold_music_asset_id` to play an uploaded audio asset.
         */
        on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

        /**
         * If true, skips human detection during the transfer. Defaults to false.
         */
        opt_out_human_detection?: boolean;

        /**
         * If set, when transfer is connected, will say the handoff message only to the
         * agent receiving the transfer. Can leave either a static message or a dynamic one
         * based on prompt. Set to null to disable warm handoff.
         */
        private_handoff_option?:
          | TransferOptionWarmTransfer.WarmTransferPrompt
          | TransferOptionWarmTransfer.WarmTransferStaticMessage;

        /**
         * If set, when transfer is successful, will say the handoff message to both the
         * transferee and the agent receiving the transfer. Can leave either a static
         * message or a dynamic one based on prompt. Set to null to disable warm handoff.
         */
        public_handoff_option?:
          | TransferOptionWarmTransfer.WarmTransferPrompt
          | TransferOptionWarmTransfer.WarmTransferStaticMessage;

        /**
         * If set to true, will show transferee (the user, not the AI agent) as caller when
         * transferring, requires the telephony side to support caller id override. Retell
         * Twilio numbers support this option.
         */
        show_transferee_as_caller?: boolean;

        /**
         * Override the ring duration for this specific transfer, in milliseconds. If not
         * set, falls back to the agent-level `ring_duration_ms`.
         */
        transfer_ring_duration_ms?: number;
      }

      export namespace TransferOptionWarmTransfer {
        /**
         * IVR navigation option to run when doing human detection. This prompt will guide
         * the AI on how to navigate the IVR system.
         */
        export interface IvrOption {
          /**
           * The prompt to be used for warm handoff. Can contain dynamic variables.
           */
          prompt?: string;

          type?: 'prompt';
        }

        export interface WarmTransferPrompt {
          /**
           * The prompt to be used for warm handoff. Can contain dynamic variables.
           */
          prompt?: string;

          type?: 'prompt';
        }

        export interface WarmTransferStaticMessage {
          /**
           * The static message to be used for warm handoff. Can contain dynamic variables.
           */
          message?: string;

          type?: 'static_message';
        }

        export interface WarmTransferPrompt {
          /**
           * The prompt to be used for warm handoff. Can contain dynamic variables.
           */
          prompt?: string;

          type?: 'prompt';
        }

        export interface WarmTransferStaticMessage {
          /**
           * The static message to be used for warm handoff. Can contain dynamic variables.
           */
          message?: string;

          type?: 'static_message';
        }
      }

      export interface TransferOptionAgenticWarmTransfer {
        /**
         * Configuration for agentic warm transfer. Required for agentic warm transfer.
         */
        agentic_transfer_config: TransferOptionAgenticWarmTransfer.AgenticTransferConfig;

        /**
         * The type of the transfer.
         */
        type: 'agentic_warm_transfer';

        /**
         * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
         * `custom`. Must reference an audio asset owned by the organization (see
         * create-asset).
         */
        custom_on_hold_music_asset_id?: string;

        /**
         * Whether to play an audio cue when bridging the call. Defaults to true.
         */
        enable_bridge_audio_cue?: boolean;

        /**
         * The music to play while the caller is being transferred. Use `custom` together
         * with `custom_on_hold_music_asset_id` to play an uploaded audio asset.
         */
        on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

        /**
         * If set, when transfer is successful, will say the handoff message to both the
         * transferee and the agent receiving the transfer. Can leave either a static
         * message or a dynamic one based on prompt. Set to null to disable warm handoff.
         */
        public_handoff_option?:
          | TransferOptionAgenticWarmTransfer.WarmTransferPrompt
          | TransferOptionAgenticWarmTransfer.WarmTransferStaticMessage;

        /**
         * If set to true, will show transferee (the user, not the AI agent) as caller when
         * transferring, requires the telephony side to support caller id override. Retell
         * Twilio numbers support this option.
         */
        show_transferee_as_caller?: boolean;

        /**
         * Override the ring duration for this specific transfer, in milliseconds. If not
         * set, falls back to the agent-level `ring_duration_ms`.
         */
        transfer_ring_duration_ms?: number;
      }

      export namespace TransferOptionAgenticWarmTransfer {
        /**
         * Configuration for agentic warm transfer. Required for agentic warm transfer.
         */
        export interface AgenticTransferConfig {
          /**
           * The action to take when the transfer agent times out without making a decision.
           * Defaults to cancel_transfer.
           */
          action_on_timeout?: 'bridge_transfer' | 'cancel_transfer';

          /**
           * The agent that will mediate the transfer decision.
           */
          transfer_agent?: AgenticTransferConfig.TransferAgent;

          /**
           * The maximum time to wait for the transfer agent to make a decision, in
           * milliseconds. Defaults to 30000 (30 seconds).
           */
          transfer_timeout_ms?: number;
        }

        export namespace AgenticTransferConfig {
          /**
           * The agent that will mediate the transfer decision.
           */
          export interface TransferAgent {
            /**
             * The agent ID of the transfer agent. This agent must have isTransferAgent set to
             * true and should use bridge_transfer and cancel_transfer tools (for Retell LLM)
             * or BridgeTransferNode and CancelTransferNode (for Conversation Flow).
             */
            agent_id: string;

            /**
             * The version of the transfer agent to use.
             */
            agent_version: string | number;
          }
        }

        export interface WarmTransferPrompt {
          /**
           * The prompt to be used for warm handoff. Can contain dynamic variables.
           */
          prompt?: string;

          type?: 'prompt';
        }

        export interface WarmTransferStaticMessage {
          /**
           * The static message to be used for warm handoff. Can contain dynamic variables.
           */
          message?: string;

          type?: 'static_message';
        }
      }
    }

    export interface AgentSwapTool {
      /**
       * The id of the agent to swap to, or a dynamic variable like {{target_agent_id}}.
       */
      agent_id: string;

      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state edges).
       */
      name: string;

      /**
       * Post call analysis setting for the agent swap.
       */
      post_call_analysis_setting: 'both_agents' | 'only_destination_agent';

      type: 'agent_swap';

      /**
       * The version of the agent to swap to. If not specified, will use the latest
       * version.
       */
      agent_version?: string | number;

      /**
       * Describes what the tool does, sometimes can also include information about when
       * to call the tool.
       */
      description?: string;

      /**
       * The message for the agent to speak when executing agent swap.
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
       * If true, keep the current language when swapping agents. Defaults to false.
       */
      keep_current_language?: boolean;

      /**
       * If true, keep the current voice and ambient sound settings when swapping agents.
       * Otherwise, use the destination agent's voice and ambient sound settings.
       * Defaults to false.
       */
      keep_current_voice?: boolean;

      speak_during_execution?: boolean;

      /**
       * If true, restart the max call duration timer at the swap using the destination
       * agent's max_call_duration_ms, capped so the whole call never exceeds 2 hours.
       * Otherwise, the timer already running is left unchanged. Voice calls only.
       * Defaults to false.
       */
      use_swap_agent_max_duration?: boolean;

      /**
       * Webhook setting for the agent swap, defaults to only source.
       */
      webhook_setting?: 'both_agents' | 'only_destination_agent' | 'only_source_agent';
    }

    export interface PressDigitTool {
      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state transitions). Must be consisted of
       * a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64
       * (no space allowed).
       */
      name: string;

      type: 'press_digit';

      /**
       * Delay in milliseconds before pressing the digit, because a lot of IVR systems
       * speak very slowly, and a delay can make sure the agent hears the full menu.
       * Default to 1000 ms (1s). Valid range is 0 to 5000 ms (inclusive).
       */
      delay_ms?: number;

      /**
       * Describes what the tool does, sometimes can also include information about when
       * to call the tool.
       */
      description?: string;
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

    export interface ExtractDynamicVariableTool {
      /**
       * Describes what the tool does, sometimes can also include information about when
       * to call the tool.
       */
      description: string;

      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
       * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
       * allowed).
       */
      name: string;

      type: 'extract_dynamic_variable';

      /**
       * The variables to be extracted.
       */
      variables: Array<
        | ExtractDynamicVariableTool.StringAnalysisData
        | ExtractDynamicVariableTool.EnumAnalysisData
        | ExtractDynamicVariableTool.BooleanAnalysisData
        | ExtractDynamicVariableTool.NumberAnalysisData
      >;

      /**
       * If true, play a typing sound on the agent audio track while this tool is
       * executing.
       */
      enable_typing_sound?: boolean;
    }

    export namespace ExtractDynamicVariableTool {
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
    }

    export interface BridgeTransferTool {
      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state transitions). Must be consisted of
       * a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64
       * (no space allowed).
       */
      name: string;

      type: 'bridge_transfer';

      /**
       * Describes what the tool does. This tool is only available to transfer agents
       * (agents with isTransferAgent set to true) in agentic warm transfer mode. When
       * invoked, it bridges the original caller to the transfer target and ends the
       * transfer agent call.
       */
      description?: string;

      /**
       * Describes what to say to user when bridging the transfer. Only applicable when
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
       * If true, will speak during execution.
       */
      speak_during_execution?: boolean;
    }

    export interface CancelTransferTool {
      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state transitions). Must be consisted of
       * a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64
       * (no space allowed).
       */
      name: string;

      type: 'cancel_transfer';

      /**
       * Describes what the tool does. This tool is only available to transfer agents
       * (agents with isTransferAgent set to true) in agentic warm transfer mode. When
       * invoked, it cancels the transfer, returns the original caller to the main agent,
       * and ends the transfer agent call.
       */
      description?: string;

      /**
       * Describes what to say to user when cancelling the transfer. Only applicable when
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
       * If true, will speak during execution.
       */
      speak_during_execution?: boolean;
    }

    export interface McpTool {
      /**
       * Description of the MCP tool.
       */
      description: string;

      /**
       * Name of the MCP tool.
       */
      name: string;

      type: 'mcp';

      /**
       * If true, play a typing sound on the agent audio track while this MCP tool is
       * executing.
       */
      enable_typing_sound?: boolean;

      /**
       * The description for the sentence agent say during execution. Only applicable
       * when speak_during_execution is true. Can write what to say or even provide
       * examples. The default is "The message you will say to callee when calling this
       * tool. Make sure it fits into the conversation smoothly.".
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
       * The input schema of the MCP tool.
       */
      input_schema?: { [key: string]: string };

      /**
       * Unique id of the MCP.
       */
      mcp_id?: string;

      /**
       * Response variables to add to dynamic variables, key is the variable name, value
       * is the path to the variable in the response
       */
      response_variables?: { [key: string]: string };

      /**
       * Determines whether the agent would call LLM another time and speak when the
       * result of function is obtained. Usually this needs to get turned on so user can
       * get update for the function call.
       */
      speak_after_execution?: boolean;

      /**
       * Determines whether the agent would say sentence like "One moment, let me check
       * that." when executing the function. Recommend to turn on if your function call
       * takes over 1s (including network) to complete, so that your agent remains
       * responsive.
       */
      speak_during_execution?: boolean;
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
  }

  export interface EndNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Type of the node
     */
    type: 'end';

    /**
     * Custom SIP headers sent on the outgoing BYE when ending the call. Header names
     * must start with X- or x-. Supports dynamic variables.
     */
    custom_sip_headers?: { [key: string]: string };

    /**
     * Position for frontend display
     */
    display_position?: EndNode.DisplayPosition;

    global_node_setting?: EndNode.GlobalNodeSetting;

    /**
     * What to say when ending the call, only used when speak during execution
     */
    instruction?: EndNode.NodeInstructionPrompt | EndNode.NodeInstructionStaticText;

    /**
     * Overrides the agent's interruption sensitivity while this node is active. Set to
     * 0 to prevent speech interruptions. Omit or set to null to inherit the agent
     * setting. Not applied in Flex Mode.
     */
    interruption_sensitivity?: number | null;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: EndNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;
  }

  export namespace EndNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface FunctionNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Tool ID for function nodes
     */
    tool_id: string;

    /**
     * Tool type for function nodes
     */
    tool_type: 'local' | 'shared';

    /**
     * Type of the node
     */
    type: 'function';

    /**
     * Whether to wait for tool result
     */
    wait_for_result: boolean;

    /**
     * Position for frontend display
     */
    display_position?: FunctionNode.DisplayPosition;

    edges?: Array<FunctionNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: FunctionNode.ElseEdge;

    /**
     * If true, play a typing sound while this function executes.
     */
    enable_typing_sound?: boolean;

    finetune_transition_examples?: Array<FunctionNode.FinetuneTransitionExample>;

    global_node_setting?: FunctionNode.GlobalNodeSetting;

    instruction?: FunctionNode.NodeInstructionPrompt | FunctionNode.NodeInstructionStaticText;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: FunctionNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * During voice calls, finish speaking before starting this function. If the caller
     * interrupts the speech, start the function when playback stops. Cannot be enabled
     * with speak_during_execution. Ignored for chat and pre/post-session tools.
     */
    speak_before_execution?: boolean;

    /**
     * Whether to speak during tool execution
     */
    speak_during_execution?: boolean;
  }

  export namespace FunctionNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface CodeNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * JavaScript code to execute in the sandbox.
     */
    code: string;

    /**
     * Type of the node
     */
    type: 'code';

    /**
     * Whether to wait for code execution result
     */
    wait_for_result: boolean;

    /**
     * Position for frontend display
     */
    display_position?: CodeNode.DisplayPosition;

    edges?: Array<CodeNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: CodeNode.ElseEdge;

    /**
     * If true, play a typing sound while code executes.
     */
    enable_typing_sound?: boolean;

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    finetune_transition_examples?: Array<CodeNode.FinetuneTransitionExample>;

    global_node_setting?: CodeNode.GlobalNodeSetting;

    instruction?: CodeNode.NodeInstructionPrompt | CodeNode.NodeInstructionStaticText;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: CodeNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * A mapping of variable names to JSON paths in the code execution result. These
     * mapped values will be extracted and added as dynamic variables.
     */
    response_variables?: { [key: string]: string };

    /**
     * Whether to speak during code execution
     */
    speak_during_execution?: boolean;

    /**
     * The maximum time in milliseconds the code can run before it's considered
     * timeout. Defaults to 30,000 ms (30 s).
     */
    timeout_ms?: number;
  }

  export namespace CodeNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface EscalateChatNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    destination: EscalateChatNode.Destination;

    edge: EscalateChatNode.Edge;

    /**
     * The last message the AI agent sends to the end user after a successful
     * escalation.
     */
    handoff_message: EscalateChatNode.NodeInstructionPrompt | EscalateChatNode.NodeInstructionStaticText;

    type: 'escalate_chat';

    /**
     * Position for frontend display
     */
    display_position?: EscalateChatNode.DisplayPosition;

    global_node_setting?: EscalateChatNode.GlobalNodeSetting;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: EscalateChatNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;
  }

  export namespace EscalateChatNode {
    export interface Destination {
      destination: Destination.Destination;

      type: 'webhook';
    }

    export namespace Destination {
      export interface Destination {
        method: 'POST' | 'PUT';

        /**
         * Customer webhook URL for transfer requests and forwarded SMS messages.
         */
        url: string;

        headers?: { [key: string]: string };

        max_retry?: number;

        /**
         * Customer-defined fields nested in args on chat_transfer_requested events, in the
         * same format as custom function parameters. A property with const is sent as that
         * fixed value, with dynamic variables such as {{customer_id}} resolved. Any other
         * property is inferred by the LLM from its description.
         */
        parameters?: Destination.Parameters;

        query_params?: { [key: string]: string };

        timeout_ms?: number;
      }

      export namespace Destination {
        /**
         * Customer-defined fields nested in args on chat_transfer_requested events, in the
         * same format as custom function parameters. A property with const is sent as that
         * fixed value, with dynamic variables such as {{customer_id}} resolved. Any other
         * property is inferred by the LLM from its description.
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
    }

    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition | Edge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        prompt?: 'Escalation failed';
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
        prompt: 'Escalation failed';

        type: 'prompt';
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface TransferCallNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Transition followed by a transfer_call or agent_swap node when the transfer
     * fails. Evaluated after the transfer attempt finishes.
     */
    edge: TransferCallNode.Edge;

    transfer_destination:
      | TransferCallNode.TransferDestinationPredefined
      | TransferCallNode.TransferDestinationInferred;

    transfer_option:
      | TransferCallNode.TransferOptionColdTransfer
      | TransferCallNode.TransferOptionWarmTransfer
      | TransferCallNode.TransferOptionAgenticWarmTransfer;

    /**
     * Type of the node
     */
    type: 'transfer_call';

    /**
     * Custom SIP headers for transfer calls
     */
    custom_sip_headers?: { [key: string]: string };

    /**
     * Position for frontend display
     */
    display_position?: TransferCallNode.DisplayPosition;

    global_node_setting?: TransferCallNode.GlobalNodeSetting;

    /**
     * If true, the e.164 validation will be ignored for the from_number. This can be
     * useful when you want to dial to internal pseudo numbers. This only applies when
     * you are using custom telephony and does not apply when you are using Retell
     * Telephony. If omitted, the default value is false.
     */
    ignore_e164_validation?: boolean;

    /**
     * What to say when transferring the call, only used when speak during execution
     */
    instruction?: TransferCallNode.NodeInstructionPrompt | TransferCallNode.NodeInstructionStaticText;

    /**
     * Overrides interruption sensitivity for this node's speech before the transfer
     * starts. Set to 0 to prevent speech interruptions. Omit or set to null to inherit
     * the agent setting. Does not change interruption or cancellation during transfer.
     * Not applied in Flex Mode.
     */
    interruption_sensitivity?: number | null;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: TransferCallNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;

    /**
     * Overrides voice speed for this node's speech and warm-transfer handoff messages.
     * Omit or set to null to inherit the agent setting. A configured transfer agent
     * keeps its own settings. Not applied in Flex Mode.
     */
    voice_speed?: number | null;
  }

  export namespace TransferCallNode {
    /**
     * Transition followed by a transfer_call or agent_swap node when the transfer
     * fails. Evaluated after the transfer attempt finishes.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition | Edge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Transfer failed" for transfer failed edge
         */
        prompt?: 'Transfer failed';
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
        /**
         * Must be "Transfer failed" for transfer failed edge
         */
        prompt: 'Transfer failed';

        type: 'prompt';
      }
    }

    export interface TransferDestinationPredefined {
      /**
       * The number to transfer to in E.164 format or a dynamic variable like
       * {{transfer_number}}.
       */
      number: string;

      /**
       * The type of transfer destination.
       */
      type: 'predefined';

      /**
       * Extension digits to dial after the main number connects. Sent via DTMF. Allow
       * digits, '\*', '#', or a dynamic variable like {{extension}}.
       */
      extension?: string;
    }

    export interface TransferDestinationInferred {
      /**
       * The prompt to be used to help infer the transfer destination. The model will
       * take the global prompt, the call transcript, and this prompt together to deduce
       * the right number to transfer to. Can contain dynamic variables.
       */
      prompt: string;

      /**
       * The type of transfer destination.
       */
      type: 'inferred';
    }

    export interface TransferOptionColdTransfer {
      /**
       * The type of the transfer.
       */
      type: 'cold_transfer';

      /**
       * The mode of the cold transfer. If set to `sip_refer`, will use SIP REFER to
       * transfer the call. If set to `sip_invite`, will use SIP INVITE to transfer the
       * call.
       */
      cold_transfer_mode?: 'sip_refer' | 'sip_invite';

      /**
       * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
       * `custom`. Must reference an audio asset owned by the organization (see
       * create-asset).
       */
      custom_on_hold_music_asset_id?: string;

      /**
       * The music to play while the caller is being transferred. If omitted, preserves
       * the existing transfer audio behavior. Use `custom` together with
       * `custom_on_hold_music_asset_id` to play an uploaded audio asset.
       */
      on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

      /**
       * If set to true, will show transferee (the user, not the AI agent) as caller when
       * transferring. Requires the telephony side to support caller id override. Retell
       * Twilio numbers support this option. This parameter takes effect only when
       * `cold_transfer_mode` is set to `sip_invite`. When using `sip_refer`, this option
       * is not available. Retell Twilio numbers always use user's number as the caller
       * id when using `sip refer` cold transfer mode.
       */
      show_transferee_as_caller?: boolean;

      /**
       * Override the ring duration for this specific transfer, in milliseconds. If not
       * set, falls back to the agent-level `ring_duration_ms`.
       */
      transfer_ring_duration_ms?: number;
    }

    export interface TransferOptionWarmTransfer {
      /**
       * The type of the transfer.
       */
      type: 'warm_transfer';

      /**
       * The time to wait before considering transfer fails.
       */
      agent_detection_timeout_ms?: number;

      /**
       * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
       * `custom`. Must reference an audio asset owned by the organization (see
       * create-asset).
       */
      custom_on_hold_music_asset_id?: string;

      /**
       * Whether to play an audio cue when bridging the call. Defaults to true.
       */
      enable_bridge_audio_cue?: boolean;

      /**
       * IVR navigation option to run when doing human detection. This prompt will guide
       * the AI on how to navigate the IVR system.
       */
      ivr_option?: TransferOptionWarmTransfer.IvrOption;

      /**
       * The music to play while the caller is being transferred. Use `custom` together
       * with `custom_on_hold_music_asset_id` to play an uploaded audio asset.
       */
      on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

      /**
       * If true, skips human detection during the transfer. Defaults to false.
       */
      opt_out_human_detection?: boolean;

      /**
       * If set, when transfer is connected, will say the handoff message only to the
       * agent receiving the transfer. Can leave either a static message or a dynamic one
       * based on prompt. Set to null to disable warm handoff.
       */
      private_handoff_option?:
        | TransferOptionWarmTransfer.WarmTransferPrompt
        | TransferOptionWarmTransfer.WarmTransferStaticMessage;

      /**
       * If set, when transfer is successful, will say the handoff message to both the
       * transferee and the agent receiving the transfer. Can leave either a static
       * message or a dynamic one based on prompt. Set to null to disable warm handoff.
       */
      public_handoff_option?:
        | TransferOptionWarmTransfer.WarmTransferPrompt
        | TransferOptionWarmTransfer.WarmTransferStaticMessage;

      /**
       * If set to true, will show transferee (the user, not the AI agent) as caller when
       * transferring, requires the telephony side to support caller id override. Retell
       * Twilio numbers support this option.
       */
      show_transferee_as_caller?: boolean;

      /**
       * Override the ring duration for this specific transfer, in milliseconds. If not
       * set, falls back to the agent-level `ring_duration_ms`.
       */
      transfer_ring_duration_ms?: number;
    }

    export namespace TransferOptionWarmTransfer {
      /**
       * IVR navigation option to run when doing human detection. This prompt will guide
       * the AI on how to navigate the IVR system.
       */
      export interface IvrOption {
        /**
         * The prompt to be used for warm handoff. Can contain dynamic variables.
         */
        prompt?: string;

        type?: 'prompt';
      }

      export interface WarmTransferPrompt {
        /**
         * The prompt to be used for warm handoff. Can contain dynamic variables.
         */
        prompt?: string;

        type?: 'prompt';
      }

      export interface WarmTransferStaticMessage {
        /**
         * The static message to be used for warm handoff. Can contain dynamic variables.
         */
        message?: string;

        type?: 'static_message';
      }

      export interface WarmTransferPrompt {
        /**
         * The prompt to be used for warm handoff. Can contain dynamic variables.
         */
        prompt?: string;

        type?: 'prompt';
      }

      export interface WarmTransferStaticMessage {
        /**
         * The static message to be used for warm handoff. Can contain dynamic variables.
         */
        message?: string;

        type?: 'static_message';
      }
    }

    export interface TransferOptionAgenticWarmTransfer {
      /**
       * Configuration for agentic warm transfer. Required for agentic warm transfer.
       */
      agentic_transfer_config: TransferOptionAgenticWarmTransfer.AgenticTransferConfig;

      /**
       * The type of the transfer.
       */
      type: 'agentic_warm_transfer';

      /**
       * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
       * `custom`. Must reference an audio asset owned by the organization (see
       * create-asset).
       */
      custom_on_hold_music_asset_id?: string;

      /**
       * Whether to play an audio cue when bridging the call. Defaults to true.
       */
      enable_bridge_audio_cue?: boolean;

      /**
       * The music to play while the caller is being transferred. Use `custom` together
       * with `custom_on_hold_music_asset_id` to play an uploaded audio asset.
       */
      on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

      /**
       * If set, when transfer is successful, will say the handoff message to both the
       * transferee and the agent receiving the transfer. Can leave either a static
       * message or a dynamic one based on prompt. Set to null to disable warm handoff.
       */
      public_handoff_option?:
        | TransferOptionAgenticWarmTransfer.WarmTransferPrompt
        | TransferOptionAgenticWarmTransfer.WarmTransferStaticMessage;

      /**
       * If set to true, will show transferee (the user, not the AI agent) as caller when
       * transferring, requires the telephony side to support caller id override. Retell
       * Twilio numbers support this option.
       */
      show_transferee_as_caller?: boolean;

      /**
       * Override the ring duration for this specific transfer, in milliseconds. If not
       * set, falls back to the agent-level `ring_duration_ms`.
       */
      transfer_ring_duration_ms?: number;
    }

    export namespace TransferOptionAgenticWarmTransfer {
      /**
       * Configuration for agentic warm transfer. Required for agentic warm transfer.
       */
      export interface AgenticTransferConfig {
        /**
         * The action to take when the transfer agent times out without making a decision.
         * Defaults to cancel_transfer.
         */
        action_on_timeout?: 'bridge_transfer' | 'cancel_transfer';

        /**
         * The agent that will mediate the transfer decision.
         */
        transfer_agent?: AgenticTransferConfig.TransferAgent;

        /**
         * The maximum time to wait for the transfer agent to make a decision, in
         * milliseconds. Defaults to 30000 (30 seconds).
         */
        transfer_timeout_ms?: number;
      }

      export namespace AgenticTransferConfig {
        /**
         * The agent that will mediate the transfer decision.
         */
        export interface TransferAgent {
          /**
           * The agent ID of the transfer agent. This agent must have isTransferAgent set to
           * true and should use bridge_transfer and cancel_transfer tools (for Retell LLM)
           * or BridgeTransferNode and CancelTransferNode (for Conversation Flow).
           */
          agent_id: string;

          /**
           * The version of the transfer agent to use.
           */
          agent_version: string | number;
        }
      }

      export interface WarmTransferPrompt {
        /**
         * The prompt to be used for warm handoff. Can contain dynamic variables.
         */
        prompt?: string;

        type?: 'prompt';
      }

      export interface WarmTransferStaticMessage {
        /**
         * The static message to be used for warm handoff. Can contain dynamic variables.
         */
        message?: string;

        type?: 'static_message';
      }
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface PressDigitNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    instruction: PressDigitNode.Instruction;

    /**
     * Type of the node
     */
    type: 'press_digit';

    /**
     * Delay in milliseconds before pressing the digit
     */
    delay_ms?: number;

    /**
     * Position for frontend display
     */
    display_position?: PressDigitNode.DisplayPosition;

    edges?: Array<PressDigitNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: PressDigitNode.ElseEdge;

    finetune_transition_examples?: Array<PressDigitNode.FinetuneTransitionExample>;

    global_node_setting?: PressDigitNode.GlobalNodeSetting;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: PressDigitNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;
  }

  export namespace PressDigitNode {
    export interface Instruction {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface BranchNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge: BranchNode.ElseEdge;

    /**
     * Type of the node
     */
    type: 'branch';

    /**
     * Position for frontend display
     */
    display_position?: BranchNode.DisplayPosition;

    edges?: Array<BranchNode.Edge>;

    finetune_transition_examples?: Array<BranchNode.FinetuneTransitionExample>;

    global_node_setting?: BranchNode.GlobalNodeSetting;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: BranchNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;
  }

  export namespace BranchNode {
    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface SMSNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Transition followed by an SMS node when generating the message content or
     * sending the message fails.
     */
    failed_edge: SMSNode.FailedEdge;

    instruction:
      | SMSNode.NodeInstructionPrompt
      | SMSNode.NodeInstructionStaticText
      | SMSNode.SMSInstructionTemplate;

    /**
     * Transition followed by an SMS node after the send operation reports success.
     */
    success_edge: SMSNode.SuccessEdge;

    /**
     * Type of the node
     */
    type: 'sms';

    /**
     * Position for frontend display
     */
    display_position?: SMSNode.DisplayPosition;

    global_node_setting?: SMSNode.GlobalNodeSetting;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: SMSNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * SMS destination number configuration. If omitted, the message is sent to the
     * customer number on the call.
     */
    sms_destination?: SMSNode.DestinationCustomerNumber | SMSNode.DestinationPhoneNumber | unknown;

    /**
     * SMS sender number configuration. If omitted, the message is sent from the
     * agent's phone number.
     */
    sms_sender?: SMSNode.SenderCurrentNumber | SMSNode.SenderRetellLongCode | unknown;
  }

  export namespace SMSNode {
    /**
     * Transition followed by an SMS node when generating the message content or
     * sending the message fails.
     */
    export interface FailedEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | FailedEdge.PromptCondition
        | FailedEdge.EquationCondition
        | FailedEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace FailedEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Failed to send" for SMS failed edge
         */
        prompt?: 'Failed to send';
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
        /**
         * Must be "Failed to send" for SMS failed edge
         */
        prompt: 'Failed to send';

        type: 'prompt';
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    export interface SMSInstructionTemplate {
      /**
       * The template to use for the instruction. "info_collection" sends a predefined
       * message requesting information from the user.
       */
      template: 'info_collection';

      /**
       * Type of instruction
       */
      type: 'template';
    }

    /**
     * Transition followed by an SMS node after the send operation reports success.
     */
    export interface SuccessEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | SuccessEdge.PromptCondition
        | SuccessEdge.EquationCondition
        | SuccessEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace SuccessEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Sent successfully" for SMS success edge
         */
        prompt?: 'Sent successfully';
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
        /**
         * Must be "Sent successfully" for SMS success edge
         */
        prompt: 'Sent successfully';

        type: 'prompt';
      }
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface ExtractDynamicVariablesNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Type of the node
     */
    type: 'extract_dynamic_variables';

    variables: Array<
      | ExtractDynamicVariablesNode.StringAnalysisData
      | ExtractDynamicVariablesNode.EnumAnalysisData
      | ExtractDynamicVariablesNode.BooleanAnalysisData
      | ExtractDynamicVariablesNode.NumberAnalysisData
    >;

    /**
     * Position for frontend display
     */
    display_position?: ExtractDynamicVariablesNode.DisplayPosition;

    edges?: Array<ExtractDynamicVariablesNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: ExtractDynamicVariablesNode.ElseEdge;

    /**
     * If true, play a typing sound while this extract step executes.
     */
    enable_typing_sound?: boolean;

    finetune_transition_examples?: Array<ExtractDynamicVariablesNode.FinetuneTransitionExample>;

    global_node_setting?: ExtractDynamicVariablesNode.GlobalNodeSetting;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: ExtractDynamicVariablesNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;
  }

  export namespace ExtractDynamicVariablesNode {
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
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface AgentSwapNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * The ID of the agent to swap to, or a dynamic variable like {{target_agent_id}}.
     */
    agent_id: string;

    /**
     * Edge to transition to if agent swap fails
     */
    edge: AgentSwapNode.Edge;

    /**
     * Post call analysis setting for the agent swap
     */
    post_call_analysis_setting: 'both_agents' | 'only_destination_agent';

    /**
     * Type of the node
     */
    type: 'agent_swap';

    /**
     * The version of the agent to swap to. If not specified, will use the latest
     * version
     */
    agent_version?: string | number;

    /**
     * Position for frontend display
     */
    display_position?: AgentSwapNode.DisplayPosition;

    global_node_setting?: AgentSwapNode.GlobalNodeSetting;

    /**
     * What to say when swapping agents, only used when speak during execution
     */
    instruction?: AgentSwapNode.NodeInstructionPrompt | AgentSwapNode.NodeInstructionStaticText;

    /**
     * If true, keep the current language when swapping agents. Defaults to false.
     */
    keep_current_language?: boolean;

    /**
     * If true, keep the current voice and ambient sound settings when swapping agents.
     * Otherwise, use the destination agent's voice and ambient sound settings.
     * Defaults to false.
     */
    keep_current_voice?: boolean;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: AgentSwapNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;

    /**
     * If true, restart the max call duration timer at the swap using the destination
     * agent's max_call_duration_ms, capped so the whole call never exceeds 2 hours.
     * Otherwise, the timer already running is left unchanged. Voice calls only.
     * Defaults to false.
     */
    use_swap_agent_max_duration?: boolean;

    /**
     * Webhook setting for the agent swap, defaults to only source.
     */
    webhook_setting?: 'both_agents' | 'only_destination_agent' | 'only_source_agent';
  }

  export namespace AgentSwapNode {
    /**
     * Edge to transition to if agent swap fails
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition | Edge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Transfer failed" for transfer failed edge
         */
        prompt?: 'Transfer failed';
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
        /**
         * Must be "Transfer failed" for transfer failed edge
         */
        prompt: 'Transfer failed';

        type: 'prompt';
      }
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface McpNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Unique ID of the MCP server
     */
    mcp_id: string;

    /**
     * Name of the MCP tool to call
     */
    mcp_tool_name: string;

    /**
     * Type of the node
     */
    type: 'mcp';

    /**
     * If true, will wait for result before transitioning to next node
     */
    wait_for_result: boolean;

    /**
     * Position for frontend display
     */
    display_position?: McpNode.DisplayPosition;

    edges?: Array<McpNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: McpNode.ElseEdge;

    /**
     * If true, play a typing sound while MCP tool executes.
     */
    enable_typing_sound?: boolean;

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    finetune_transition_examples?: Array<McpNode.FinetuneTransitionExample>;

    global_node_setting?: McpNode.GlobalNodeSetting;

    /**
     * What to say when calling the function, only used when speak during execution
     */
    instruction?: McpNode.NodeInstructionPrompt | McpNode.NodeInstructionStaticText;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: McpNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * Response variables to add to dynamic variables, key is the variable name, value
     * is the path to the variable in the response
     */
    response_variables?: { [key: string]: string };

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;
  }

  export namespace McpNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface ComponentNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * The reference ID of the component
     */
    component_id: string;

    /**
     * Type of component:
     *
     * - local: stored in conversation flow's components array
     * - shared: stored in stand-alone conversation-flow-component table
     */
    component_type: 'local' | 'shared';

    /**
     * Default edge when no other conditions are met
     */
    else_edge: ComponentNode.ElseEdge;

    /**
     * Type of the node
     */
    type: 'component';

    /**
     * Position for frontend display
     */
    display_position?: ComponentNode.DisplayPosition;

    /**
     * Array of edges for conditional transitions
     */
    edges?: Array<ComponentNode.Edge>;

    finetune_transition_examples?: Array<ComponentNode.FinetuneTransitionExample>;

    global_node_setting?: ComponentNode.GlobalNodeSetting;

    /**
     * Optional name for display purposes
     */
    name?: string;
  }

  export namespace ComponentNode {
    /**
     * Default edge when no other conditions are met
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }
  }

  export interface BridgeTransferNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Type of the node - initiates a warm transfer by bridging the call
     */
    type: 'bridge_transfer';

    /**
     * Position for frontend display
     */
    display_position?: BridgeTransferNode.DisplayPosition;

    global_node_setting?: BridgeTransferNode.GlobalNodeSetting;

    /**
     * Describes what to say to user when bridging the transfer. Only applicable when
     * speak_during_execution is true.
     */
    instruction?: BridgeTransferNode.NodeInstructionPrompt | BridgeTransferNode.NodeInstructionStaticText;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: BridgeTransferNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;
  }

  export namespace BridgeTransferNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface CancelTransferNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Type of the node - cancels the warm transfer and ends the transfer agent call
     */
    type: 'cancel_transfer';

    /**
     * Position for frontend display
     */
    display_position?: CancelTransferNode.DisplayPosition;

    global_node_setting?: CancelTransferNode.GlobalNodeSetting;

    /**
     * Describes what to say to user when cancelling the transfer. Only applicable when
     * speak_during_execution is true.
     */
    instruction?: CancelTransferNode.NodeInstructionPrompt | CancelTransferNode.NodeInstructionStaticText;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: CancelTransferNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;
  }

  export namespace CancelTransferNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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
   * Display position for the begin tag in the frontend
   */
  export interface BeginTagDisplayPosition {
    x?: number;

    y?: number;
  }

  export interface Mcp {
    name: string;

    /**
     * The URL of the MCP server.
     */
    url: string;

    /**
     * Headers to add to the MCP connection request.
     */
    headers?: { [key: string]: string };

    /**
     * Query parameters to append to the MCP connection request URL.
     */
    query_params?: { [key: string]: string };

    /**
     * Maximum time to wait for an MCP tool call to return (in milliseconds). Values
     * below 60,000 are treated as 60,000, and values above 600,000 are treated as
     * 600,000. Default to 60,000 ms (1 minute).
     */
    timeout_ms?: number;
  }

  export interface Note {
    /**
     * Unique identifier for the note.
     */
    id: string;

    /**
     * Text content of the note, can contain refs to images in the format
     * "<image:asset_id>"
     */
    content: string;

    /**
     * Position of the note on the canvas.
     */
    display_position: Note.DisplayPosition;

    /**
     * Dimensions of the note on the canvas.
     */
    size: Note.Size;
  }

  export namespace Note {
    /**
     * Position of the note on the canvas.
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * Dimensions of the note on the canvas.
     */
    export interface Size {
      height?: number;

      width?: number;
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

    /**
     * Unique identifier for the tool
     */
    tool_id?: string;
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

    /**
     * Unique identifier for the tool
     */
    tool_id?: string;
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
}

export interface ConversationFlowComponentUpdateParams {
  /**
   * Display position for the begin tag in the frontend
   */
  begin_tag_display_position?: ConversationFlowComponentUpdateParams.BeginTagDisplayPosition | null;

  /**
   * If enabled, the whole component will be converted as a Single Prompt agent.
   */
  flex_mode?: boolean | null;

  /**
   * A list of MCP server configurations to use for this component
   */
  mcps?: Array<ConversationFlowComponentUpdateParams.Mcp> | null;

  /**
   * Name of the component
   */
  name?: string;

  /**
   * Nodes that make up the component
   */
  nodes?: Array<
    | ConversationFlowComponentUpdateParams.ConversationNode
    | ConversationFlowComponentUpdateParams.SubagentNode
    | ConversationFlowComponentUpdateParams.EndNode
    | ConversationFlowComponentUpdateParams.FunctionNode
    | ConversationFlowComponentUpdateParams.CodeNode
    | ConversationFlowComponentUpdateParams.EscalateChatNode
    | ConversationFlowComponentUpdateParams.TransferCallNode
    | ConversationFlowComponentUpdateParams.PressDigitNode
    | ConversationFlowComponentUpdateParams.BranchNode
    | ConversationFlowComponentUpdateParams.SMSNode
    | ConversationFlowComponentUpdateParams.ExtractDynamicVariablesNode
    | ConversationFlowComponentUpdateParams.AgentSwapNode
    | ConversationFlowComponentUpdateParams.McpNode
    | ConversationFlowComponentUpdateParams.ComponentNode
    | ConversationFlowComponentUpdateParams.BridgeTransferNode
    | ConversationFlowComponentUpdateParams.CancelTransferNode
  >;

  /**
   * Visual annotations displayed on the flow canvas.
   */
  notes?: Array<ConversationFlowComponentUpdateParams.Note> | null;

  /**
   * ID of the starting node
   */
  start_node_id?: string | null;

  /**
   * Tools available within the component
   */
  tools?: Array<
    ConversationFlowComponentUpdateParams.CustomTool | ConversationFlowComponentUpdateParams.AppTool
  > | null;
}

export namespace ConversationFlowComponentUpdateParams {
  /**
   * Display position for the begin tag in the frontend
   */
  export interface BeginTagDisplayPosition {
    x?: number;

    y?: number;
  }

  export interface Mcp {
    name: string;

    /**
     * The URL of the MCP server.
     */
    url: string;

    /**
     * Headers to add to the MCP connection request.
     */
    headers?: { [key: string]: string };

    /**
     * Query parameters to append to the MCP connection request URL.
     */
    query_params?: { [key: string]: string };

    /**
     * Maximum time to wait for an MCP tool call to return (in milliseconds). Values
     * below 60,000 are treated as 60,000, and values above 600,000 are treated as
     * 600,000. Default to 60,000 ms (1 minute).
     */
    timeout_ms?: number;
  }

  export interface ConversationNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    instruction: ConversationNode.NodeInstructionPrompt | ConversationNode.NodeInstructionStaticText;

    /**
     * Type of the node
     */
    type: 'conversation';

    /**
     * If set, overrides the agent-level allow_dtmf_interruption for this node only.
     */
    allow_dtmf_interruption?: boolean | null;

    /**
     * For conversation and subagent nodes, transitions unconditionally after the user
     * responds. Use as the node's only outgoing edge.
     */
    always_edge?: ConversationNode.AlwaysEdge;

    /**
     * If set, replaces the agent-level boosted_keywords while this node is active. Set
     * to an empty list to disable boosted keywords for this node. Entries may
     * reference dynamic variables with `{{variable}}` syntax, resolved when the node
     * is entered.
     */
    boosted_keywords?: Array<string> | null;

    /**
     * Custom transcription settings. Required when stt_mode is custom.
     */
    custom_stt_config?: ConversationNode.CustomSttConfig | null;

    /**
     * Position for frontend display
     */
    display_position?: ConversationNode.DisplayPosition;

    edges?: Array<ConversationNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: ConversationNode.ElseEdge;

    finetune_conversation_examples?: Array<ConversationNode.FinetuneConversationExample>;

    finetune_transition_examples?: Array<ConversationNode.FinetuneTransitionExample>;

    global_node_setting?: ConversationNode.GlobalNodeSetting;

    interruption_sensitivity?: number | null;

    /**
     * Knowledge base configuration for RAG retrieval at the node level. If
     * kb_instruction is set here, it overrides the flow-level kb_instruction.
     */
    kb_config?: ConversationNode.KBConfig;

    /**
     * Knowledge base IDs for RAG (Retrieval-Augmented Generation).
     */
    knowledge_base_ids?: Array<string> | null;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: ConversationNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If set, overrides the agent-level reminder_max_count for this node only. Set to
     * 0 to disable reminders for this node.
     */
    reminder_max_count?: number | null;

    /**
     * If set (in milliseconds), overrides the agent-level reminder_trigger_ms for this
     * node only.
     */
    reminder_trigger_ms?: number | null;

    responsiveness?: number | null;

    /**
     * For conversation and subagent nodes, transitions after the agent finishes
     * speaking, without waiting for a user response. Use as the node's only outgoing
     * edge.
     */
    skip_response_edge?: ConversationNode.SkipResponseEdge;

    /**
     * Allow skipping this node when its questions are already answered in the current
     * conversation or in saved contact memory when memory reading is enabled.
     */
    skippable?: boolean;

    /**
     * Balance between speed and accuracy. Fast optimizes for speed using the provider
     * configuration, accurate optimizes for accuracy using the provider configuration,
     * and custom uses custom_stt_config.
     */
    stt_mode?: 'fast' | 'accurate' | 'custom' | null;

    voice_speed?: number | null;
  }

  export namespace ConversationNode {
    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * For conversation and subagent nodes, transitions unconditionally after the user
     * responds. Use as the node's only outgoing edge.
     */
    export interface AlwaysEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | AlwaysEdge.PromptCondition
        | AlwaysEdge.EquationCondition
        | AlwaysEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace AlwaysEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Always" for always edge
         */
        prompt?: 'Always';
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
        /**
         * Must be "Always" for always edge
         */
        prompt: 'Always';

        type: 'prompt';
      }
    }

    /**
     * Custom transcription settings. Required when stt_mode is custom.
     */
    export interface CustomSttConfig {
      /**
       * Endpointing timeout in milliseconds. Minimum is 100 for Azure, 10 for Deepgram,
       * 500 for Soniox, 100 for AssemblyAI, and 100 for Muse. Muse detects turn ends
       * itself and ignores this value.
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
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneConversationExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the conversation should be.
       */
      transcript: Array<
        | FinetuneConversationExample.UnionMember0
        | FinetuneConversationExample.UnionMember1
        | FinetuneConversationExample.UnionMember2
      >;
    }

    export namespace FinetuneConversationExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Knowledge base configuration for RAG retrieval at the node level. If
     * kb_instruction is set here, it overrides the flow-level kb_instruction.
     */
    export interface KBConfig {
      /**
       * Similarity threshold for filtering search results
       */
      filter_score?: number;

      /**
       * Max number of knowledge base chunks to retrieve
       */
      top_k?: number;
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

    /**
     * For conversation and subagent nodes, transitions after the agent finishes
     * speaking, without waiting for a user response. Use as the node's only outgoing
     * edge.
     */
    export interface SkipResponseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | SkipResponseEdge.PromptCondition
        | SkipResponseEdge.EquationCondition
        | SkipResponseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace SkipResponseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Skip response" for skip response edge
         */
        prompt?: 'Skip response';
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
        /**
         * Must be "Skip response" for skip response edge
         */
        prompt: 'Skip response';

        type: 'prompt';
      }
    }
  }

  export interface SubagentNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    instruction: SubagentNode.Instruction;

    /**
     * Type of the node
     */
    type: 'subagent';

    /**
     * If set, overrides the agent-level allow_dtmf_interruption for this node only.
     */
    allow_dtmf_interruption?: boolean | null;

    /**
     * For conversation and subagent nodes, transitions unconditionally after the user
     * responds. Use as the node's only outgoing edge.
     */
    always_edge?: SubagentNode.AlwaysEdge;

    /**
     * If set, replaces the agent-level boosted_keywords while this node is active. Set
     * to an empty list to disable boosted keywords for this node. Entries may
     * reference dynamic variables with `{{variable}}` syntax, resolved when the node
     * is entered.
     */
    boosted_keywords?: Array<string> | null;

    /**
     * Custom transcription settings. Required when stt_mode is custom.
     */
    custom_stt_config?: SubagentNode.CustomSttConfig | null;

    /**
     * Position for frontend display
     */
    display_position?: SubagentNode.DisplayPosition;

    edges?: Array<SubagentNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: SubagentNode.ElseEdge;

    finetune_conversation_examples?: Array<SubagentNode.FinetuneConversationExample>;

    finetune_transition_examples?: Array<SubagentNode.FinetuneTransitionExample>;

    global_node_setting?: SubagentNode.GlobalNodeSetting;

    interruption_sensitivity?: number | null;

    /**
     * Knowledge base configuration for RAG retrieval at the node level. If
     * kb_instruction is set here, it overrides the flow-level kb_instruction.
     */
    kb_config?: SubagentNode.KBConfig;

    /**
     * Knowledge base IDs for RAG (Retrieval-Augmented Generation).
     */
    knowledge_base_ids?: Array<string> | null;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: SubagentNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If set, overrides the agent-level reminder_max_count for this node only. Set to
     * 0 to disable reminders for this node.
     */
    reminder_max_count?: number | null;

    /**
     * If set (in milliseconds), overrides the agent-level reminder_trigger_ms for this
     * node only.
     */
    reminder_trigger_ms?: number | null;

    responsiveness?: number | null;

    /**
     * For conversation and subagent nodes, transitions after the agent finishes
     * speaking, without waiting for a user response. Use as the node's only outgoing
     * edge.
     */
    skip_response_edge?: SubagentNode.SkipResponseEdge;

    /**
     * Allow skipping this node when its questions are already answered in the current
     * conversation or in saved contact memory when memory reading is enabled.
     */
    skippable?: boolean;

    /**
     * Balance between speed and accuracy. Fast optimizes for speed using the provider
     * configuration, accurate optimizes for accuracy using the provider configuration,
     * and custom uses custom_stt_config.
     */
    stt_mode?: 'fast' | 'accurate' | 'custom' | null;

    /**
     * The tool ids of the tools defined in main conversation flow or component that
     * can be used in this subagent node.
     */
    tool_ids?: Array<string> | null;

    /**
     * The tools owned by this subagent node. This includes other tool types like
     * transfer_call, agent_swap, etc.
     */
    tools?: Array<
      | SubagentNode.EscalateChatTool
      | SubagentNode.EndCallTool
      | SubagentNode.TransferCallTool
      | SubagentNode.AgentSwapTool
      | SubagentNode.PressDigitTool
      | SubagentNode.SendSMSTool
      | SubagentNode.CustomTool
      | SubagentNode.CodeTool
      | SubagentNode.ExtractDynamicVariableTool
      | SubagentNode.BridgeTransferTool
      | SubagentNode.CancelTransferTool
      | SubagentNode.McpTool
      | SubagentNode.AppTool
    > | null;

    voice_speed?: number | null;
  }

  export namespace SubagentNode {
    export interface Instruction {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    /**
     * For conversation and subagent nodes, transitions unconditionally after the user
     * responds. Use as the node's only outgoing edge.
     */
    export interface AlwaysEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | AlwaysEdge.PromptCondition
        | AlwaysEdge.EquationCondition
        | AlwaysEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace AlwaysEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Always" for always edge
         */
        prompt?: 'Always';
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
        /**
         * Must be "Always" for always edge
         */
        prompt: 'Always';

        type: 'prompt';
      }
    }

    /**
     * Custom transcription settings. Required when stt_mode is custom.
     */
    export interface CustomSttConfig {
      /**
       * Endpointing timeout in milliseconds. Minimum is 100 for Azure, 10 for Deepgram,
       * 500 for Soniox, 100 for AssemblyAI, and 100 for Muse. Muse detects turn ends
       * itself and ignores this value.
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
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneConversationExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the conversation should be.
       */
      transcript: Array<
        | FinetuneConversationExample.UnionMember0
        | FinetuneConversationExample.UnionMember1
        | FinetuneConversationExample.UnionMember2
      >;
    }

    export namespace FinetuneConversationExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Knowledge base configuration for RAG retrieval at the node level. If
     * kb_instruction is set here, it overrides the flow-level kb_instruction.
     */
    export interface KBConfig {
      /**
       * Similarity threshold for filtering search results
       */
      filter_score?: number;

      /**
       * Max number of knowledge base chunks to retrieve
       */
      top_k?: number;
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

    /**
     * For conversation and subagent nodes, transitions after the agent finishes
     * speaking, without waiting for a user response. Use as the node's only outgoing
     * edge.
     */
    export interface SkipResponseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | SkipResponseEdge.PromptCondition
        | SkipResponseEdge.EquationCondition
        | SkipResponseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace SkipResponseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Skip response" for skip response edge
         */
        prompt?: 'Skip response';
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
        /**
         * Must be "Skip response" for skip response edge
         */
        prompt: 'Skip response';

        type: 'prompt';
      }
    }

    export interface EscalateChatTool {
      destination: EscalateChatTool.Destination;

      /**
       * What the agent says once the destination webhook returns a 2xx response, right
       * before the human takes over.
       */
      handoff_message: EscalateChatTool.NodeInstructionPrompt | EscalateChatTool.NodeInstructionStaticText;

      name: string;

      type: 'escalate_chat';

      description?: string;
    }

    export namespace EscalateChatTool {
      export interface Destination {
        destination: Destination.Destination;

        type: 'webhook';
      }

      export namespace Destination {
        export interface Destination {
          method: 'POST' | 'PUT';

          /**
           * Customer webhook URL for transfer requests and forwarded SMS messages.
           */
          url: string;

          headers?: { [key: string]: string };

          max_retry?: number;

          /**
           * Customer-defined fields nested in args on chat_transfer_requested events, in the
           * same format as custom function parameters. A property with const is sent as that
           * fixed value, with dynamic variables such as {{customer_id}} resolved. Any other
           * property is inferred by the LLM from its description.
           */
          parameters?: Destination.Parameters;

          query_params?: { [key: string]: string };

          timeout_ms?: number;
        }

        export namespace Destination {
          /**
           * Customer-defined fields nested in args on chat_transfer_requested events, in the
           * same format as custom function parameters. A property with const is sent as that
           * fixed value, with dynamic variables such as {{customer_id}} resolved. Any other
           * property is inferred by the LLM from its description.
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
      }

      export interface NodeInstructionPrompt {
        /**
         * The prompt text for the instruction
         */
        text: string;

        /**
         * Type of instruction
         */
        type: 'prompt';
      }

      export interface NodeInstructionStaticText {
        /**
         * The static text for the instruction
         */
        text: string;

        /**
         * Type of instruction
         */
        type: 'static_text';
      }
    }

    export interface EndCallTool {
      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state transitions). Must be consisted of
       * a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64
       * (no space allowed).
       */
      name: string;

      type: 'end_call';

      /**
       * Custom SIP headers sent on the outgoing BYE when ending the call. Header names
       * must start with X- or x-. Supports dynamic variables.
       */
      custom_sip_headers?: { [key: string]: string };

      /**
       * Describes what the tool does, sometimes can also include information about when
       * to call the tool.
       */
      description?: string;

      /**
       * Describes what to say to user when ending the call. Only applicable when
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
       * If true, will speak during execution.
       */
      speak_during_execution?: boolean;
    }

    export interface TransferCallTool {
      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state edges).
       */
      name: string;

      transfer_destination:
        | TransferCallTool.TransferDestinationPredefined
        | TransferCallTool.TransferDestinationInferred;

      transfer_option:
        | TransferCallTool.TransferOptionColdTransfer
        | TransferCallTool.TransferOptionWarmTransfer
        | TransferCallTool.TransferOptionAgenticWarmTransfer;

      type: 'transfer_call';

      /**
       * Custom SIP headers to be added to the call.
       */
      custom_sip_headers?: { [key: string]: string };

      /**
       * Describes what the tool does, sometimes can also include information about when
       * to call the tool.
       */
      description?: string;

      /**
       * Describes what to say to user when transferring the call. Only applicable when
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
       * If true, the e.164 validation will be ignored for the from_number. This can be
       * useful when you want to dial to internal pseudo numbers. This only applies when
       * you are using custom telephony and does not apply when you are using Retell
       * Telephony. If omitted, the default value is false.
       */
      ignore_e164_validation?: boolean;

      /**
       * If true, will speak during execution.
       */
      speak_during_execution?: boolean;
    }

    export namespace TransferCallTool {
      export interface TransferDestinationPredefined {
        /**
         * The number to transfer to in E.164 format or a dynamic variable like
         * {{transfer_number}}.
         */
        number: string;

        /**
         * The type of transfer destination.
         */
        type: 'predefined';

        /**
         * Extension digits to dial after the main number connects. Sent via DTMF. Allow
         * digits, '\*', '#', or a dynamic variable like {{extension}}.
         */
        extension?: string;
      }

      export interface TransferDestinationInferred {
        /**
         * The prompt to be used to help infer the transfer destination. The model will
         * take the global prompt, the call transcript, and this prompt together to deduce
         * the right number to transfer to. Can contain dynamic variables.
         */
        prompt: string;

        /**
         * The type of transfer destination.
         */
        type: 'inferred';
      }

      export interface TransferOptionColdTransfer {
        /**
         * The type of the transfer.
         */
        type: 'cold_transfer';

        /**
         * The mode of the cold transfer. If set to `sip_refer`, will use SIP REFER to
         * transfer the call. If set to `sip_invite`, will use SIP INVITE to transfer the
         * call.
         */
        cold_transfer_mode?: 'sip_refer' | 'sip_invite';

        /**
         * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
         * `custom`. Must reference an audio asset owned by the organization (see
         * create-asset).
         */
        custom_on_hold_music_asset_id?: string;

        /**
         * The music to play while the caller is being transferred. If omitted, preserves
         * the existing transfer audio behavior. Use `custom` together with
         * `custom_on_hold_music_asset_id` to play an uploaded audio asset.
         */
        on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

        /**
         * If set to true, will show transferee (the user, not the AI agent) as caller when
         * transferring. Requires the telephony side to support caller id override. Retell
         * Twilio numbers support this option. This parameter takes effect only when
         * `cold_transfer_mode` is set to `sip_invite`. When using `sip_refer`, this option
         * is not available. Retell Twilio numbers always use user's number as the caller
         * id when using `sip refer` cold transfer mode.
         */
        show_transferee_as_caller?: boolean;

        /**
         * Override the ring duration for this specific transfer, in milliseconds. If not
         * set, falls back to the agent-level `ring_duration_ms`.
         */
        transfer_ring_duration_ms?: number;
      }

      export interface TransferOptionWarmTransfer {
        /**
         * The type of the transfer.
         */
        type: 'warm_transfer';

        /**
         * The time to wait before considering transfer fails.
         */
        agent_detection_timeout_ms?: number;

        /**
         * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
         * `custom`. Must reference an audio asset owned by the organization (see
         * create-asset).
         */
        custom_on_hold_music_asset_id?: string;

        /**
         * Whether to play an audio cue when bridging the call. Defaults to true.
         */
        enable_bridge_audio_cue?: boolean;

        /**
         * IVR navigation option to run when doing human detection. This prompt will guide
         * the AI on how to navigate the IVR system.
         */
        ivr_option?: TransferOptionWarmTransfer.IvrOption;

        /**
         * The music to play while the caller is being transferred. Use `custom` together
         * with `custom_on_hold_music_asset_id` to play an uploaded audio asset.
         */
        on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

        /**
         * If true, skips human detection during the transfer. Defaults to false.
         */
        opt_out_human_detection?: boolean;

        /**
         * If set, when transfer is connected, will say the handoff message only to the
         * agent receiving the transfer. Can leave either a static message or a dynamic one
         * based on prompt. Set to null to disable warm handoff.
         */
        private_handoff_option?:
          | TransferOptionWarmTransfer.WarmTransferPrompt
          | TransferOptionWarmTransfer.WarmTransferStaticMessage;

        /**
         * If set, when transfer is successful, will say the handoff message to both the
         * transferee and the agent receiving the transfer. Can leave either a static
         * message or a dynamic one based on prompt. Set to null to disable warm handoff.
         */
        public_handoff_option?:
          | TransferOptionWarmTransfer.WarmTransferPrompt
          | TransferOptionWarmTransfer.WarmTransferStaticMessage;

        /**
         * If set to true, will show transferee (the user, not the AI agent) as caller when
         * transferring, requires the telephony side to support caller id override. Retell
         * Twilio numbers support this option.
         */
        show_transferee_as_caller?: boolean;

        /**
         * Override the ring duration for this specific transfer, in milliseconds. If not
         * set, falls back to the agent-level `ring_duration_ms`.
         */
        transfer_ring_duration_ms?: number;
      }

      export namespace TransferOptionWarmTransfer {
        /**
         * IVR navigation option to run when doing human detection. This prompt will guide
         * the AI on how to navigate the IVR system.
         */
        export interface IvrOption {
          /**
           * The prompt to be used for warm handoff. Can contain dynamic variables.
           */
          prompt?: string;

          type?: 'prompt';
        }

        export interface WarmTransferPrompt {
          /**
           * The prompt to be used for warm handoff. Can contain dynamic variables.
           */
          prompt?: string;

          type?: 'prompt';
        }

        export interface WarmTransferStaticMessage {
          /**
           * The static message to be used for warm handoff. Can contain dynamic variables.
           */
          message?: string;

          type?: 'static_message';
        }

        export interface WarmTransferPrompt {
          /**
           * The prompt to be used for warm handoff. Can contain dynamic variables.
           */
          prompt?: string;

          type?: 'prompt';
        }

        export interface WarmTransferStaticMessage {
          /**
           * The static message to be used for warm handoff. Can contain dynamic variables.
           */
          message?: string;

          type?: 'static_message';
        }
      }

      export interface TransferOptionAgenticWarmTransfer {
        /**
         * Configuration for agentic warm transfer. Required for agentic warm transfer.
         */
        agentic_transfer_config: TransferOptionAgenticWarmTransfer.AgenticTransferConfig;

        /**
         * The type of the transfer.
         */
        type: 'agentic_warm_transfer';

        /**
         * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
         * `custom`. Must reference an audio asset owned by the organization (see
         * create-asset).
         */
        custom_on_hold_music_asset_id?: string;

        /**
         * Whether to play an audio cue when bridging the call. Defaults to true.
         */
        enable_bridge_audio_cue?: boolean;

        /**
         * The music to play while the caller is being transferred. Use `custom` together
         * with `custom_on_hold_music_asset_id` to play an uploaded audio asset.
         */
        on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

        /**
         * If set, when transfer is successful, will say the handoff message to both the
         * transferee and the agent receiving the transfer. Can leave either a static
         * message or a dynamic one based on prompt. Set to null to disable warm handoff.
         */
        public_handoff_option?:
          | TransferOptionAgenticWarmTransfer.WarmTransferPrompt
          | TransferOptionAgenticWarmTransfer.WarmTransferStaticMessage;

        /**
         * If set to true, will show transferee (the user, not the AI agent) as caller when
         * transferring, requires the telephony side to support caller id override. Retell
         * Twilio numbers support this option.
         */
        show_transferee_as_caller?: boolean;

        /**
         * Override the ring duration for this specific transfer, in milliseconds. If not
         * set, falls back to the agent-level `ring_duration_ms`.
         */
        transfer_ring_duration_ms?: number;
      }

      export namespace TransferOptionAgenticWarmTransfer {
        /**
         * Configuration for agentic warm transfer. Required for agentic warm transfer.
         */
        export interface AgenticTransferConfig {
          /**
           * The action to take when the transfer agent times out without making a decision.
           * Defaults to cancel_transfer.
           */
          action_on_timeout?: 'bridge_transfer' | 'cancel_transfer';

          /**
           * The agent that will mediate the transfer decision.
           */
          transfer_agent?: AgenticTransferConfig.TransferAgent;

          /**
           * The maximum time to wait for the transfer agent to make a decision, in
           * milliseconds. Defaults to 30000 (30 seconds).
           */
          transfer_timeout_ms?: number;
        }

        export namespace AgenticTransferConfig {
          /**
           * The agent that will mediate the transfer decision.
           */
          export interface TransferAgent {
            /**
             * The agent ID of the transfer agent. This agent must have isTransferAgent set to
             * true and should use bridge_transfer and cancel_transfer tools (for Retell LLM)
             * or BridgeTransferNode and CancelTransferNode (for Conversation Flow).
             */
            agent_id: string;

            /**
             * The version of the transfer agent to use.
             */
            agent_version: string | number;
          }
        }

        export interface WarmTransferPrompt {
          /**
           * The prompt to be used for warm handoff. Can contain dynamic variables.
           */
          prompt?: string;

          type?: 'prompt';
        }

        export interface WarmTransferStaticMessage {
          /**
           * The static message to be used for warm handoff. Can contain dynamic variables.
           */
          message?: string;

          type?: 'static_message';
        }
      }
    }

    export interface AgentSwapTool {
      /**
       * The id of the agent to swap to, or a dynamic variable like {{target_agent_id}}.
       */
      agent_id: string;

      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state edges).
       */
      name: string;

      /**
       * Post call analysis setting for the agent swap.
       */
      post_call_analysis_setting: 'both_agents' | 'only_destination_agent';

      type: 'agent_swap';

      /**
       * The version of the agent to swap to. If not specified, will use the latest
       * version.
       */
      agent_version?: string | number;

      /**
       * Describes what the tool does, sometimes can also include information about when
       * to call the tool.
       */
      description?: string;

      /**
       * The message for the agent to speak when executing agent swap.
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
       * If true, keep the current language when swapping agents. Defaults to false.
       */
      keep_current_language?: boolean;

      /**
       * If true, keep the current voice and ambient sound settings when swapping agents.
       * Otherwise, use the destination agent's voice and ambient sound settings.
       * Defaults to false.
       */
      keep_current_voice?: boolean;

      speak_during_execution?: boolean;

      /**
       * If true, restart the max call duration timer at the swap using the destination
       * agent's max_call_duration_ms, capped so the whole call never exceeds 2 hours.
       * Otherwise, the timer already running is left unchanged. Voice calls only.
       * Defaults to false.
       */
      use_swap_agent_max_duration?: boolean;

      /**
       * Webhook setting for the agent swap, defaults to only source.
       */
      webhook_setting?: 'both_agents' | 'only_destination_agent' | 'only_source_agent';
    }

    export interface PressDigitTool {
      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state transitions). Must be consisted of
       * a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64
       * (no space allowed).
       */
      name: string;

      type: 'press_digit';

      /**
       * Delay in milliseconds before pressing the digit, because a lot of IVR systems
       * speak very slowly, and a delay can make sure the agent hears the full menu.
       * Default to 1000 ms (1s). Valid range is 0 to 5000 ms (inclusive).
       */
      delay_ms?: number;

      /**
       * Describes what the tool does, sometimes can also include information about when
       * to call the tool.
       */
      description?: string;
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

    export interface ExtractDynamicVariableTool {
      /**
       * Describes what the tool does, sometimes can also include information about when
       * to call the tool.
       */
      description: string;

      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state edges). Must be consisted of a-z, A-Z,
       * 0-9, or contain underscores and dashes, with a maximum length of 64 (no space
       * allowed).
       */
      name: string;

      type: 'extract_dynamic_variable';

      /**
       * The variables to be extracted.
       */
      variables: Array<
        | ExtractDynamicVariableTool.StringAnalysisData
        | ExtractDynamicVariableTool.EnumAnalysisData
        | ExtractDynamicVariableTool.BooleanAnalysisData
        | ExtractDynamicVariableTool.NumberAnalysisData
      >;

      /**
       * If true, play a typing sound on the agent audio track while this tool is
       * executing.
       */
      enable_typing_sound?: boolean;
    }

    export namespace ExtractDynamicVariableTool {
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
    }

    export interface BridgeTransferTool {
      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state transitions). Must be consisted of
       * a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64
       * (no space allowed).
       */
      name: string;

      type: 'bridge_transfer';

      /**
       * Describes what the tool does. This tool is only available to transfer agents
       * (agents with isTransferAgent set to true) in agentic warm transfer mode. When
       * invoked, it bridges the original caller to the transfer target and ends the
       * transfer agent call.
       */
      description?: string;

      /**
       * Describes what to say to user when bridging the transfer. Only applicable when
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
       * If true, will speak during execution.
       */
      speak_during_execution?: boolean;
    }

    export interface CancelTransferTool {
      /**
       * Name of the tool. Must be unique within all tools available to LLM at any given
       * time (general tools + state tools + state transitions). Must be consisted of
       * a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64
       * (no space allowed).
       */
      name: string;

      type: 'cancel_transfer';

      /**
       * Describes what the tool does. This tool is only available to transfer agents
       * (agents with isTransferAgent set to true) in agentic warm transfer mode. When
       * invoked, it cancels the transfer, returns the original caller to the main agent,
       * and ends the transfer agent call.
       */
      description?: string;

      /**
       * Describes what to say to user when cancelling the transfer. Only applicable when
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
       * If true, will speak during execution.
       */
      speak_during_execution?: boolean;
    }

    export interface McpTool {
      /**
       * Description of the MCP tool.
       */
      description: string;

      /**
       * Name of the MCP tool.
       */
      name: string;

      type: 'mcp';

      /**
       * If true, play a typing sound on the agent audio track while this MCP tool is
       * executing.
       */
      enable_typing_sound?: boolean;

      /**
       * The description for the sentence agent say during execution. Only applicable
       * when speak_during_execution is true. Can write what to say or even provide
       * examples. The default is "The message you will say to callee when calling this
       * tool. Make sure it fits into the conversation smoothly.".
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
       * The input schema of the MCP tool.
       */
      input_schema?: { [key: string]: string };

      /**
       * Unique id of the MCP.
       */
      mcp_id?: string;

      /**
       * Response variables to add to dynamic variables, key is the variable name, value
       * is the path to the variable in the response
       */
      response_variables?: { [key: string]: string };

      /**
       * Determines whether the agent would call LLM another time and speak when the
       * result of function is obtained. Usually this needs to get turned on so user can
       * get update for the function call.
       */
      speak_after_execution?: boolean;

      /**
       * Determines whether the agent would say sentence like "One moment, let me check
       * that." when executing the function. Recommend to turn on if your function call
       * takes over 1s (including network) to complete, so that your agent remains
       * responsive.
       */
      speak_during_execution?: boolean;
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
  }

  export interface EndNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Type of the node
     */
    type: 'end';

    /**
     * Custom SIP headers sent on the outgoing BYE when ending the call. Header names
     * must start with X- or x-. Supports dynamic variables.
     */
    custom_sip_headers?: { [key: string]: string };

    /**
     * Position for frontend display
     */
    display_position?: EndNode.DisplayPosition;

    global_node_setting?: EndNode.GlobalNodeSetting;

    /**
     * What to say when ending the call, only used when speak during execution
     */
    instruction?: EndNode.NodeInstructionPrompt | EndNode.NodeInstructionStaticText;

    /**
     * Overrides the agent's interruption sensitivity while this node is active. Set to
     * 0 to prevent speech interruptions. Omit or set to null to inherit the agent
     * setting. Not applied in Flex Mode.
     */
    interruption_sensitivity?: number | null;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: EndNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;
  }

  export namespace EndNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface FunctionNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Tool ID for function nodes
     */
    tool_id: string;

    /**
     * Tool type for function nodes
     */
    tool_type: 'local' | 'shared';

    /**
     * Type of the node
     */
    type: 'function';

    /**
     * Whether to wait for tool result
     */
    wait_for_result: boolean;

    /**
     * Position for frontend display
     */
    display_position?: FunctionNode.DisplayPosition;

    edges?: Array<FunctionNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: FunctionNode.ElseEdge;

    /**
     * If true, play a typing sound while this function executes.
     */
    enable_typing_sound?: boolean;

    finetune_transition_examples?: Array<FunctionNode.FinetuneTransitionExample>;

    global_node_setting?: FunctionNode.GlobalNodeSetting;

    instruction?: FunctionNode.NodeInstructionPrompt | FunctionNode.NodeInstructionStaticText;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: FunctionNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * During voice calls, finish speaking before starting this function. If the caller
     * interrupts the speech, start the function when playback stops. Cannot be enabled
     * with speak_during_execution. Ignored for chat and pre/post-session tools.
     */
    speak_before_execution?: boolean;

    /**
     * Whether to speak during tool execution
     */
    speak_during_execution?: boolean;
  }

  export namespace FunctionNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface CodeNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * JavaScript code to execute in the sandbox.
     */
    code: string;

    /**
     * Type of the node
     */
    type: 'code';

    /**
     * Whether to wait for code execution result
     */
    wait_for_result: boolean;

    /**
     * Position for frontend display
     */
    display_position?: CodeNode.DisplayPosition;

    edges?: Array<CodeNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: CodeNode.ElseEdge;

    /**
     * If true, play a typing sound while code executes.
     */
    enable_typing_sound?: boolean;

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    finetune_transition_examples?: Array<CodeNode.FinetuneTransitionExample>;

    global_node_setting?: CodeNode.GlobalNodeSetting;

    instruction?: CodeNode.NodeInstructionPrompt | CodeNode.NodeInstructionStaticText;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: CodeNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * A mapping of variable names to JSON paths in the code execution result. These
     * mapped values will be extracted and added as dynamic variables.
     */
    response_variables?: { [key: string]: string };

    /**
     * Whether to speak during code execution
     */
    speak_during_execution?: boolean;

    /**
     * The maximum time in milliseconds the code can run before it's considered
     * timeout. Defaults to 30,000 ms (30 s).
     */
    timeout_ms?: number;
  }

  export namespace CodeNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface EscalateChatNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    destination: EscalateChatNode.Destination;

    edge: EscalateChatNode.Edge;

    /**
     * The last message the AI agent sends to the end user after a successful
     * escalation.
     */
    handoff_message: EscalateChatNode.NodeInstructionPrompt | EscalateChatNode.NodeInstructionStaticText;

    type: 'escalate_chat';

    /**
     * Position for frontend display
     */
    display_position?: EscalateChatNode.DisplayPosition;

    global_node_setting?: EscalateChatNode.GlobalNodeSetting;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: EscalateChatNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;
  }

  export namespace EscalateChatNode {
    export interface Destination {
      destination: Destination.Destination;

      type: 'webhook';
    }

    export namespace Destination {
      export interface Destination {
        method: 'POST' | 'PUT';

        /**
         * Customer webhook URL for transfer requests and forwarded SMS messages.
         */
        url: string;

        headers?: { [key: string]: string };

        max_retry?: number;

        /**
         * Customer-defined fields nested in args on chat_transfer_requested events, in the
         * same format as custom function parameters. A property with const is sent as that
         * fixed value, with dynamic variables such as {{customer_id}} resolved. Any other
         * property is inferred by the LLM from its description.
         */
        parameters?: Destination.Parameters;

        query_params?: { [key: string]: string };

        timeout_ms?: number;
      }

      export namespace Destination {
        /**
         * Customer-defined fields nested in args on chat_transfer_requested events, in the
         * same format as custom function parameters. A property with const is sent as that
         * fixed value, with dynamic variables such as {{customer_id}} resolved. Any other
         * property is inferred by the LLM from its description.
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
    }

    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition | Edge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        prompt?: 'Escalation failed';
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
        prompt: 'Escalation failed';

        type: 'prompt';
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface TransferCallNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Transition followed by a transfer_call or agent_swap node when the transfer
     * fails. Evaluated after the transfer attempt finishes.
     */
    edge: TransferCallNode.Edge;

    transfer_destination:
      | TransferCallNode.TransferDestinationPredefined
      | TransferCallNode.TransferDestinationInferred;

    transfer_option:
      | TransferCallNode.TransferOptionColdTransfer
      | TransferCallNode.TransferOptionWarmTransfer
      | TransferCallNode.TransferOptionAgenticWarmTransfer;

    /**
     * Type of the node
     */
    type: 'transfer_call';

    /**
     * Custom SIP headers for transfer calls
     */
    custom_sip_headers?: { [key: string]: string };

    /**
     * Position for frontend display
     */
    display_position?: TransferCallNode.DisplayPosition;

    global_node_setting?: TransferCallNode.GlobalNodeSetting;

    /**
     * If true, the e.164 validation will be ignored for the from_number. This can be
     * useful when you want to dial to internal pseudo numbers. This only applies when
     * you are using custom telephony and does not apply when you are using Retell
     * Telephony. If omitted, the default value is false.
     */
    ignore_e164_validation?: boolean;

    /**
     * What to say when transferring the call, only used when speak during execution
     */
    instruction?: TransferCallNode.NodeInstructionPrompt | TransferCallNode.NodeInstructionStaticText;

    /**
     * Overrides interruption sensitivity for this node's speech before the transfer
     * starts. Set to 0 to prevent speech interruptions. Omit or set to null to inherit
     * the agent setting. Does not change interruption or cancellation during transfer.
     * Not applied in Flex Mode.
     */
    interruption_sensitivity?: number | null;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: TransferCallNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;

    /**
     * Overrides voice speed for this node's speech and warm-transfer handoff messages.
     * Omit or set to null to inherit the agent setting. A configured transfer agent
     * keeps its own settings. Not applied in Flex Mode.
     */
    voice_speed?: number | null;
  }

  export namespace TransferCallNode {
    /**
     * Transition followed by a transfer_call or agent_swap node when the transfer
     * fails. Evaluated after the transfer attempt finishes.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition | Edge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Transfer failed" for transfer failed edge
         */
        prompt?: 'Transfer failed';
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
        /**
         * Must be "Transfer failed" for transfer failed edge
         */
        prompt: 'Transfer failed';

        type: 'prompt';
      }
    }

    export interface TransferDestinationPredefined {
      /**
       * The number to transfer to in E.164 format or a dynamic variable like
       * {{transfer_number}}.
       */
      number: string;

      /**
       * The type of transfer destination.
       */
      type: 'predefined';

      /**
       * Extension digits to dial after the main number connects. Sent via DTMF. Allow
       * digits, '\*', '#', or a dynamic variable like {{extension}}.
       */
      extension?: string;
    }

    export interface TransferDestinationInferred {
      /**
       * The prompt to be used to help infer the transfer destination. The model will
       * take the global prompt, the call transcript, and this prompt together to deduce
       * the right number to transfer to. Can contain dynamic variables.
       */
      prompt: string;

      /**
       * The type of transfer destination.
       */
      type: 'inferred';
    }

    export interface TransferOptionColdTransfer {
      /**
       * The type of the transfer.
       */
      type: 'cold_transfer';

      /**
       * The mode of the cold transfer. If set to `sip_refer`, will use SIP REFER to
       * transfer the call. If set to `sip_invite`, will use SIP INVITE to transfer the
       * call.
       */
      cold_transfer_mode?: 'sip_refer' | 'sip_invite';

      /**
       * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
       * `custom`. Must reference an audio asset owned by the organization (see
       * create-asset).
       */
      custom_on_hold_music_asset_id?: string;

      /**
       * The music to play while the caller is being transferred. If omitted, preserves
       * the existing transfer audio behavior. Use `custom` together with
       * `custom_on_hold_music_asset_id` to play an uploaded audio asset.
       */
      on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

      /**
       * If set to true, will show transferee (the user, not the AI agent) as caller when
       * transferring. Requires the telephony side to support caller id override. Retell
       * Twilio numbers support this option. This parameter takes effect only when
       * `cold_transfer_mode` is set to `sip_invite`. When using `sip_refer`, this option
       * is not available. Retell Twilio numbers always use user's number as the caller
       * id when using `sip refer` cold transfer mode.
       */
      show_transferee_as_caller?: boolean;

      /**
       * Override the ring duration for this specific transfer, in milliseconds. If not
       * set, falls back to the agent-level `ring_duration_ms`.
       */
      transfer_ring_duration_ms?: number;
    }

    export interface TransferOptionWarmTransfer {
      /**
       * The type of the transfer.
       */
      type: 'warm_transfer';

      /**
       * The time to wait before considering transfer fails.
       */
      agent_detection_timeout_ms?: number;

      /**
       * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
       * `custom`. Must reference an audio asset owned by the organization (see
       * create-asset).
       */
      custom_on_hold_music_asset_id?: string;

      /**
       * Whether to play an audio cue when bridging the call. Defaults to true.
       */
      enable_bridge_audio_cue?: boolean;

      /**
       * IVR navigation option to run when doing human detection. This prompt will guide
       * the AI on how to navigate the IVR system.
       */
      ivr_option?: TransferOptionWarmTransfer.IvrOption;

      /**
       * The music to play while the caller is being transferred. Use `custom` together
       * with `custom_on_hold_music_asset_id` to play an uploaded audio asset.
       */
      on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

      /**
       * If true, skips human detection during the transfer. Defaults to false.
       */
      opt_out_human_detection?: boolean;

      /**
       * If set, when transfer is connected, will say the handoff message only to the
       * agent receiving the transfer. Can leave either a static message or a dynamic one
       * based on prompt. Set to null to disable warm handoff.
       */
      private_handoff_option?:
        | TransferOptionWarmTransfer.WarmTransferPrompt
        | TransferOptionWarmTransfer.WarmTransferStaticMessage;

      /**
       * If set, when transfer is successful, will say the handoff message to both the
       * transferee and the agent receiving the transfer. Can leave either a static
       * message or a dynamic one based on prompt. Set to null to disable warm handoff.
       */
      public_handoff_option?:
        | TransferOptionWarmTransfer.WarmTransferPrompt
        | TransferOptionWarmTransfer.WarmTransferStaticMessage;

      /**
       * If set to true, will show transferee (the user, not the AI agent) as caller when
       * transferring, requires the telephony side to support caller id override. Retell
       * Twilio numbers support this option.
       */
      show_transferee_as_caller?: boolean;

      /**
       * Override the ring duration for this specific transfer, in milliseconds. If not
       * set, falls back to the agent-level `ring_duration_ms`.
       */
      transfer_ring_duration_ms?: number;
    }

    export namespace TransferOptionWarmTransfer {
      /**
       * IVR navigation option to run when doing human detection. This prompt will guide
       * the AI on how to navigate the IVR system.
       */
      export interface IvrOption {
        /**
         * The prompt to be used for warm handoff. Can contain dynamic variables.
         */
        prompt?: string;

        type?: 'prompt';
      }

      export interface WarmTransferPrompt {
        /**
         * The prompt to be used for warm handoff. Can contain dynamic variables.
         */
        prompt?: string;

        type?: 'prompt';
      }

      export interface WarmTransferStaticMessage {
        /**
         * The static message to be used for warm handoff. Can contain dynamic variables.
         */
        message?: string;

        type?: 'static_message';
      }

      export interface WarmTransferPrompt {
        /**
         * The prompt to be used for warm handoff. Can contain dynamic variables.
         */
        prompt?: string;

        type?: 'prompt';
      }

      export interface WarmTransferStaticMessage {
        /**
         * The static message to be used for warm handoff. Can contain dynamic variables.
         */
        message?: string;

        type?: 'static_message';
      }
    }

    export interface TransferOptionAgenticWarmTransfer {
      /**
       * Configuration for agentic warm transfer. Required for agentic warm transfer.
       */
      agentic_transfer_config: TransferOptionAgenticWarmTransfer.AgenticTransferConfig;

      /**
       * The type of the transfer.
       */
      type: 'agentic_warm_transfer';

      /**
       * Asset ID of the uploaded hold music to play. Required when `on_hold_music` is
       * `custom`. Must reference an audio asset owned by the organization (see
       * create-asset).
       */
      custom_on_hold_music_asset_id?: string;

      /**
       * Whether to play an audio cue when bridging the call. Defaults to true.
       */
      enable_bridge_audio_cue?: boolean;

      /**
       * The music to play while the caller is being transferred. Use `custom` together
       * with `custom_on_hold_music_asset_id` to play an uploaded audio asset.
       */
      on_hold_music?: 'none' | 'relaxing_sound' | 'uplifting_beats' | 'ringtone' | 'custom';

      /**
       * If set, when transfer is successful, will say the handoff message to both the
       * transferee and the agent receiving the transfer. Can leave either a static
       * message or a dynamic one based on prompt. Set to null to disable warm handoff.
       */
      public_handoff_option?:
        | TransferOptionAgenticWarmTransfer.WarmTransferPrompt
        | TransferOptionAgenticWarmTransfer.WarmTransferStaticMessage;

      /**
       * If set to true, will show transferee (the user, not the AI agent) as caller when
       * transferring, requires the telephony side to support caller id override. Retell
       * Twilio numbers support this option.
       */
      show_transferee_as_caller?: boolean;

      /**
       * Override the ring duration for this specific transfer, in milliseconds. If not
       * set, falls back to the agent-level `ring_duration_ms`.
       */
      transfer_ring_duration_ms?: number;
    }

    export namespace TransferOptionAgenticWarmTransfer {
      /**
       * Configuration for agentic warm transfer. Required for agentic warm transfer.
       */
      export interface AgenticTransferConfig {
        /**
         * The action to take when the transfer agent times out without making a decision.
         * Defaults to cancel_transfer.
         */
        action_on_timeout?: 'bridge_transfer' | 'cancel_transfer';

        /**
         * The agent that will mediate the transfer decision.
         */
        transfer_agent?: AgenticTransferConfig.TransferAgent;

        /**
         * The maximum time to wait for the transfer agent to make a decision, in
         * milliseconds. Defaults to 30000 (30 seconds).
         */
        transfer_timeout_ms?: number;
      }

      export namespace AgenticTransferConfig {
        /**
         * The agent that will mediate the transfer decision.
         */
        export interface TransferAgent {
          /**
           * The agent ID of the transfer agent. This agent must have isTransferAgent set to
           * true and should use bridge_transfer and cancel_transfer tools (for Retell LLM)
           * or BridgeTransferNode and CancelTransferNode (for Conversation Flow).
           */
          agent_id: string;

          /**
           * The version of the transfer agent to use.
           */
          agent_version: string | number;
        }
      }

      export interface WarmTransferPrompt {
        /**
         * The prompt to be used for warm handoff. Can contain dynamic variables.
         */
        prompt?: string;

        type?: 'prompt';
      }

      export interface WarmTransferStaticMessage {
        /**
         * The static message to be used for warm handoff. Can contain dynamic variables.
         */
        message?: string;

        type?: 'static_message';
      }
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface PressDigitNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    instruction: PressDigitNode.Instruction;

    /**
     * Type of the node
     */
    type: 'press_digit';

    /**
     * Delay in milliseconds before pressing the digit
     */
    delay_ms?: number;

    /**
     * Position for frontend display
     */
    display_position?: PressDigitNode.DisplayPosition;

    edges?: Array<PressDigitNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: PressDigitNode.ElseEdge;

    finetune_transition_examples?: Array<PressDigitNode.FinetuneTransitionExample>;

    global_node_setting?: PressDigitNode.GlobalNodeSetting;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: PressDigitNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;
  }

  export namespace PressDigitNode {
    export interface Instruction {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface BranchNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge: BranchNode.ElseEdge;

    /**
     * Type of the node
     */
    type: 'branch';

    /**
     * Position for frontend display
     */
    display_position?: BranchNode.DisplayPosition;

    edges?: Array<BranchNode.Edge>;

    finetune_transition_examples?: Array<BranchNode.FinetuneTransitionExample>;

    global_node_setting?: BranchNode.GlobalNodeSetting;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: BranchNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;
  }

  export namespace BranchNode {
    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface SMSNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Transition followed by an SMS node when generating the message content or
     * sending the message fails.
     */
    failed_edge: SMSNode.FailedEdge;

    instruction:
      | SMSNode.NodeInstructionPrompt
      | SMSNode.NodeInstructionStaticText
      | SMSNode.SMSInstructionTemplate;

    /**
     * Transition followed by an SMS node after the send operation reports success.
     */
    success_edge: SMSNode.SuccessEdge;

    /**
     * Type of the node
     */
    type: 'sms';

    /**
     * Position for frontend display
     */
    display_position?: SMSNode.DisplayPosition;

    global_node_setting?: SMSNode.GlobalNodeSetting;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: SMSNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * SMS destination number configuration. If omitted, the message is sent to the
     * customer number on the call.
     */
    sms_destination?: SMSNode.DestinationCustomerNumber | SMSNode.DestinationPhoneNumber | unknown;

    /**
     * SMS sender number configuration. If omitted, the message is sent from the
     * agent's phone number.
     */
    sms_sender?: SMSNode.SenderCurrentNumber | SMSNode.SenderRetellLongCode | unknown;
  }

  export namespace SMSNode {
    /**
     * Transition followed by an SMS node when generating the message content or
     * sending the message fails.
     */
    export interface FailedEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | FailedEdge.PromptCondition
        | FailedEdge.EquationCondition
        | FailedEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace FailedEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Failed to send" for SMS failed edge
         */
        prompt?: 'Failed to send';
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
        /**
         * Must be "Failed to send" for SMS failed edge
         */
        prompt: 'Failed to send';

        type: 'prompt';
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    export interface SMSInstructionTemplate {
      /**
       * The template to use for the instruction. "info_collection" sends a predefined
       * message requesting information from the user.
       */
      template: 'info_collection';

      /**
       * Type of instruction
       */
      type: 'template';
    }

    /**
     * Transition followed by an SMS node after the send operation reports success.
     */
    export interface SuccessEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition:
        | SuccessEdge.PromptCondition
        | SuccessEdge.EquationCondition
        | SuccessEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace SuccessEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Sent successfully" for SMS success edge
         */
        prompt?: 'Sent successfully';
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
        /**
         * Must be "Sent successfully" for SMS success edge
         */
        prompt: 'Sent successfully';

        type: 'prompt';
      }
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface ExtractDynamicVariablesNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Type of the node
     */
    type: 'extract_dynamic_variables';

    variables: Array<
      | ExtractDynamicVariablesNode.StringAnalysisData
      | ExtractDynamicVariablesNode.EnumAnalysisData
      | ExtractDynamicVariablesNode.BooleanAnalysisData
      | ExtractDynamicVariablesNode.NumberAnalysisData
    >;

    /**
     * Position for frontend display
     */
    display_position?: ExtractDynamicVariablesNode.DisplayPosition;

    edges?: Array<ExtractDynamicVariablesNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: ExtractDynamicVariablesNode.ElseEdge;

    /**
     * If true, play a typing sound while this extract step executes.
     */
    enable_typing_sound?: boolean;

    finetune_transition_examples?: Array<ExtractDynamicVariablesNode.FinetuneTransitionExample>;

    global_node_setting?: ExtractDynamicVariablesNode.GlobalNodeSetting;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: ExtractDynamicVariablesNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;
  }

  export namespace ExtractDynamicVariablesNode {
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
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface AgentSwapNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * The ID of the agent to swap to, or a dynamic variable like {{target_agent_id}}.
     */
    agent_id: string;

    /**
     * Edge to transition to if agent swap fails
     */
    edge: AgentSwapNode.Edge;

    /**
     * Post call analysis setting for the agent swap
     */
    post_call_analysis_setting: 'both_agents' | 'only_destination_agent';

    /**
     * Type of the node
     */
    type: 'agent_swap';

    /**
     * The version of the agent to swap to. If not specified, will use the latest
     * version
     */
    agent_version?: string | number;

    /**
     * Position for frontend display
     */
    display_position?: AgentSwapNode.DisplayPosition;

    global_node_setting?: AgentSwapNode.GlobalNodeSetting;

    /**
     * What to say when swapping agents, only used when speak during execution
     */
    instruction?: AgentSwapNode.NodeInstructionPrompt | AgentSwapNode.NodeInstructionStaticText;

    /**
     * If true, keep the current language when swapping agents. Defaults to false.
     */
    keep_current_language?: boolean;

    /**
     * If true, keep the current voice and ambient sound settings when swapping agents.
     * Otherwise, use the destination agent's voice and ambient sound settings.
     * Defaults to false.
     */
    keep_current_voice?: boolean;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: AgentSwapNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;

    /**
     * If true, restart the max call duration timer at the swap using the destination
     * agent's max_call_duration_ms, capped so the whole call never exceeds 2 hours.
     * Otherwise, the timer already running is left unchanged. Voice calls only.
     * Defaults to false.
     */
    use_swap_agent_max_duration?: boolean;

    /**
     * Webhook setting for the agent swap, defaults to only source.
     */
    webhook_setting?: 'both_agents' | 'only_destination_agent' | 'only_source_agent';
  }

  export namespace AgentSwapNode {
    /**
     * Edge to transition to if agent swap fails
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition | Edge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Transfer failed" for transfer failed edge
         */
        prompt?: 'Transfer failed';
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
        /**
         * Must be "Transfer failed" for transfer failed edge
         */
        prompt: 'Transfer failed';

        type: 'prompt';
      }
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface McpNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Unique ID of the MCP server
     */
    mcp_id: string;

    /**
     * Name of the MCP tool to call
     */
    mcp_tool_name: string;

    /**
     * Type of the node
     */
    type: 'mcp';

    /**
     * If true, will wait for result before transitioning to next node
     */
    wait_for_result: boolean;

    /**
     * Position for frontend display
     */
    display_position?: McpNode.DisplayPosition;

    edges?: Array<McpNode.Edge>;

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    else_edge?: McpNode.ElseEdge;

    /**
     * If true, play a typing sound while MCP tool executes.
     */
    enable_typing_sound?: boolean;

    /**
     * Dynamic variable to store execution status as "success" or "failure". Tools
     * skipped by conditions or dependencies leave it unchanged.
     */
    execution_status_variable?: string;

    finetune_transition_examples?: Array<McpNode.FinetuneTransitionExample>;

    global_node_setting?: McpNode.GlobalNodeSetting;

    /**
     * What to say when calling the function, only used when speak during execution
     */
    instruction?: McpNode.NodeInstructionPrompt | McpNode.NodeInstructionStaticText;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: McpNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * Response variables to add to dynamic variables, key is the variable name, value
     * is the path to the variable in the response
     */
    response_variables?: { [key: string]: string };

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;
  }

  export namespace McpNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    /**
     * Fallback transition used when no conditional edge or global-node condition
     * matches. Evaluated at the same point as the node's conditional edges; for
     * conversation and subagent nodes, an unmatched user response follows this edge.
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface ComponentNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * The reference ID of the component
     */
    component_id: string;

    /**
     * Type of component:
     *
     * - local: stored in conversation flow's components array
     * - shared: stored in stand-alone conversation-flow-component table
     */
    component_type: 'local' | 'shared';

    /**
     * Default edge when no other conditions are met
     */
    else_edge: ComponentNode.ElseEdge;

    /**
     * Type of the node
     */
    type: 'component';

    /**
     * Position for frontend display
     */
    display_position?: ComponentNode.DisplayPosition;

    /**
     * Array of edges for conditional transitions
     */
    edges?: Array<ComponentNode.Edge>;

    finetune_transition_examples?: Array<ComponentNode.FinetuneTransitionExample>;

    global_node_setting?: ComponentNode.GlobalNodeSetting;

    /**
     * Optional name for display purposes
     */
    name?: string;
  }

  export namespace ComponentNode {
    /**
     * Default edge when no other conditions are met
     */
    export interface ElseEdge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: ElseEdge.PromptCondition | ElseEdge.EquationCondition | ElseEdge.UnionMember2;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace ElseEdge {
      export interface PromptCondition {
        /**
         * Prompt condition text
         */
        prompt: string;

        type: 'prompt';
      }

      export interface EquationCondition {
        equations: Array<EquationCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation';

        /**
         * Must be "Else" for else edge
         */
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
        /**
         * Must be "Else" for else edge
         */
        prompt: 'Else';

        type: 'prompt';
      }
    }

    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * A connection between conversation-flow nodes. When used in a node's edges array,
     * transitions when its condition matches. Equation conditions compare dynamic
     * variables and are checked in array order; the first match wins. If no equation
     * matches, the LLM evaluates prompt conditions against the conversation and
     * selects a matching transition, if any.
     */
    export interface Edge {
      /**
       * Unique identifier for the edge
       */
      id: string;

      transition_condition: Edge.PromptCondition | Edge.EquationCondition;

      /**
       * ID of the destination node
       */
      destination_node_id?: string;
    }

    export namespace Edge {
      export interface PromptCondition {
        /**
         * Prompt condition text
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
    }

    export interface FinetuneTransitionExample {
      /**
       * Unique identifier for the example
       */
      id: string;

      /**
       * The example transcript to finetune how the node should transition.
       */
      transcript: Array<
        | FinetuneTransitionExample.UnionMember0
        | FinetuneTransitionExample.UnionMember1
        | FinetuneTransitionExample.UnionMember2
      >;

      /**
       * Optional destination node ID
       */
      destination_node_id?: string;
    }

    export namespace FinetuneTransitionExample {
      export interface UnionMember0 {
        content: string;

        role: 'agent' | 'user';
      }

      export interface UnionMember1 {
        arguments: string;

        name: string;

        role: 'tool_call_invocation';

        tool_call_id: string;
      }

      export interface UnionMember2 {
        content: string;

        role: 'tool_call_result';

        tool_call_id: string;
      }
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }
  }

  export interface BridgeTransferNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Type of the node - initiates a warm transfer by bridging the call
     */
    type: 'bridge_transfer';

    /**
     * Position for frontend display
     */
    display_position?: BridgeTransferNode.DisplayPosition;

    global_node_setting?: BridgeTransferNode.GlobalNodeSetting;

    /**
     * Describes what to say to user when bridging the transfer. Only applicable when
     * speak_during_execution is true.
     */
    instruction?: BridgeTransferNode.NodeInstructionPrompt | BridgeTransferNode.NodeInstructionStaticText;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: BridgeTransferNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;
  }

  export namespace BridgeTransferNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface CancelTransferNode {
    /**
     * Unique identifier for the node
     */
    id: string;

    /**
     * Type of the node - cancels the warm transfer and ends the transfer agent call
     */
    type: 'cancel_transfer';

    /**
     * Position for frontend display
     */
    display_position?: CancelTransferNode.DisplayPosition;

    global_node_setting?: CancelTransferNode.GlobalNodeSetting;

    /**
     * Describes what to say to user when cancelling the transfer. Only applicable when
     * speak_during_execution is true.
     */
    instruction?: CancelTransferNode.NodeInstructionPrompt | CancelTransferNode.NodeInstructionStaticText;

    /**
     * Model override for this node. Only cascading flows use it.
     */
    model_config?: CancelTransferNode.NodeModelConfig | unknown;

    /**
     * Optional name for display purposes
     */
    name?: string;

    /**
     * If true, will speak during execution
     */
    speak_during_execution?: boolean;
  }

  export namespace CancelTransferNode {
    /**
     * Position for frontend display
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    export interface GlobalNodeSetting {
      /**
       * Condition for global node activation. A string is a prompt condition and cannot
       * be empty. Also accepts typed PromptCondition, EquationCondition, or
       * EquationPromptCondition objects.
       */
      condition:
        | string
        | GlobalNodeSetting.PromptCondition
        | GlobalNodeSetting.EquationCondition
        | GlobalNodeSetting.EquationPromptCondition;

      /**
       * The same global node won't be triggered again within the next N node
       * transitions.
       */
      cool_down?: number;

      /**
       * The conditions for global node go back. There would be no destination_node_id
       * for these edges.
       */
      go_back_conditions?: Array<GlobalNodeSetting.GoBackCondition>;

      /**
       * Don't transition to this node
       */
      negative_finetune_examples?: Array<GlobalNodeSetting.NegativeFinetuneExample>;

      /**
       * Transition to this node
       */
      positive_finetune_examples?: Array<GlobalNodeSetting.PositiveFinetuneExample>;
    }

    export namespace GlobalNodeSetting {
      export interface PromptCondition {
        /**
         * Prompt condition text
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

      export interface EquationPromptCondition {
        equations: Array<EquationPromptCondition.Equation>;

        operator: '||' | '&&';

        type: 'equation_prompt';

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        prompt_condition?: EquationPromptCondition.PromptCondition;
      }

      export namespace EquationPromptCondition {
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

        /**
         * Optional prompt combined with the equations by operator. Omit to evaluate only
         * equations. With no equations, only the prompt is evaluated. Deterministic
         * matches take priority; otherwise the prompt uses normal prompt transition
         * timing.
         */
        export interface PromptCondition {
          /**
           * Prompt condition text
           */
          prompt: string;

          type: 'prompt';
        }
      }

      /**
       * A connection between conversation-flow nodes. When used in a node's edges array,
       * transitions when its condition matches. Equation conditions compare dynamic
       * variables and are checked in array order; the first match wins. If no equation
       * matches, the LLM evaluates prompt conditions against the conversation and
       * selects a matching transition, if any.
       */
      export interface GoBackCondition {
        /**
         * Unique identifier for the edge
         */
        id: string;

        transition_condition: GoBackCondition.PromptCondition | GoBackCondition.EquationCondition;

        /**
         * ID of the destination node
         */
        destination_node_id?: string;
      }

      export namespace GoBackCondition {
        export interface PromptCondition {
          /**
           * Prompt condition text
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
      }

      export interface NegativeFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | NegativeFinetuneExample.UnionMember0
          | NegativeFinetuneExample.UnionMember1
          | NegativeFinetuneExample.UnionMember2
        >;
      }

      export namespace NegativeFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }

      export interface PositiveFinetuneExample {
        /**
         * Find tune the transition condition to this global node
         */
        transcript: Array<
          | PositiveFinetuneExample.UnionMember0
          | PositiveFinetuneExample.UnionMember1
          | PositiveFinetuneExample.UnionMember2
        >;
      }

      export namespace PositiveFinetuneExample {
        export interface UnionMember0 {
          content: string;

          role: 'agent' | 'user';
        }

        export interface UnionMember1 {
          arguments: string;

          name: string;

          role: 'tool_call_invocation';

          tool_call_id: string;
        }

        export interface UnionMember2 {
          content: string;

          role: 'tool_call_result';

          tool_call_id: string;
        }
      }
    }

    export interface NodeInstructionPrompt {
      /**
       * The prompt text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'prompt';
    }

    export interface NodeInstructionStaticText {
      /**
       * The static text for the instruction
       */
      text: string;

      /**
       * Type of instruction
       */
      type: 'static_text';
    }

    /**
     * Model override for this node. Only cascading flows use it.
     */
    export interface NodeModelConfig {
      primary: NodeModelConfig.Primary;
    }

    export namespace NodeModelConfig {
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

  export interface Note {
    /**
     * Unique identifier for the note.
     */
    id: string;

    /**
     * Text content of the note, can contain refs to images in the format
     * "<image:asset_id>"
     */
    content: string;

    /**
     * Position of the note on the canvas.
     */
    display_position: Note.DisplayPosition;

    /**
     * Dimensions of the note on the canvas.
     */
    size: Note.Size;
  }

  export namespace Note {
    /**
     * Position of the note on the canvas.
     */
    export interface DisplayPosition {
      x?: number;

      y?: number;
    }

    /**
     * Dimensions of the note on the canvas.
     */
    export interface Size {
      height?: number;

      width?: number;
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

    /**
     * Unique identifier for the tool
     */
    tool_id?: string;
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

    /**
     * Unique identifier for the tool
     */
    tool_id?: string;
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
}

export interface ConversationFlowComponentListParams {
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

export declare namespace ConversationFlowComponent {
  export {
    type ConversationFlowComponentResponse as ConversationFlowComponentResponse,
    type ConversationFlowComponentListResponse as ConversationFlowComponentListResponse,
    type ConversationFlowComponentCreateParams as ConversationFlowComponentCreateParams,
    type ConversationFlowComponentUpdateParams as ConversationFlowComponentUpdateParams,
    type ConversationFlowComponentListParams as ConversationFlowComponentListParams,
  };
}

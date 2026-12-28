// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Retell from 'retell-sdk';

const client = new Retell({
  apiKey: 'YOUR_RETELL_API_KEY',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource conversationFlow', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.conversationFlow.create({
      nodes: [
        {
          id: 'start',
          instruction: { text: 'Greet the customer and ask how you can help them.', type: 'prompt' },
          type: 'conversation',
        },
      ],
      start_speaker: 'agent',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('create: required and optional params', async () => {
    const response = await client.conversationFlow.create({
      nodes: [
        {
          id: 'start',
          instruction: { text: 'Greet the customer and ask how you can help them.', type: 'prompt' },
          type: 'conversation',
          allow_dtmf_interruption: true,
          always_edge: {
            id: 'id',
            transition_condition: { prompt: 'x', type: 'prompt' },
            destination_node_id: 'destination_node_id',
          },
          as_needed_kb_config: {
            execution_message_description: 'execution_message_description',
            execution_message_type: 'prompt',
            speak_during_execution: true,
            when_to_search: 'when_to_search',
          },
          as_needed_knowledge_base_ids: ['string'],
          boosted_keywords: ['string'],
          custom_stt_config: {
            endpointing_ms: 0,
            provider: 'azure',
            model: 'nova-3',
          },
          display_position: { x: 0, y: 0 },
          edges: [
            {
              id: 'edge_1',
              transition_condition: { prompt: 'Customer wants to book appointment', type: 'prompt' },
              destination_node_id: 'book_appointment',
            },
          ],
          else_edge: {
            id: 'id',
            transition_condition: { prompt: 'x', type: 'prompt' },
            destination_node_id: 'destination_node_id',
          },
          excluded_as_needed_kb_ids: ['string'],
          excluded_kb_ids: ['string'],
          finetune_conversation_examples: [{ id: 'id', transcript: [{ content: 'content', role: 'agent' }] }],
          finetune_transition_examples: [
            {
              id: 'id',
              transcript: [{ content: 'content', role: 'agent' }],
              destination_node_id: 'destination_node_id',
            },
          ],
          global_node_setting: {
            condition: 'x',
            cool_down: 1,
            go_back_conditions: [
              {
                id: 'id',
                transition_condition: { prompt: 'x', type: 'prompt' },
                destination_node_id: 'destination_node_id',
              },
            ],
            negative_finetune_examples: [{ transcript: [{ content: 'content', role: 'agent' }] }],
            positive_finetune_examples: [{ transcript: [{ content: 'content', role: 'agent' }] }],
          },
          interruption_sensitivity: 0,
          kb_config: { filter_score: 0.6, top_k: 3 },
          knowledge_base_ids: ['kb_001', 'kb_002'],
          model_config: { primary: { model: 'gpt-4.1', tier: 'standard' } },
          name: 'name',
          reminder_max_count: 0,
          reminder_trigger_ms: 1,
          responsiveness: 0,
          skip_response_edge: {
            id: 'id',
            transition_condition: { prompt: 'x', type: 'prompt' },
            destination_node_id: 'destination_node_id',
          },
          skippable: true,
          stt_mode: 'fast',
          voice_speed: 0.5,
        },
      ],
      start_speaker: 'agent',
      as_needed_kb_config: {
        execution_message_description: 'execution_message_description',
        execution_message_type: 'prompt',
        speak_during_execution: true,
        when_to_search: 'when_to_search',
      },
      as_needed_knowledge_base_ids: ['string'],
      begin_after_user_silence_ms: 2000,
      begin_tag_display_position: { x: 100, y: 200 },
      components: [
        {
          name: 'Customer Information Collector',
          nodes: [
            {
              id: 'collect_info',
              instruction: {
                text: 'Ask the customer for their name and contact information.',
                type: 'prompt',
              },
              type: 'conversation',
              allow_dtmf_interruption: true,
              always_edge: {
                id: 'id',
                transition_condition: { prompt: 'x', type: 'prompt' },
                destination_node_id: 'destination_node_id',
              },
              as_needed_kb_config: {
                execution_message_description: 'execution_message_description',
                execution_message_type: 'prompt',
                speak_during_execution: true,
                when_to_search: 'when_to_search',
              },
              as_needed_knowledge_base_ids: ['string'],
              boosted_keywords: ['string'],
              custom_stt_config: {
                endpointing_ms: 0,
                provider: 'azure',
                model: 'nova-3',
              },
              display_position: { x: 0, y: 0 },
              edges: [
                {
                  id: 'id',
                  transition_condition: { prompt: 'x', type: 'prompt' },
                  destination_node_id: 'destination_node_id',
                },
              ],
              else_edge: {
                id: 'id',
                transition_condition: { prompt: 'x', type: 'prompt' },
                destination_node_id: 'destination_node_id',
              },
              excluded_as_needed_kb_ids: ['string'],
              excluded_kb_ids: ['string'],
              finetune_conversation_examples: [
                { id: 'id', transcript: [{ content: 'content', role: 'agent' }] },
              ],
              finetune_transition_examples: [
                {
                  id: 'id',
                  transcript: [{ content: 'content', role: 'agent' }],
                  destination_node_id: 'destination_node_id',
                },
              ],
              global_node_setting: {
                condition: 'x',
                cool_down: 1,
                go_back_conditions: [
                  {
                    id: 'id',
                    transition_condition: { prompt: 'x', type: 'prompt' },
                    destination_node_id: 'destination_node_id',
                  },
                ],
                negative_finetune_examples: [{ transcript: [{ content: 'content', role: 'agent' }] }],
                positive_finetune_examples: [{ transcript: [{ content: 'content', role: 'agent' }] }],
              },
              interruption_sensitivity: 0,
              kb_config: { filter_score: 0.6, top_k: 3 },
              knowledge_base_ids: ['kb_001', 'kb_002'],
              model_config: { primary: { model: 'gpt-4.1', tier: 'standard' } },
              name: 'name',
              reminder_max_count: 0,
              reminder_trigger_ms: 1,
              responsiveness: 0,
              skip_response_edge: {
                id: 'id',
                transition_condition: { prompt: 'x', type: 'prompt' },
                destination_node_id: 'destination_node_id',
              },
              skippable: true,
              stt_mode: 'fast',
              voice_speed: 0.5,
            },
          ],
          begin_tag_display_position: { x: 100, y: 200 },
          flex_mode: false,
          mcps: [
            {
              name: 'name',
              url: 'url',
              headers: { Authorization: 'Bearer 1234567890' },
              query_params: { index: '1', key: 'value' },
              timeout_ms: 0,
            },
          ],
          notes: [
            {
              id: 'note_abc123',
              content: 'Remember to handle edge cases here.',
              display_position: { x: 300, y: 150 },
              size: { height: 100, width: 200 },
            },
          ],
          start_node_id: 'collect_info',
          tools: [
            {
              name: 'get_customer_info',
              type: 'custom',
              url: 'https://api.example.com/customer',
              args_at_root: true,
              description: 'Get customer information from database',
              enable_typing_sound: true,
              execution_message_description: 'execution_message_description',
              execution_message_type: 'prompt',
              execution_status_variable: 'execution_status_variable',
              headers: { Authorization: 'Bearer 1234567890' },
              max_retry: 0,
              method: 'GET',
              parameter_type: 'json',
              parameters: {
                properties: {},
                type: 'object',
                additionalProperties: true,
                required: ['string'],
              },
              query_params: { page: '1', sort: 'asc' },
              response_variables: { user_name: 'data.user.name' },
              speak_after_execution: true,
              speak_before_execution: true,
              speak_during_execution: true,
              timeout_ms: 1000,
              tool_id: 'tool_001',
            },
          ],
        },
      ],
      default_dynamic_variables: { company_name: 'Retell Inc', support_hours: '9 AM - 5 PM' },
      flex_mode: false,
      global_prompt: 'You are a helpful customer service agent.',
      is_transfer_cf: false,
      kb_config: { filter_score: 0.6, top_k: 3 },
      knowledge_base_ids: ['kb_001', 'kb_002'],
      mcps: [
        {
          name: 'name',
          url: 'url',
          headers: { Authorization: 'Bearer 1234567890' },
          query_params: { index: '1', key: 'value' },
          timeout_ms: 0,
        },
      ],
      model_config: {
        backup: {
          model: 'gpt-4.1',
          kick_in_timeout_ms: 300,
          tier: 'standard',
        },
        primary: { model: 'gpt-4.1', tier: 'standard' },
        temperature: 0,
        type: 'cascading',
      },
      notes: [
        {
          id: 'note_abc123',
          content: 'Remember to handle edge cases here.',
          display_position: { x: 300, y: 150 },
          size: { height: 100, width: 200 },
        },
      ],
      start_node_id: 'start',
      tools: [
        {
          name: 'get_customer_info',
          type: 'custom',
          url: 'https://api.example.com/customer',
          args_at_root: true,
          description: 'Get customer information from database',
          enable_typing_sound: true,
          execution_message_description: 'execution_message_description',
          execution_message_type: 'prompt',
          execution_status_variable: 'execution_status_variable',
          headers: { Authorization: 'Bearer 1234567890' },
          max_retry: 0,
          method: 'GET',
          parameter_type: 'json',
          parameters: {
            properties: {},
            type: 'object',
            additionalProperties: true,
            required: ['string'],
          },
          query_params: { page: '1', sort: 'asc' },
          response_variables: { user_name: 'data.user.name' },
          speak_after_execution: true,
          speak_before_execution: true,
          speak_during_execution: true,
          timeout_ms: 1000,
          tool_id: 'tool_001',
        },
      ],
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.conversationFlow.retrieve('conversation_flow_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieve: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.conversationFlow.retrieve(
        'conversation_flow_id',
        { version: 1 },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Retell.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('update', async () => {
    const responsePromise = client.conversationFlow.update('conversation_flow_id', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.conversationFlow.list();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.conversationFlow.list(
        {
          limit: 1000,
          pagination_key: 'pagination_key',
          sort_order: 'ascending',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Retell.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('delete', async () => {
    const responsePromise = client.conversationFlow.delete('conversation_flow_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('delete: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.conversationFlow.delete(
        'conversation_flow_id',
        { force_delete: true },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Retell.NotFoundError);
  });
});

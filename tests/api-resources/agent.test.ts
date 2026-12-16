// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Retell from 'retell-sdk';

const client = new Retell({
  apiKey: 'YOUR_RETELL_API_KEY',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource agent', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.agent.create({
      response_engine: { llm_id: 'llm_234sdertfsdsfsdf', type: 'retell-llm' },
      voice_id: 'retell-Cimo',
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
    const response = await client.agent.create({
      response_engine: {
        llm_id: 'llm_234sdertfsdsfsdf',
        type: 'retell-llm',
        version: 0,
      },
      voice_id: 'retell-Cimo',
      agent_name: 'Jarvis',
      allow_dtmf_interruption: false,
      allow_user_dtmf: true,
      ambient_sound: 'coffee-shop',
      ambient_sound_volume: 1,
      backchannel_frequency: 0.9,
      backchannel_words: ['yeah', 'uh-huh'],
      begin_message_delay_ms: 1000,
      boosted_keywords: ['retell', 'kroger'],
      call_screening_option: {
        agent_identity: 'Acme Health scheduling team',
        call_purpose: 'confirming your appointment for tomorrow',
      },
      contact_memory_config: { enable_read: true, enable_update: true },
      custom_ambient_sound_asset_id: 'asset_abc123def456',
      custom_stt_config: {
        endpointing_ms: 0,
        provider: 'azure',
        model: 'nova-3',
      },
      data_storage_retention_days: 30,
      data_storage_setting: 'everything',
      denoising_enhancement_level: 0.8,
      denoising_mode: 'noise-cancellation',
      enable_backchannel: true,
      enable_colloquial_model: true,
      enable_dnc_detection: false,
      enable_dynamic_responsiveness: true,
      enable_dynamic_voice_speed: true,
      enable_expressive_mode: true,
      end_call_after_silence_ms: 600000,
      expressive_emotion_tags: ['empathetic', 'excited', 'sigh', 'clear throat', 'emphasis'],
      expressive_mode_prompt: 'Use [sigh] for thoughtful pauses and [excited] for good news.',
      fallback_voice_ids: ['cartesia-Cimo', 'minimax-Cimo'],
      guardrail_config: { input_topics: ['platform_integrity_jailbreaking'], output_topics: ['harassment'] },
      handbook_config: {
        ai_disclosure: { custom_prompt: 'custom_prompt' },
        conversational: { custom_prompt: 'custom_prompt' },
        customer_support: { custom_prompt: 'custom_prompt' },
        echo_verification: { custom_prompt: 'custom_prompt' },
        high_empathy: { custom_prompt: 'custom_prompt' },
        nato_phonetic_alphabet: { custom_prompt: 'custom_prompt' },
        natural_filler_words: { custom_prompt: 'custom_prompt' },
        scope_boundaries: { custom_prompt: 'custom_prompt' },
        smart_matching: { custom_prompt: 'custom_prompt' },
        speech_normalization: { custom_prompt: 'custom_prompt' },
      },
      interruption_sensitivity: 1,
      is_transfer_agent: true,
      ivr_option: {
        action: { type: 'hangup' },
        detection_prompt: 'detection_prompt',
      },
      language: 'en-US',
      max_call_duration_ms: 3600000,
      opt_in_signed_url: true,
      pii_config: { categories: ['person_name'], mode: 'post_call' },
      post_call_analysis_data: [
        {
          description: 'The name of the customer.',
          name: 'customer_name',
          type: 'string',
          conditional_prompt: 'conditional_prompt',
          examples: ['John Doe', 'Jane Smith'],
          required: true,
        },
      ],
      post_call_analysis_model: 'gpt-4.1-mini',
      post_session_tools: [
        {
          app_id: 'app_id',
          app_tool_template_name: 'app_tool_template_name',
          name: 'name',
          provider: 'provider',
          type: 'integration_app',
          condition: {
            equations: [
              {
                left: 'left',
                operator: '==',
                right: 'right',
              },
            ],
            operator: '||',
            type: 'equation',
          },
          depends_on: ['string'],
          description: 'description',
          enable_typing_sound: true,
          execution_message_description: 'execution_message_description',
          execution_message_type: 'prompt',
          execution_status_variable: 'execution_status_variable',
          output_selection: { mode: 'all', fields: ['string'] },
          parameters: [
            {
              properties: {},
              type: 'object',
              additionalProperties: true,
              required: ['string'],
            },
          ],
          response_variables: { contact_first_name: 'data.first_name' },
          speak_after_execution: true,
          speak_before_execution: true,
          speak_during_execution: true,
        },
      ],
      pre_session_tools: [
        {
          app_id: 'app_id',
          app_tool_template_name: 'app_tool_template_name',
          name: 'name',
          provider: 'provider',
          type: 'integration_app',
          depends_on: ['string'],
          description: 'description',
          enable_typing_sound: true,
          execution_message_description: 'execution_message_description',
          execution_message_type: 'prompt',
          execution_status_variable: 'execution_status_variable',
          output_selection: { mode: 'all', fields: ['string'] },
          parameters: [
            {
              properties: {},
              type: 'object',
              additionalProperties: true,
              required: ['string'],
            },
          ],
          response_variables: { contact_first_name: 'data.first_name' },
          speak_after_execution: true,
          speak_before_execution: true,
          speak_during_execution: true,
        },
      ],
      pronunciation_dictionary: [
        {
          alphabet: 'ipa',
          phoneme: 'ˈæktʃuəli',
          word: 'actually',
        },
      ],
      reminder_max_count: 2,
      reminder_trigger_ms: 10000,
      responsiveness: 1,
      ring_duration_ms: 30000,
      signed_url_expiration_ms: 86400000,
      stt_mode: 'fast',
      timezone: 'America/New_York',
      user_dtmf_options: {
        digit_limit: 1,
        termination_key: '#',
        timeout_ms: 1000,
      },
      version_description: 'Customer support agent for handling product inquiries',
      version_title: 'Production hotfix',
      vocab_specialization: 'general',
      voice_model: 'eleven_flash_v2',
      voice_speed: 1,
      voice_temperature: 1,
      voicemail_option: {
        action: { text: 'Please give us a callback tomorrow at 10am.', type: 'static_text' },
        detection_prompt: 'detection_prompt',
      },
      volume: 1,
      webhook_events: ['call_started'],
      webhook_timeout_ms: 10000,
      webhook_url: 'https://webhook-url-here',
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.agent.retrieve('16b980523634a6dc504898cda492e939');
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
      client.agent.retrieve(
        '16b980523634a6dc504898cda492e939',
        { version: 'latest_published' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Retell.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('update', async () => {
    const responsePromise = client.agent.update('16b980523634a6dc504898cda492e939', {});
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
    const responsePromise = client.agent.list();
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
      client.agent.list(
        {
          limit: 1000,
          pagination_key: 'pagination_key',
          sort_order: 'ascending',
          filter_criteria: {
            channel: {
              op: 'eq',
              type: 'string',
              value: 'voice',
            },
            is_transfer_agent: {
              op: 'eq',
              type: 'boolean',
              value: true,
            },
            query: 'query',
          },
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Retell.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('delete', async () => {
    const responsePromise = client.agent.delete('oBeDLoLOeuAbiuaMFXRtDOLriTJ5tSxD');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('createVersion: only required params', async () => {
    const responsePromise = client.agent.createVersion('agent_xxx', { base_version: 12 });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('createVersion: required and optional params', async () => {
    const response = await client.agent.createVersion('agent_xxx', { base_version: 12 });
  });

  // Mock server tests are disabled
  test.skip('deleteVersion: only required params', async () => {
    const responsePromise = client.agent.deleteVersion('agent_xxx', { version: 1 });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('deleteVersion: required and optional params', async () => {
    const response = await client.agent.deleteVersion('agent_xxx', { version: 1 });
  });

  // Mock server tests are disabled
  test.skip('getHandbookPresets', async () => {
    const responsePromise = client.agent.getHandbookPresets();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('getRoot', async () => {
    const responsePromise = client.agent.getRoot('agent_xxx');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('listVersions', async () => {
    const responsePromise = client.agent.listVersions('16b980523634a6dc504898cda492e939');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('listVersions: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.agent.listVersions(
        '16b980523634a6dc504898cda492e939',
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
  test.skip('publish: only required params', async () => {
    const responsePromise = client.agent.publish('agent_xxx', { version: 15 });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('publish: required and optional params', async () => {
    const response = await client.agent.publish('agent_xxx', {
      version: 15,
      version_description: 'Hotfix for transfer timeout',
      version_title: 'Hotfix',
    });
  });

  // Mock server tests are disabled
  test.skip('repair', async () => {
    const responsePromise = client.agent.repair('16b980523634a6dc504898cda492e939');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('repair: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.agent.repair(
        '16b980523634a6dc504898cda492e939',
        { version: 'latest_published' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Retell.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('updateRoot', async () => {
    const responsePromise = client.agent.updateRoot('agent_xxx', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });
});

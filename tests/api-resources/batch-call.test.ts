// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Retell from 'retell-sdk';

const client = new Retell({
  apiKey: 'YOUR_RETELL_API_KEY',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource batchCall', () => {
  // Mock server tests are disabled
  test.skip('createBatchCall: only required params', async () => {
    const responsePromise = client.batchCall.createBatchCall({
      from_number: '+14157774444',
      tasks: [{ to_number: '+12137774445' }],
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
  test.skip('createBatchCall: required and optional params', async () => {
    const response = await client.batchCall.createBatchCall({
      from_number: '+14157774444',
      tasks: [
        {
          to_number: '+12137774445',
          agent_override: {
            agent: {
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
              guardrail_config: {
                input_topics: ['platform_integrity_jailbreaking'],
                output_topics: ['harassment'],
              },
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
              response_engine: {
                llm_id: 'llm_234sdertfsdsfsdf',
                type: 'retell-llm',
                version: 0,
              },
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
              voice_id: 'retell-Cimo',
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
            },
            conversation_flow: {
              as_needed_kb_config: {
                execution_message_description: 'execution_message_description',
                execution_message_type: 'prompt',
                speak_during_execution: true,
                when_to_search: 'when_to_search',
              },
              as_needed_knowledge_base_ids: ['string'],
              begin_after_user_silence_ms: 2000,
              kb_config: { filter_score: 0.6, top_k: 3 },
              knowledge_base_ids: ['kb_001', 'kb_002'],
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
              start_speaker: 'agent',
            },
            retell_llm: {
              allow_begin_message_interruption: false,
              as_needed_kb_config: {
                execution_message_description: 'execution_message_description',
                execution_message_type: 'prompt',
                speak_during_execution: true,
                when_to_search: 'when_to_search',
              },
              as_needed_knowledge_base_ids: ['string'],
              begin_after_user_silence_ms: 2000,
              begin_message: 'Hey I am a virtual assistant calling from Retell Hospital.',
              general_tools: [
                {
                  name: 'end_call',
                  type: 'end_call',
                  custom_sip_headers: { foo: 'string' },
                  description: 'End the call with user.',
                  execution_message_description: 'execution_message_description',
                  execution_message_type: 'prompt',
                  speak_during_execution: true,
                },
              ],
              kb_config: { filter_score: 0.6, top_k: 3 },
              knowledge_base_ids: ['string'],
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
              start_speaker: 'user',
            },
          },
          custom_sip_headers: { 'X-Custom-Header': 'Custom Value' },
          ignore_e164_validation: false,
          metadata: {},
          override_agent_id: 'oBeDLoLOeuAbiuaMFXRtDOLriTJ5tSxD',
          override_agent_version: 'latest_published',
          retell_llm_dynamic_variables: { customer_name: 'John Doe' },
        },
      ],
      call_time_window: {
        windows: [{ end: 1020, start: 540 }],
        day: ['Monday'],
        timezone: 'timezone',
      },
      name: 'First batch call',
      reserved_concurrency: 0,
      trigger_timestamp: 1735718400000,
    });
  });
});

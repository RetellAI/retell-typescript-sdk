// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Retell, { toFile } from 'retell-sdk';

const client = new Retell({
  apiKey: 'YOUR_RETELL_API_KEY',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource campaign', () => {
  // Mock server tests are disabled
  test.skip('create', async () => {
    const responsePromise = client.campaign.create({});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update', async () => {
    const responsePromise = client.campaign.update('campaign_id', {});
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
    const responsePromise = client.campaign.list();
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
      client.campaign.list(
        {
          filter_criteria: {
            created_timestamp: {
              op: 'eq',
              type: 'number',
              value: 0,
            },
            status: {
              op: 'in',
              type: 'enum',
              value: ['draft'],
            },
          },
          limit: 1,
          pagination_key: 'pagination_key',
          search_query: 'search_query',
          sort_order: 'ascending',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Retell.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('delete', async () => {
    const responsePromise = client.campaign.delete('campaign_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('duplicate', async () => {
    const responsePromise = client.campaign.duplicate('campaign_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('duplicate: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.campaign.duplicate(
        'campaign_id',
        { mode: 'settings_only' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Retell.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('get', async () => {
    const responsePromise = client.campaign.get('campaign_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('launch', async () => {
    const responsePromise = client.campaign.launch('campaign_id', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('pause', async () => {
    const responsePromise = client.campaign.pause('campaign_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('purchaseNumbers: only required params', async () => {
    const responsePromise = client.campaign.purchaseNumbers('campaign_id', { number_provider: 'twilio' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('purchaseNumbers: required and optional params', async () => {
    const response = await client.campaign.purchaseNumbers('campaign_id', { number_provider: 'twilio' });
  });

  // Mock server tests are disabled
  test.skip('resume', async () => {
    const responsePromise = client.campaign.resume('campaign_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('stop', async () => {
    const responsePromise = client.campaign.stop('campaign_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('uploadAndLaunch: only required params', async () => {
    const responsePromise = client.campaign.uploadAndLaunch({
      campaign: {},
      file: await toFile(Buffer.from('Example data'), 'README.md'),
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
  test.skip('uploadAndLaunch: required and optional params', async () => {
    const response = await client.campaign.uploadAndLaunch({
      campaign: {
        campaign_contact_validation_config: {
          additional_dedup: ['J!Q0Ok0bzJb7'],
          dnc: { federal: true, states: true },
          internal_dnc: true,
          line_type: { filter_landline: true, filter_voip: true },
          rnd: { consent_age_days: 0 },
          tcpa: true,
        },
        column_mapping: [{ external_field_name: 'external_field_name', field_name: 'field_name' }],
        default_country: 'se',
        name: 'Q3 Solar Outbound',
        number_config: {
          max_concurrency: 1,
          max_cps_by_provider: { 'retell-twilio': 5 },
          number_auto_fill_config: {
            CA: { regular: 1, toll_free: 1 },
            US: { regular: 2, toll_free: 1 },
          },
          number_pool: { foo: { coverage: [{ area_codes: ['415', '650'], country: 'US' }], others: true } },
          number_rotation_mode: 'round_robin',
        },
        schedule_timestamp: 1735718400000,
        schedule_type: 'now',
        sequence: {
          contact_window: {
            exclude_holiday_dates: { dates: ['2019-12-27'], type: 'static' },
            rules: [
              {
                day: 'Monday',
                end: 1,
                start: 0,
              },
            ],
          },
          enable_callback: true,
          enable_double_dial: true,
          fallback_timezone: 'fallback_timezone',
          global_outcomes: [
            {
              destination_node_id: 'destination_node_id',
              name: 'name',
              outcome_id: 'outcome_id',
              transition_condition: { prompt: 'prompt', type: 'prompt' },
              contact_field_mapping: [{ contact_field_name: 'contact_field_name', value: 'string' }],
              delay_ms: 0,
            },
          ],
          nodes: {
            foo: {
              attempts: [
                {
                  delay_ms: 0,
                  voicemail_override: {
                    action: { text: 'Summarize the call in 2 sentences.', type: 'prompt' },
                    detection_prompt: 'detection_prompt',
                  },
                },
              ],
              campaign_sequence_node_id: 'campaign_sequence_node_id',
              else_outcome: {
                destination_node_id: 'destination_node_id',
                name: 'name',
                outcome_id: 'outcome_id',
                transition_condition: { prompt: 'prompt', type: 'prompt' },
                contact_field_mapping: [{ contact_field_name: 'contact_field_name', value: 'string' }],
                delay_ms: 0,
              },
              name: 'name',
              node_type: 'phone_call',
              outcomes: [
                {
                  destination_node_id: 'destination_node_id',
                  name: 'name',
                  outcome_id: 'outcome_id',
                  transition_condition: { prompt: 'prompt', type: 'prompt' },
                  contact_field_mapping: [{ contact_field_name: 'contact_field_name', value: 'string' }],
                  delay_ms: 0,
                },
              ],
              inbound_agent: {
                agent_id: 'agent_id',
                type: 'const',
                version: 'string',
              },
              outbound_agent: {
                agent_id: 'agent_id',
                type: 'const',
                version: 'string',
              },
            },
          },
          start_node_id: 'start_node_id',
          timezone_source: { type: 'auto_detect' },
        },
      },
      file: await toFile(Buffer.from('Example data'), 'README.md'),
    });
  });

  // Mock server tests are disabled
  test.skip('validate', async () => {
    const responsePromise = client.campaign.validate('campaign_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });
});

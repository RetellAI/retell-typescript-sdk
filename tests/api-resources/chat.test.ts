// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Retell from 'retell-sdk';

const client = new Retell({
  apiKey: 'YOUR_RETELL_API_KEY',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource chat', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.chat.create({ agent_id: 'oBeDLoLOeuAbiuaMFXRtDOLriTJ5tSxD' });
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
    const response = await client.chat.create({
      agent_id: 'oBeDLoLOeuAbiuaMFXRtDOLriTJ5tSxD',
      agent_version: 'latest_published',
      metadata: {},
      retell_llm_dynamic_variables: { customer_name: 'John Doe' },
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.chat.retrieve('16b980523634a6dc504898cda492e939');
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
    const responsePromise = client.chat.update('chat_98c1a2157aa0559144d67bb0729', {});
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
    const responsePromise = client.chat.list();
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
      client.chat.list(
        {
          filter_criteria: {
            agent: [{ agent_id: 'x', version: [0] }],
            agent_number: {
              op: 'eq',
              type: 'string',
              value: 'value',
            },
            agent_tag: {
              op: 'in',
              type: 'enum',
              value: ['string'],
            },
            chat_id: {
              op: 'eq',
              type: 'string',
              value: 'value',
            },
            chat_status: {
              op: 'in',
              type: 'enum',
              value: ['ongoing'],
            },
            chat_successful: {
              op: 'eq',
              type: 'boolean',
              value: true,
            },
            chat_type: {
              op: 'in',
              type: 'enum',
              value: ['api_chat'],
            },
            combined_cost: {
              op: 'eq',
              type: 'number',
              value: 0,
            },
            custom_analysis_data: [
              {
                op: 'eq',
                type: 'string',
                value: 'value',
                key: 'key',
              },
            ],
            custom_attributes: [
              {
                op: 'eq',
                type: 'string',
                value: 'value',
                key: 'key',
              },
            ],
            data_storage_setting: {
              op: 'in',
              type: 'enum',
              value: ['everything'],
            },
            direction: {
              op: 'in',
              type: 'enum',
              value: ['inbound'],
            },
            disconnection_reason: {
              op: 'in',
              type: 'enum',
              value: ['user_hangup'],
            },
            duration_ms: {
              op: 'eq',
              type: 'number',
              value: 0,
            },
            end_timestamp: {
              op: 'eq',
              type: 'number',
              value: 0,
            },
            is_escalated: {
              op: 'eq',
              type: 'boolean',
              value: true,
            },
            start_timestamp: {
              op: 'eq',
              type: 'number',
              value: 0,
            },
            user_number: {
              op: 'eq',
              type: 'string',
              value: 'value',
            },
            user_sentiment: {
              op: 'in',
              type: 'enum',
              value: ['Negative'],
            },
          },
          include_total: true,
          limit: 1000,
          pagination_key: 'pagination_key',
          skip: 0,
          sort_order: 'ascending',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Retell.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('delete', async () => {
    const responsePromise = client.chat.delete('16b980523634a6dc504898cda492e939');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('createChatCompletion: only required params', async () => {
    const responsePromise = client.chat.createChatCompletion({
      chat_id: 'oBeDLoLOeuAbiuaMFXRtDOLriTJ5tSxD',
      content: 'hi how are you doing?',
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
  test.skip('createChatCompletion: required and optional params', async () => {
    const response = await client.chat.createChatCompletion({
      chat_id: 'oBeDLoLOeuAbiuaMFXRtDOLriTJ5tSxD',
      content: 'hi how are you doing?',
      idempotency_key: 'x',
    });
  });

  // Mock server tests are disabled
  test.skip('createSMSChat: only required params', async () => {
    const responsePromise = client.chat.createSMSChat({
      from_number: '+12137771234',
      to_number: '+14155551234',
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
  test.skip('createSMSChat: required and optional params', async () => {
    const response = await client.chat.createSMSChat({
      from_number: '+12137771234',
      to_number: '+14155551234',
      honor_internal_dnc: true,
      metadata: {},
      override_agent_id: 'oBeDLoLOeuAbiuaMFXRtDOLriTJ5tSxD',
      override_agent_version: 'latest_published',
      retell_llm_dynamic_variables: { customer_name: 'John Doe' },
    });
  });

  // Mock server tests are disabled
  test.skip('end', async () => {
    const responsePromise = client.chat.end('16b980523634a6dc504898cda492e939');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('recordMessage: only required params', async () => {
    const responsePromise = client.chat.recordMessage('chat_id', {
      idempotency_key: 'x',
      message: 'x',
      role: 'user',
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
  test.skip('recordMessage: required and optional params', async () => {
    const response = await client.chat.recordMessage('chat_id', {
      idempotency_key: 'x',
      message: 'x',
      role: 'user',
    });
  });

  // Mock server tests are disabled
  test.skip('rerunAnalysis', async () => {
    const responsePromise = client.chat.rerunAnalysis('chat_16b980523634a6dc504898cda492e939');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });
});

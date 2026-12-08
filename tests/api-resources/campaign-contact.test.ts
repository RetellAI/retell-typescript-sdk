// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Retell from 'retell-sdk';

const client = new Retell({
  apiKey: 'YOUR_RETELL_API_KEY',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource campaignContact', () => {
  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.campaignContact.list('campaign_id');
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
      client.campaignContact.list(
        'campaign_id',
        {
          filter_criteria: {
            campaign_contact_id: {
              op: 'eq',
              type: 'string',
              value: 'value',
            },
            connected: {
              op: 'eq',
              type: 'boolean',
              value: true,
            },
            contact_id: {
              op: 'eq',
              type: 'string',
              value: 'value',
            },
            contacted: {
              op: 'eq',
              type: 'boolean',
              value: true,
            },
            created_timestamp: {
              op: 'eq',
              type: 'number',
              value: 0,
            },
            current_node_id: {
              op: 'eq',
              type: 'string',
              value: 'value',
            },
            failed_reason: {
              op: 'in',
              type: 'enum',
              value: ['duplicated'],
            },
            phone_number: {
              op: 'eq',
              type: 'string',
              value: 'value',
            },
            stage: {
              op: 'in',
              type: 'enum',
              value: ['pending_validation'],
            },
          },
          limit: 1,
          pagination_key: 'pagination_key',
          sort_order: 'asc',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Retell.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('get: only required params', async () => {
    const responsePromise = client.campaignContact.get('campaign_contact_id', { campaign_id: 'campaign_id' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('get: required and optional params', async () => {
    const response = await client.campaignContact.get('campaign_contact_id', { campaign_id: 'campaign_id' });
  });

  // Mock server tests are disabled
  test.skip('stop: only required params', async () => {
    const responsePromise = client.campaignContact.stop('campaign_contact_id', {
      campaign_id: 'campaign_id',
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
  test.skip('stop: required and optional params', async () => {
    const response = await client.campaignContact.stop('campaign_contact_id', { campaign_id: 'campaign_id' });
  });
});

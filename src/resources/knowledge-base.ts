// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { type Uploadable } from '../core/uploads';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { multipartFormRequestOptions } from '../internal/uploads';
import { path } from '../internal/utils/path';

export class KnowledgeBase extends APIResource {
  /**
   * Create a new knowledge base from files, URLs or text. Indexing runs in the
   * background; poll get-knowledge-base until its `status` is `complete` (or
   * `error`). To let an agent use it, add the returned `knowledge_base_id` to
   * `knowledge_base_ids` on its Retell LLM (update-retell-llm) or conversation flow
   * (update-conversation-flow).
   *
   * @example
   * ```ts
   * const knowledgeBaseResponse =
   *   await client.knowledgeBase.create({
   *     knowledge_base_name: 'Sample KB',
   *   });
   * ```
   */
  create(body: KnowledgeBaseCreateParams, options?: RequestOptions): APIPromise<KnowledgeBaseResponse> {
    return this._client.post(
      '/create-knowledge-base',
      multipartFormRequestOptions({ body, ...options }, this._client),
    );
  }

  /**
   * Retrieve details of a specific knowledge base
   *
   * @example
   * ```ts
   * const knowledgeBaseResponse =
   *   await client.knowledgeBase.retrieve('kb_1234567890');
   * ```
   */
  retrieve(knowledgeBaseID: string, options?: RequestOptions): APIPromise<KnowledgeBaseResponse> {
    return this._client.get(path`/get-knowledge-base/${knowledgeBaseID}`, options);
  }

  /**
   * List all knowledge bases
   *
   * @example
   * ```ts
   * const knowledgeBaseResponses =
   *   await client.knowledgeBase.list();
   * ```
   */
  list(options?: RequestOptions): APIPromise<KnowledgeBaseListResponse> {
    return this._client.get('/list-knowledge-bases', options);
  }

  /**
   * Delete an existing knowledge base
   *
   * @example
   * ```ts
   * await client.knowledgeBase.delete('kb_1234567890');
   * ```
   */
  delete(knowledgeBaseID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/delete-knowledge-base/${knowledgeBaseID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Add sources to a knowledge base
   *
   * @example
   * ```ts
   * const knowledgeBaseResponse =
   *   await client.knowledgeBase.addSources('kb_1234567890');
   * ```
   */
  addSources(
    knowledgeBaseID: string,
    body: KnowledgeBaseAddSourcesParams,
    options?: RequestOptions,
  ): APIPromise<KnowledgeBaseResponse> {
    return this._client.post(
      path`/add-knowledge-base-sources/${knowledgeBaseID}`,
      multipartFormRequestOptions({ body, ...options }, this._client),
    );
  }

  /**
   * Delete an existing source from knowledge base
   *
   * @example
   * ```ts
   * const knowledgeBaseResponse =
   *   await client.knowledgeBase.deleteSource(
   *     'source_1234567890',
   *     { knowledge_base_id: 'kb_1234567890' },
   *   );
   * ```
   */
  deleteSource(
    sourceID: string,
    params: KnowledgeBaseDeleteSourceParams,
    options?: RequestOptions,
  ): APIPromise<KnowledgeBaseResponse> {
    const { knowledge_base_id } = params;
    return this._client.delete(
      path`/delete-knowledge-base-source/${knowledge_base_id}/source/${sourceID}`,
      options,
    );
  }

  /**
   * Manually refresh a knowledge base. Refreshes do not consume ingestion quota,
   * including URLs discovered through auto-crawling paths. Refreshes the refreshable
   * sources present when background processing begins.
   *
   * @example
   * ```ts
   * await client.knowledgeBase.refresh(
   *   'knowledge_base_1234567890',
   * );
   * ```
   */
  refresh(knowledgeBaseID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.post(path`/refresh-knowledge-base/${knowledgeBaseID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export interface KnowledgeBaseResponse {
  /**
   * Effective rolling 30-day ingestion limits. Each KB has an independent budget.
   * Lifetime fill allowance and structural source-count caps are separate.
   */
  ingestion_limits: KnowledgeBaseResponse.IngestionLimits;

  /**
   * Unique id of the knowledge base.
   */
  knowledge_base_id: string;

  /**
   * Name of the knowledge base. Must be less than 40 characters.
   */
  knowledge_base_name: string;

  /**
   * Ingestion quota available to this knowledge base at response time. Includes
   * unused lifetime fill allowance plus remaining rolling 30-day per-KB capacity.
   * Pending reservations already consume capacity. Default per-KB rolling limits are
   * 25 files, 50 texts, and 200 URLs; organization-specific increases are reflected
   * in these counts. Legacy knowledge bases without fill allowance receive rolling
   * capacity only. Deleting sources does not restore ingestion quota. These counts
   * do not include the separate limits on how many sources a KB can hold, and do not
   * guarantee a concurrent request will succeed. Create and add-source responses
   * include reservations for accepted sources; background discovery and processing
   * may change the counts. Returns null if current usage cannot be read. Null means
   * unavailable, not zero remaining capacity. Configured ingestion_limits are still
   * returned. Quota enforcement remains required for ingestion requests.
   */
  remaining_ingestion_quota: KnowledgeBaseResponse.RemainingIngestionQuota | null;

  /**
   * Current processing state of the knowledge base:
   *
   * - `in_progress`: Initial indexing is running. Source metadata may be incomplete
   *   until indexing finishes.
   * - `complete`: Initial indexing or the latest update or refresh finished.
   *   Individual source failures may still be reported in `error_messages`.
   * - `error`: Initial indexing failed. Source metadata may be incomplete.
   * - `refreshing_in_progress`: An existing knowledge base is being updated. This
   *   includes indexing newly added sources or running a manual or automatic refresh
   *   that re-indexes URLs, Google Drive files, Microsoft OneDrive files, and pages
   *   from auto-crawling paths. Previously indexed sources remain available during
   *   the update, and the source list may change when it finishes.
   */
  status: 'in_progress' | 'complete' | 'error' | 'refreshing_in_progress';

  /**
   * Whether eligible URL and connected-file sources refresh automatically on a daily
   * cadence.
   */
  enable_auto_refresh?: boolean;

  /**
   * Sources of the knowledge base. Will be populated after the processing is done
   * (when status is "complete").
   */
  knowledge_base_sources?: Array<
    | KnowledgeBaseResponse.KnowledgeBaseSourceDocument
    | KnowledgeBaseResponse.KnowledgeBaseSourceText
    | KnowledgeBaseResponse.KnowledgeBaseSourceURL
  >;

  /**
   * Last refreshed timestamp (milliseconds since epoch). Only applicable when
   * enable_auto_refresh is true.
   */
  last_refreshed_timestamp?: number;

  /**
   * Maximum number of characters per chunk when splitting knowledge base content.
   */
  max_chunk_size?: number;

  /**
   * Minimum number of characters per chunk. Chunks smaller than this are merged with
   * adjacent chunks.
   */
  min_chunk_size?: number;
}

export namespace KnowledgeBaseResponse {
  /**
   * Effective rolling 30-day ingestion limits. Each KB has an independent budget.
   * Lifetime fill allowance and structural source-count caps are separate.
   */
  export interface IngestionLimits {
    /**
     * Shared limit for uploaded documents and all connected-file sources.
     */
    files: number;

    /**
     * Limit for pasted-text sources.
     */
    texts: number;

    /**
     * Limit for URL sources.
     */
    urls: number;
  }

  /**
   * Ingestion quota available to this knowledge base at response time. Includes
   * unused lifetime fill allowance plus remaining rolling 30-day per-KB capacity.
   * Pending reservations already consume capacity. Default per-KB rolling limits are
   * 25 files, 50 texts, and 200 URLs; organization-specific increases are reflected
   * in these counts. Legacy knowledge bases without fill allowance receive rolling
   * capacity only. Deleting sources does not restore ingestion quota. These counts
   * do not include the separate limits on how many sources a KB can hold, and do not
   * guarantee a concurrent request will succeed. Create and add-source responses
   * include reservations for accepted sources; background discovery and processing
   * may change the counts. Returns null if current usage cannot be read. Null means
   * unavailable, not zero remaining capacity. Configured ingestion_limits are still
   * returned. Quota enforcement remains required for ingestion requests.
   */
  export interface RemainingIngestionQuota {
    /**
     * Remaining additions in the shared uploaded-file and connector bucket.
     */
    files: number;

    /**
     * Remaining pasted-text additions.
     */
    texts: number;

    /**
     * Remaining URL additions.
     */
    urls: number;
  }

  export interface KnowledgeBaseSourceDocument {
    /**
     * File size in bytes.
     */
    file_size: number;

    /**
     * URL of the document stored.
     */
    file_url: string;

    /**
     * Filename of the document.
     */
    filename: string;

    /**
     * Unique id of the knowledge base source.
     */
    source_id: string;

    /**
     * Type of the knowledge base source.
     */
    type: 'document';
  }

  export interface KnowledgeBaseSourceText {
    /**
     * URL of the text content stored.
     */
    content_url: string;

    /**
     * Unique id of the knowledge base source.
     */
    source_id: string;

    /**
     * Title of the text.
     */
    title: string;

    /**
     * Type of the knowledge base source.
     */
    type: 'text';
  }

  export interface KnowledgeBaseSourceURL {
    /**
     * Unique id of the knowledge base source.
     */
    source_id: string;

    /**
     * Type of the knowledge base source.
     */
    type: 'url';

    /**
     * URL used to be scraped and added to the knowledge base.
     */
    url: string;
  }
}

export type KnowledgeBaseListResponse = Array<KnowledgeBaseResponse>;

export interface KnowledgeBaseCreateParams {
  /**
   * Name of the knowledge base. Must be less than 40 characters.
   */
  knowledge_base_name: string;

  /**
   * Whether to refresh eligible URL and connected-file sources automatically on a
   * daily cadence.
   */
  enable_auto_refresh?: boolean;

  /**
   * Files to add to the knowledge base. Limit to 25 files, where each file is
   * limited to 50MB.
   */
  knowledge_base_files?: Array<Uploadable>;

  /**
   * Texts to add to the knowledge base.
   */
  knowledge_base_texts?: Array<KnowledgeBaseCreateParams.KnowledgeBaseText>;

  /**
   * URLs to be scraped and added to the knowledge base. Must be valid urls.
   */
  knowledge_base_urls?: Array<string>;

  /**
   * Maximum number of characters per chunk when splitting knowledge base. Default
   * is 2000. content. Immutable after creation.
   */
  max_chunk_size?: number;

  /**
   * Minimum number of characters per chunk. Chunks smaller than this will be merged
   * with adjacent chunks. Must be less than max_chunk_size. Immutable after
   * creation. Default is 400.
   */
  min_chunk_size?: number;
}

export namespace KnowledgeBaseCreateParams {
  export interface KnowledgeBaseText {
    /**
     * Text to add to the knowledge base.
     */
    text: string;

    /**
     * Title of the text.
     */
    title: string;
  }
}

export interface KnowledgeBaseAddSourcesParams {
  /**
   * Files to add to the knowledge base. Limit to 25 files, where each file is
   * limited to 50MB.
   */
  knowledge_base_files?: Array<Uploadable>;

  /**
   * Texts to add to the knowledge base.
   */
  knowledge_base_texts?: Array<KnowledgeBaseAddSourcesParams.KnowledgeBaseText>;

  /**
   * URLs to be scraped and added to the knowledge base. Must be valid urls.
   */
  knowledge_base_urls?: Array<string>;
}

export namespace KnowledgeBaseAddSourcesParams {
  export interface KnowledgeBaseText {
    /**
     * Text to add to the knowledge base.
     */
    text: string;

    /**
     * Title of the text.
     */
    title: string;
  }
}

export interface KnowledgeBaseDeleteSourceParams {
  /**
   * The knowledge base id to delete source from.
   */
  knowledge_base_id: string;
}

export declare namespace KnowledgeBase {
  export {
    type KnowledgeBaseResponse as KnowledgeBaseResponse,
    type KnowledgeBaseListResponse as KnowledgeBaseListResponse,
    type KnowledgeBaseCreateParams as KnowledgeBaseCreateParams,
    type KnowledgeBaseAddSourcesParams as KnowledgeBaseAddSourcesParams,
    type KnowledgeBaseDeleteSourceParams as KnowledgeBaseDeleteSourceParams,
  };
}

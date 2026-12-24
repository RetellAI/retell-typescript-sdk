// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { type Uploadable } from '../core/uploads';
import { RequestOptions } from '../internal/request-options';
import { multipartFormRequestOptions } from '../internal/uploads';
import { path } from '../internal/utils/path';

export class Voice extends APIResource {
  /**
   * Retrieve details of a specific voice
   */
  retrieve(voiceID: string, options?: RequestOptions): APIPromise<VoiceResponse> {
    return this._client.get(path`/get-voice/${voiceID}`, options);
  }

  /**
   * List all voices available to the user
   */
  list(options?: RequestOptions): APIPromise<VoiceListResponse> {
    return this._client.get('/list-voices', options);
  }

  /**
   * Add a voice found with search-community-voice to your voice library, passing the
   * same `voice_provider` and the result's `provider_voice_id` (plus
   * `public_user_id` for ElevenLabs). Returns the `voice_id` to set on an agent.
   */
  addResource(body: VoiceAddResourceParams, options?: RequestOptions): APIPromise<VoiceResponse> {
    return this._client.post('/add-community-voice', { body, ...options });
  }

  /**
   * Clone a voice from audio files
   */
  clone(body: VoiceCloneParams, options?: RequestOptions): APIPromise<VoiceResponse> {
    return this._client.post('/clone-voice', multipartFormRequestOptions({ body, ...options }, this._client));
  }

  /**
   * Search for community voices from voice providers
   */
  search(body: VoiceSearchParams, options?: RequestOptions): APIPromise<VoiceSearchResponse> {
    return this._client.post('/search-community-voice', { body, ...options });
  }
}

export interface VoiceResponse {
  /**
   * Gender of voice.
   */
  gender: 'male' | 'female' | 'neutral';

  /**
   * Indicates the provider of voice. `xai` voices can only be used with the
   * `grok-voice-3.0` speech-to-speech model. `openai` custom voices can only be used
   * with GPT Live models.
   */
  provider: 'elevenlabs' | 'openai' | 'cartesia' | 'minimax' | 'fish_audio' | 'inworld' | 'platform' | 'xai';

  /**
   * Unique id for the voice.
   */
  voice_id: string;

  /**
   * Name of the voice.
   */
  voice_name: string;

  /**
   * Accent annotation of the voice.
   */
  accent?: string;

  /**
   * Age annotation of the voice.
   */
  age?: string;

  /**
   * URL to the avatar image of the voice.
   */
  avatar_url?: string;

  /**
   * URL to the preview audio of the voice.
   */
  preview_audio_url?: string;
}

export type VoiceListResponse = Array<VoiceResponse>;

export interface VoiceSearchResponse {
  voices: Array<VoiceSearchResponse.Voice>;
}

export namespace VoiceSearchResponse {
  /**
   * Voices retrieved from the provider.
   */
  export interface Voice {
    /**
     * Description of the voice.
     */
    description?: string;

    /**
     * Name of the voice.
     */
    name?: string;

    /**
     * id of the voice from the provider.
     */
    provider_voice_id?: string;

    /**
     * For elevenlabs only. User id of the voice owner.
     */
    public_user_id?: string;
  }
}

export interface VoiceAddResourceParams {
  /**
   * Voice id assigned by the provider.
   */
  provider_voice_id: string;

  /**
   * A custom name for the voice.
   */
  voice_name: string;

  /**
   * Required for ElevenLabs only. User id of the voice owner.
   */
  public_user_id?: string;

  /**
   * Voice provider to add the voice from.
   */
  voice_provider?: 'elevenlabs' | 'cartesia' | 'minimax' | 'fish_audio' | 'inworld';
}

export interface VoiceCloneParams {
  /**
   * Audio files to use for voice cloning. Up to 25 files allowed. For Cartesia,
   * MiniMax, OpenAI and xAI, only 1 file is supported. For Inworld, up to 3 files
   * are supported.
   */
  files: Array<Uploadable>;

  /**
   * Name for the cloned voice
   */
  voice_name: string;

  /**
   * Voice provider to use for cloning. `openai` and `xai` are available to
   * Enterprise customers; other customers can contact support to enable them. An
   * `openai` clone works only with GPT Live models, and an `xai` clone only with
   * Grok speech-to-speech models.
   */
  voice_provider:
    | 'elevenlabs'
    | 'cartesia'
    | 'minimax'
    | 'fish_audio'
    | 'platform'
    | 'inworld'
    | 'openai'
    | 'xai';

  /**
   * Accent of voice.
   */
  accent?:
    | 'American'
    | 'British'
    | 'Mexican'
    | 'Indian'
    | 'German'
    | 'Spanish'
    | 'Australian'
    | 'Chinese'
    | 'French'
    | 'Brazilian'
    | 'Japanese'
    | 'Filipino'
    | 'Irish'
    | 'Argentine'
    | 'Italian'
    | 'Portuguese'
    | 'Dutch'
    | 'Indonesian'
    | 'Singaporean';

  /**
   * Age of voice.
   */
  age?: 'Young' | 'Middle Aged' | 'Old';

  /**
   * Required for OpenAI. A recording of the same speaker reading, word for word, "I
   * am the owner of this voice and I consent to OpenAI using this voice to create a
   * synthetic voice model."
   */
  consent_recording?: Uploadable;

  /**
   * Gender of voice.
   */
  gender?: 'male' | 'female' | 'neutral';
}

export interface VoiceSearchParams {
  /**
   * Search query to find voices by name, description, or ID.
   */
  search_query: string;

  /**
   * Voice provider to search.
   */
  voice_provider?: 'elevenlabs' | 'cartesia' | 'minimax' | 'fish_audio' | 'inworld';
}

export declare namespace Voice {
  export {
    type VoiceResponse as VoiceResponse,
    type VoiceListResponse as VoiceListResponse,
    type VoiceSearchResponse as VoiceSearchResponse,
    type VoiceAddResourceParams as VoiceAddResourceParams,
    type VoiceCloneParams as VoiceCloneParams,
    type VoiceSearchParams as VoiceSearchParams,
  };
}

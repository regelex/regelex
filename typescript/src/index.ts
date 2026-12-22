import { Operations } from "./operations.js";
import type { components, operations } from "./openapi.js";

export type { Params, Result } from "./operations.js";
export type Schemas = components["schemas"];
export { signWebhookPayload, verifyWebhookSignature } from "./webhooks.js";

type Query<K extends keyof operations> = Omit<
  NonNullable<operations[K]["parameters"]["query"]>,
  "limit"
>;

export interface RegelexOptions {
  apiKey?: string;
  baseUrl?: string;
  maxRetries?: number;
  /** Milliseconds before a request is given up. */
  timeout?: number;
  fetch?: typeof fetch;
}

export class RegelexError extends Error {
  readonly code?: string;

  /** `body` is the API's whole answer. `status` is 0 when Regelex could not be reached. */
  constructor(
    readonly status: number,
    readonly body: Record<string, any>,
  ) {
    super(body.error ?? `HTTP ${status}`);
    this.name = "RegelexError";
    this.code = body.code;
  }
}

const RETRYABLE = new Set([429, 502, 503, 504]);

function waitMs(response: Response, attempt: number): number {
  const stated = Number.parseFloat(response.headers.get("retry-after") ?? "");
  return Math.min(Math.max(Number.isFinite(stated) ? stated : 2 ** attempt, 0), 30) * 1000;
}

export class Regelex extends Operations {
  #apiKey: string | undefined;
  #baseUrl: string;
  #maxRetries: number;
  #timeout: number;
  #fetch: typeof fetch;

  constructor(options: RegelexOptions = {}) {
    super();
    this.#apiKey = options.apiKey ?? globalThis.process?.env?.REGELEX_API_KEY;
    this.#baseUrl = options.baseUrl ?? "https://regelex.com";
    this.#maxRetries = options.maxRetries ?? 2;
    this.#timeout = options.timeout ?? 30_000;
    this.#fetch = options.fetch ?? ((...args) => fetch(...args));
  }

  async #send(path: string, params: object): Promise<Response> {
    const given = new Map(Object.entries(params).filter(([, value]) => value != null));
    const url = new URL(
      path.replace(/\{(\w+)\}/g, (_, name: string) => {
        const value = encodeURIComponent(String(given.get(name)));
        given.delete(name);
        return value;
      }),
      this.#baseUrl,
    );
    for (const [name, value] of given) url.searchParams.set(name, String(value));
    const headers: HeadersInit = this.#apiKey ? { authorization: `Bearer ${this.#apiKey}` } : {};

    for (let attempt = 0; ; attempt++) {
      const signal = AbortSignal.timeout(this.#timeout);
      let response: Response;
      try {
        response = await this.#fetch(url, { headers, signal });
      } catch (error) {
        if (signal.aborted || attempt >= this.#maxRetries) {
          const reason = signal.aborted ? "timed out" : "failed";
          throw new RegelexError(0, { error: `The request to Regelex ${reason}: ${error}` });
        }
        await new Promise((resolve) => setTimeout(resolve, 2 ** attempt * 1000));
        continue;
      }
      if (response.ok) return response;
      if (!RETRYABLE.has(response.status) || attempt >= this.#maxRetries) {
        const body = await response.json().catch(() => null);
        throw new RegelexError(response.status, body ?? {});
      }
      await response.body?.cancel();
      await new Promise((resolve) => setTimeout(resolve, waitMs(response, attempt)));
    }
  }

  protected async get<T>(path: string, params: object): Promise<T> {
    return (await this.#send(path, params)).json() as Promise<T>;
  }

  async *#export<T>(path: string, cursorName: string, params: object): AsyncGenerator<T> {
    let cursor = (params as Record<string, unknown>)[cursorName];
    while (true) {
      const response = await this.#send(path, { ...params, [cursorName]: cursor });
      for (const line of (await response.text()).split("\n")) {
        if (line.trim()) yield JSON.parse(line) as T;
      }
      const next = response.headers.get("x-regelex-next-cursor");
      if (response.headers.get("x-regelex-has-more") !== "true" || !next || next === cursor) return;
      cursor = next;
    }
  }

  /** Changes to major EU acts and every act someone watches. */
  iterChanges(params: Query<"exportChangesNdjson"> = {}) {
    return this.#export<Schemas["ChangesExportItem"]>(
      "/api/v1/export/changes.ndjson",
      "cursor",
      params,
    );
  }

  /** Every national act Regelex holds. */
  iterNational(params: Query<"exportNationalNdjson"> = {}) {
    return this.#export<Schemas["NationalExportItem"]>(
      "/api/v1/export/national.ndjson",
      "after",
      params,
    );
  }
}

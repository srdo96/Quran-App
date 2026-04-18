/**
 * Request proxy helpers used by services/actions.
 *
 * Wraps `fetch` with a consistent base URL, JSON parsing, and error handling
 * so services don't repeat this boilerplate. The name "proxy.ts" matches the
 * project's conventional structure; it is not a Next.js middleware file.
 */
import { env } from "@/env";

export interface ProxyInit extends Omit<RequestInit, "body"> {
  body?: unknown;
  searchParams?: Record<string, string | number | undefined>;
}

export class ProxyError extends Error {
  constructor(
    public readonly status: number,
    public readonly path: string,
    message: string,
  ) {
    super(message);
    this.name = "ProxyError";
  }
}

function buildUrl(path: string, params?: ProxyInit["searchParams"]): string {
  const base = env.NEXT_PUBLIC_API_URL.replace(/\/$/, "");
  const url = path.startsWith("http") ? path : `${base}${path}`;
  if (!params) return url;
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== "") qs.set(k, String(v));
  }
  const s = qs.toString();
  return s ? `${url}?${s}` : url;
}

export async function proxyJson<T>(
  path: string,
  init: ProxyInit = {},
): Promise<T> {
  const { body, searchParams, headers, ...rest } = init;
  const url = buildUrl(path, searchParams);

  const res = await fetch(url, {
    ...rest,
    headers: {
      Accept: "application/json",
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(headers ?? {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    throw new ProxyError(res.status, path, `API ${path} -> ${res.status}`);
  }
  return (await res.json()) as T;
}

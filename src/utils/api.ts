export async function fetchJson<T>(
  url: string,
  init?: RequestInit,
  maxHtmlRetries = 2
): Promise<T> {
  let attempt = 0;

  while (true) {
    const res = await fetch(url, {
      ...init,
      headers: {
        Accept: 'application/json',
        ...(init?.headers || {}),
      },
    });

    const text = await res.text();
    const trimmed = text.trim();
    const looksLikeHtml =
      trimmed.startsWith('<') ||
      trimmed.toLowerCase().startsWith('<!doctype') ||
      trimmed.toLowerCase().startsWith('<html');

    if (looksLikeHtml) {
      if (attempt < maxHtmlRetries) {
        attempt++;
        await new Promise((r) => setTimeout(r, attempt * 900));
        continue;
      }
      throw new Error(
        `Backend returned an HTML page instead of JSON (HTTP ${res.status}). The server may still be starting up—please wait a few seconds and try again.`
      );
    }

    let data: unknown;
    try {
      data = trimmed ? JSON.parse(trimmed) : {};
    } catch {
      throw new Error(
        `Invalid JSON response from server (HTTP ${res.status}): ${trimmed.slice(0, 120)}`
      );
    }

    if (!res.ok) {
      const errMsg =
        data && typeof data === 'object' && 'error' in data && typeof (data as { error: unknown }).error === 'string'
          ? (data as { error: string }).error
          : `Request failed with HTTP ${res.status}`;
      throw new Error(errMsg);
    }

    return data as T;
  }
}

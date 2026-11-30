/**
 * Build-time fetch of the latest Plith release from GitHub. Called from Astro
 * component frontmatter so the version string and download URL rendered into
 * the static HTML always match the newest release the site is aware of.
 *
 * Failure modes (rate-limited, offline builds, GitHub outage) fall back to the
 * pinned constant below so a hiccup never breaks the deploy. Bump the constant
 * whenever you cut a release without letting the fetch fail silently forever.
 */

const FALLBACK_RELEASE: PlithRelease = {
  version: "0.4.0",
  downloadUrl: "https://github.com/berkeerdo/Plith/releases/download/v0.4.0/Plith-Setup-0.4.0.exe",
  releasePageUrl: "https://github.com/berkeerdo/Plith/releases/tag/v0.4.0",
  sizeBytes: 27_787_000,
};

export interface PlithRelease {
  version: string;
  downloadUrl: string;
  releasePageUrl: string;
  /** Size of the setup .exe in bytes, read from the release asset. */
  sizeBytes: number;
}

// Astro imports this module once per build, so the module-level cache turns every
// caller after the first into a no-network hit.
let cached: PlithRelease | null = null;

export async function loadPlithRelease(): Promise<PlithRelease> {
  if (cached) return cached;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10_000);

    // Unauthenticated GitHub API is rate-limited to 60 req/hr per IP, which
    // shared CI runners burn through in minutes; the fetch then 403s and every
    // subsequent build silently ships the fallback version. When the workflow
    // exposes GITHUB_TOKEN via `env`, we authenticate and get the 5000 req/hr
    // ceiling instead. Local dev builds without the token still work; they just
    // fall back to the anonymous limit.
    const headers: Record<string, string> = {
      "User-Agent": "plith-site-build",
      Accept: "application/vnd.github+json",
    };
    const token = process.env.GITHUB_TOKEN;
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(
      "https://api.github.com/repos/berkeerdo/Plith/releases/latest",
      {
        headers,
        signal: controller.signal,
      },
    );
    clearTimeout(timeout);

    if (!res.ok) {
      console.warn(
        `[plith-release] GitHub API returned ${res.status}; falling back to ${FALLBACK_RELEASE.version}`,
      );
      cached = FALLBACK_RELEASE;
      return cached;
    }

    const data = (await res.json()) as {
      tag_name?: string;
      html_url?: string;
      assets?: { name?: string; browser_download_url?: string; size?: number }[];
    };

    const tag = (data.tag_name ?? "").replace(/^v/i, "").trim();
    const asset = (data.assets ?? []).find(
      (a) => a.name && /^Plith-Setup-.*\.exe$/i.test(a.name),
    );

    cached = {
      version: tag || FALLBACK_RELEASE.version,
      downloadUrl: asset?.browser_download_url ?? FALLBACK_RELEASE.downloadUrl,
      releasePageUrl: data.html_url ?? FALLBACK_RELEASE.releasePageUrl,
      sizeBytes: asset?.size ?? FALLBACK_RELEASE.sizeBytes,
    };
    console.log(
      `[plith-release] using v${cached.version} from GitHub Releases`,
    );
    return cached;
  } catch (err) {
    console.warn(
      `[plith-release] fetch failed (${err instanceof Error ? err.message : String(err)}); falling back to ${FALLBACK_RELEASE.version}`,
    );
    cached = FALLBACK_RELEASE;
    return cached;
  }
}

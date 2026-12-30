export type CredentialInspection = {
  state: "absent" | "invalid" | "valid" | "trusted" | "unavailable";
  generators: string[];
  digitalSourceTypes: string[];
};

function uniqueText(values: unknown[]): string[] {
  return [...new Set(values.filter((value): value is string => typeof value === "string")
    .map((value) => value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 240)).filter(Boolean))].slice(0, 12);
}

/** Summarize SDK output without exposing raw manifests, identifiers, or file names. */
export function summarizeCredentials(store: {
  validation_state?: string | null;
  active_manifest?: string | null;
  manifests?: Record<string, { claim_generator?: string | null; claim_generator_info?: { name: string }[] | null; assertions?: { data: unknown }[] }> | null;
}): CredentialInspection {
  const active = store.active_manifest ? store.manifests?.[store.active_manifest] : undefined;
  const types: unknown[] = [];
  for (const assertion of active?.assertions ?? []) {
    const data = assertion.data;
    if (!data || typeof data !== "object" || !("actions" in data) || !Array.isArray(data.actions)) continue;
    for (const action of data.actions) {
      if (action && typeof action === "object" && "digitalSourceType" in action) types.push(action.digitalSourceType);
      if (action && typeof action === "object" && "digital_source_type" in action) types.push(action.digital_source_type);
    }
  }
  return {
    state: store.validation_state === "Trusted" ? "trusted" : store.validation_state === "Valid" ? "valid" : store.validation_state === "Invalid" ? "invalid" : "unavailable",
    generators: uniqueText([...(active?.claim_generator_info ?? []).map((item) => item.name), active?.claim_generator]),
    digitalSourceTypes: uniqueText(types),
  };
}

/** Read embedded credentials only. Remote manifests and online revocation checks are disabled. */
export async function inspectCredentials(file: Blob, format: string): Promise<CredentialInspection> {
  const empty = { generators: [], digitalSourceTypes: [] };
  try {
    const { createC2pa, Reader, Context } = await import("@contentauth/c2pa-web/inline");
    const sdk = await createC2pa();
    try {
      const context = new Context({ verify: { verifyAfterReading: true, verifyTrust: false, ocspFetch: false, remoteManifestFetch: false } });
      const reader = await Reader.fromBlob(sdk, format, file, context);
      if (!reader) return { state: "absent", ...empty };
      try {
        return summarizeCredentials(await reader.manifestStore());
      } finally {
        await reader.free();
      }
    } finally {
      sdk.dispose();
    }
  } catch {
    return { state: "unavailable", ...empty };
  }
}

export type ArtisanRecord = {
  id: string;
  name: string;
  trade: string;
  location: string;
  /** The day the skill was verified, as printed on the card. */
  verifiedOn: string;
  /** True for sample data. The interface must always label it as a demo. */
  isDemo: boolean;
};

export type LookupResult =
  | { status: "verified"; artisan: ArtisanRecord }
  | { status: "unavailable" };

/** Sample data only. This is not a real person. */
export const demoArtisan: ArtisanRecord = {
  id: "BPA-000421",
  name: "Tawanda Moyo",
  trade: "Welder & Fabricator",
  location: "Harare, Zimbabwe",
  verifiedOn: "18 Nov 2026",
  isDemo: true,
};

/**
 * Looks up an artisan by the ID printed on their card.
 *
 * Only the demo record exists today. When the artisan register is in Supabase,
 * query it here; the /verify page needs no other change. See docs/SUPABASE.md.
 */
export async function lookupArtisan(id: string): Promise<LookupResult> {
  if (id.trim().toUpperCase() === demoArtisan.id) {
    return { status: "verified", artisan: demoArtisan };
  }
  return { status: "unavailable" };
}

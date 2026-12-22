import { DEFAULT_AGENT_MINT_URL } from "@dvmkit/sdk/internal";
import { describe, expect, it } from "vitest";

import { RECOMMENDED_MINTS } from "../src/lib/mints";

describe("RECOMMENDED_MINTS", () => {
  it("recommends the mint an unconfigured wallet funds at", () => {
    expect(RECOMMENDED_MINTS.map(({ url }) => url)).toEqual(["https://mint.macadamia.cash"]);
    expect(DEFAULT_AGENT_MINT_URL).toBe(RECOMMENDED_MINTS[0].url);
  });
  it("excludes the hosted test mint from recommendations", () => {
    expect(RECOMMENDED_MINTS.some((mint) => mint.url.includes("dvmkit-testmint.fly.dev"))).toBe(false);
  });
});

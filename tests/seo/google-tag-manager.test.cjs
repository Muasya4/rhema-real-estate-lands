/* eslint-disable @typescript-eslint/no-require-imports */

const assert = require("node:assert/strict");
const { test } = require("node:test");
const {
  GoogleTagManagerConfigurationError,
  getGoogleTagManagerId,
} = require("../../src/lib/analytics/google-tag-manager.ts");

test("returns the configured GTM container ID", () => {
  const originalId = process.env.NEXT_PUBLIC_GTM_ID;

  try {
    process.env.NEXT_PUBLIC_GTM_ID = "GTM-5895W2XF";
    assert.equal(getGoogleTagManagerId(), "GTM-5895W2XF");
  } finally {
    if (originalId === undefined) {
      delete process.env.NEXT_PUBLIC_GTM_ID;
    } else {
      process.env.NEXT_PUBLIC_GTM_ID = originalId;
    }
  }
});

test("omits GTM when no container ID is configured", () => {
  const originalId = process.env.NEXT_PUBLIC_GTM_ID;

  try {
    delete process.env.NEXT_PUBLIC_GTM_ID;
    assert.equal(getGoogleTagManagerId(), null);
  } finally {
    if (originalId === undefined) {
      delete process.env.NEXT_PUBLIC_GTM_ID;
    } else {
      process.env.NEXT_PUBLIC_GTM_ID = originalId;
    }
  }
});

test("rejects malformed GTM IDs", () => {
  const originalId = process.env.NEXT_PUBLIC_GTM_ID;

  try {
    process.env.NEXT_PUBLIC_GTM_ID = "G-EXAMPLE123";
    assert.throws(
      () => getGoogleTagManagerId(),
      GoogleTagManagerConfigurationError,
    );
  } finally {
    if (originalId === undefined) {
      delete process.env.NEXT_PUBLIC_GTM_ID;
    } else {
      process.env.NEXT_PUBLIC_GTM_ID = originalId;
    }
  }
});

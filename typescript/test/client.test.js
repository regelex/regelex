import assert from "node:assert/strict";
import { test } from "node:test";
import { Regelex, RegelexError, signWebhookPayload, verifyWebhookSignature } from "@regelex/sdk";

test("client", async () => {
  const seen = [];
  const client = new Regelex({
    apiKey: "key",
    fetch: async (url, init) => {
      seen.push(init.headers);
      const path = url.pathname + url.search;
      if (seen.length === 1) return new Response("", { status: 429, headers: { "retry-after": "0" } });
      if (path.includes("missing")) {
        return Response.json({ error: "No such act", code: "not_found" }, { status: 404 });
      }
      if (path.includes("changes.ndjson")) {
        const last = path.includes("cursor=c2");
        return new Response(`{"id":${last ? 2 : 1}}\n`, {
          headers: { "x-regelex-has-more": String(!last), "x-regelex-next-cursor": "c2" },
        });
      }
      return Response.json({ path });
    },
  });
  assert.deepEqual(await client.getText({ celex: "32016R0679", address: "art_17" }), {
    path: "/api/v1/text?celex=32016R0679&address=art_17",
  });
  assert.equal(seen.length, 2);
  assert.equal(seen[0].authorization, "Bearer key");
  assert.deepEqual(await client.getVote({ identifier: "a/b" }), { path: "/api/v1/votes/a%2Fb" });
  const ids = [];
  for await (const event of client.iterChanges()) ids.push(event.id);
  assert.deepEqual(ids, [1, 2]);
  await assert.rejects(
    client.getAct({ celex: "missing" }),
    (error) => error instanceof RegelexError && error.status === 404 && error.code === "not_found",
  );
});

test("a dropped connection is retried and a timeout is not", async () => {
  let calls = 0;
  const flaky = new Regelex({
    fetch: async () => {
      if (++calls === 1) throw new TypeError("fetch failed");
      return Response.json({ ok: true });
    },
  });
  assert.deepEqual(await flaky.getStatus(), { ok: true });
  assert.equal(calls, 2);

  let slowCalls = 0;
  const slow = new Regelex({
    timeout: 20,
    fetch: (_, { signal }) => {
      slowCalls++;
      const alive = setTimeout(() => {}, 1000);
      return new Promise((_, reject) =>
        signal.addEventListener("abort", () => (clearTimeout(alive), reject(signal.reason))),
      );
    },
  });
  await assert.rejects(
    slow.getStatus(),
    (error) => error instanceof RegelexError && error.status === 0 && /timed out/.test(error.message),
  );
  assert.equal(slowCalls, 1);
});

test("webhook", async () => {
  const header = await signWebhookPayload("{}", "secret", 1000);
  assert(await verifyWebhookSignature("{}", header, "secret", { now: 1000 }));
  assert(!(await verifyWebhookSignature("{ }", header, "secret", { now: 1000 })));
  assert(!(await verifyWebhookSignature("{}", header, "secret", { now: 9000 })));
});

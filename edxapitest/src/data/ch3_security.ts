import { Chapter } from '../types';

export const ch3Security: Chapter = {
  id: 'ch-api-security',
  number: 3,
  title: 'Auth Flows, RBAC & API Security Testing',
  subtitle: 'OAuth 2.1 + PKCE, token rotation, BOLA/IDOR, fuzzing/CORS & HMAC webhooks',
  description:
    'Think like an attacker in CI before real attackers find your API: test JWT & OAuth 2.1 lifecycles, refresh token rotation, cross-tenant BOLA/IDOR isolation, rate limiting, CORS headers, and webhook HMAC verification.',
  level: 'Intermediate',
  iconName: 'ShieldAlert',
  color: '#f43f5e',
  gradient: 'from-rose-500 to-pink-600',
  topics: [
    {
      id: 'auth-flows-jwt-oauth-pkce',
      title: 'Testing Auth Flows: API Keys, Basic Auth, Bearer JWT & OAuth 2.1 + PKCE',
      subtitle: 'Proving unauthenticated, malformed, and wrong-audience tokens are rejected cleanly',
      chapterId: 'ch-api-security',
      level: 'Intermediate',
      estimatedMinutes: 13,
      summary:
        'Authentication bugs expose entire APIs in one deploy. Test **missing tokens**, **malformed prefixes**, **tampered JWT signatures**, **`alg: none`**, **wrong `aud`/`iss` claims**, and **OAuth 2.1 + PKCE** state/code_verifier checks.',
      realWorldScenarioTitle: 'Forged JWT Passed Without Signature Verification',
      realWorldScenarioDescription:
        'A middleware called `jwt.decode()` instead of `jwt.verify()`. A negative API test sending a modified payload with a garbage signature caught the critical bypass immediately.',
      mentalModelAnalogy:
        'Always test the bouncer with: no ID, expired ID, photocopied ID, and someone else’s ID — not just a valid VIP pass.',
      underTheHoodNotes: [
        'Expect **`401 Unauthorized`** whenever credentials are missing, expired, or invalidly signed.',
        'Include `WWW-Authenticate: Bearer` header on 401 responses for standards compliance.',
        'For OAuth 2.1 + PKCE, assert authorization codes fail when paired with the wrong `code_verifier` or reused twice.'
      ],
      keyTakeaways: [
        'Test missing token, garbage token, tampered signature, and wrong issuer/audience.',
        'Never store real JWT secrets in test repos — sign negative test tokens with a throwaway key.',
        'Assert OAuth authorization codes are single-use and bound to `code_challenge`.'
      ],
      codeSample: {
        title: 'Negative JWT Verification Suite',
        description: 'Confirm protected endpoints reject missing and tampered tokens.',
        language: 'python',
        code: `@pytest.mark.parametrize("header", [
    {},
    {"Authorization": "Bearer garbage.token.here"},
    {"Authorization": "Basic not-a-jwt"},
])
def test_protected_endpoint_rejects_bad_auth(client, header):
    res = client.get("/v1/account", headers=header)
    assert res.status_code == 401`
      },
      quiz: [
        {
          id: 'q-api-3-1',
          question: 'What happens if a backend accidentally calls `jwt.decode()` instead of `jwt.verify()`?',
          options: [
            'Tokens run faster with full security',
            'Attackers can forge arbitrary claims/roles without knowing the signing secret',
            'Only GET requests work',
            'Cookies expire immediately'
          ],
          correctIndex: 1,
          explanation: '`decode()` only base64-parses JSON without verifying cryptographic signatures.'
        },
        {
          id: 'q-api-3-2',
          question: 'What status code should a protected endpoint return when the `Authorization` header is completely missing?',
          options: ['`200 OK`', '`401 Unauthorized`', '`404 Not Found`', '`500 Internal Server Error`'],
          correctIndex: 1,
          explanation: '`401` signals missing or invalid authentication credentials.'
        }
      ],
      badgeReward: 'Auth Gatekeeper',
      playgroundType: 'security'
    },
    {
      id: 'refresh-token-rotation-revocation',
      title: 'Refresh Token Rotation, Expired Tokens & Session Revocation Checks',
      subtitle: 'Proving logout actually invalidates sessions and replayed refresh tokens get burned',
      chapterId: 'ch-api-security',
      level: 'Intermediate',
      estimatedMinutes: 12,
      summary:
        'A secure session lifecycle proves **expired access tokens return `401`**, **`POST /logout` revokes the refresh token**, and **refresh token rotation** invalidates the old refresh token the moment a new pair is issued.',
      realWorldScenarioTitle: 'Old Refresh Token Worked Weeks After Password Reset',
      realWorldScenarioDescription:
        'Logout only cleared the frontend cookie while leaving the refresh token active in Redis. An automated test calling `/refresh` after `/logout` caught the gap instantly.',
      mentalModelAnalogy:
        'Like changing the hotel keycard lock at checkout — the old card must stop opening the door immediately, even if someone kept a copy.',
      underTheHoodNotes: [
        'Test reuse detection: using a *previously rotated* refresh token should return `401` and revoke the token family.',
        'Verify short access-token TTLs (5–15 min) paired with revocable refresh tokens.',
        'Test that password reset revokes all active sessions across devices.'
      ],
      keyTakeaways: [
        'Always verify `/refresh` fails after `/logout` or password reset.',
        'Assert old refresh tokens cannot be reused after rotation.',
        'Test expired access tokens explicitly (short test TTL or injected clock).'
      ],
      codeSample: {
        title: 'Testing Refresh Token Rotation & Logout Revocation',
        description: 'Verify rotated old token and logged-out token both return 401.',
        language: 'python',
        code: `tokens = auth_api.login("qa@edxpro.in", pwd)
rotated = auth_api.refresh(tokens["refresh_token"])
assert rotated.status_code == 200

# Old refresh token MUST now be invalid!
replay = auth_api.refresh(tokens["refresh_token"])
assert replay.status_code == 401

# Logout revokes active refresh token too
auth_api.logout(rotated.json()["refresh_token"])
assert auth_api.refresh(rotated.json()["refresh_token"]).status_code == 401`
      },
      quiz: [
        {
          id: 'q-api-3-3',
          question: 'In refresh token rotation, what must happen if an old already-used refresh token is sent again?',
          options: [
            'Issue a third valid token',
            'Reject it with `401` (and ideally revoke the token family due to suspected theft)',
            'Return `204 No Content`',
            'Extend its expiry by 30 days'
          ],
          correctIndex: 1,
          explanation: 'Single-use rotation detects replay attacks and limits blast radius.'
        },
        {
          id: 'q-api-3-4',
          question: 'Why isn’t clearing `localStorage` on the frontend enough for secure logout?',
          options: [
            'localStorage cannot store strings',
            'If the server doesn’t revoke the refresh token, a stolen copy remains valid until expiry',
            'Browsers ignore logout buttons',
            'JWTs expire in 1 millisecond'
          ],
          correctIndex: 1,
          explanation: 'True logout must revoke server-side session/refresh state.'
        }
      ],
      badgeReward: 'Session Warden',
      playgroundType: 'security'
    },
    {
      id: 'rbac-bola-idor-testing',
      title: 'RBAC & Multi-Tenant Testing: Defeating BOLA / IDOR Across Users',
      subtitle: 'Automating the #1 OWASP API Security vulnerability across roles and tenants',
      chapterId: 'ch-api-security',
      level: 'Intermediate',
      estimatedMinutes: 14,
      summary:
        '**BOLA (Broken Object Level Authorization / IDOR)** is the **#1 OWASP API risk**: User A guesses or swaps `orderId` to read User B’s invoice! Automated cross-user/cross-tenant tests guarantee every single endpoint enforces object ownership.',
      realWorldScenarioTitle: 'Tenant A Downloaded Tenant B’s Invoices by Changing `?id=`',
      realWorldScenarioDescription:
        'A route checked `if (!user.loggedIn)` but forgot `AND order.tenant_id == user.tenant_id`. One automated two-user test caught it across 14 endpoints immediately.',
      mentalModelAnalogy:
        'Your hotel keycard passes the lobby (`401` auth check) — now prove it *cannot* unlock room #402 (`403/404` BOLA check).',
      underTheHoodNotes: [
        'Returning `404 Not Found` (instead of `403`) on cross-tenant IDs prevents attackers from enumerating whether an ID exists.',
        'Build a small **role matrix**: `guest`, `member_tenant_a`, `admin_tenant_a`, `member_tenant_b`.',
        'Test `PUT`/`PATCH`/`DELETE` too — many teams only test `GET` and miss horizontal write bugs!'
      ],
      keyTakeaways: [
        'Write an explicit cross-tenant test (`Token A -> Resource B => 403 or 404`) for every sensitive route.',
        'Cover reads (`GET`) AND writes (`PATCH`/`DELETE`) across roles.',
        'Test vertical privilege escalation (`member -> admin-only endpoint => 403`).'
      ],
      codeSample: {
        title: 'Cross-Tenant BOLA / IDOR Regression Test',
        description: 'Prove Tenant A cannot read or delete Tenant B’s order.',
        language: 'python',
        code: `def test_bola_cross_tenant_blocked(client, tenant_a_jwt, tenant_b_order_id):
    headers = {"Authorization": f"Bearer {tenant_a_jwt}"}

    get_res = client.get(f"/v1/orders/{tenant_b_order_id}", headers=headers)
    assert get_res.status_code in (403, 404)

    del_res = client.delete(f"/v1/orders/{tenant_b_order_id}", headers=headers)
    assert del_res.status_code in (403, 404)`
      },
      quiz: [
        {
          id: 'q-api-3-5',
          question: 'What is BOLA (Broken Object Level Authorization / IDOR)?',
          options: [
            'A slow CSS animation',
            'When an authenticated user accesses or modifies another user’s/tenant’s resource by changing its ID',
            'A DNS timeout',
            'A missing favicon'
          ],
          correctIndex: 1,
          explanation: 'BOLA occurs when ownership/tenant authorization isn’t verified on the target object itself.'
        },
        {
          id: 'q-api-3-6',
          question: 'Why do many security-conscious APIs return `404` instead of `403` for cross-tenant resource lookups?',
          options: [
            '403 is deprecated',
            'Returning `404` avoids confirming to an attacker whether another tenant’s ID actually exists',
            '404 skips authentication',
            'Browsers cache 404 forever'
          ],
          correctIndex: 1,
          explanation: 'Hiding resource existence defeats ID enumeration attacks.'
        }
      ],
      badgeReward: 'BOLA Hunter',
      playgroundType: 'security'
    },
    {
      id: 'fuzzing-rate-limit-cors-audits',
      title: 'Input Fuzzing, Injection Probes, Rate Limit (429) & CORS Header Audits',
      subtitle: 'Automated checks for SQLi/XSS markers, throttling bursts, and wildcard CORS leaks',
      chapterId: 'ch-api-security',
      level: 'Intermediate',
      estimatedMinutes: 12,
      summary:
        'Add lightweight **security smoke checks** right into CI: probe string fields with benign SQLi/XSS strings, fire a small burst to confirm **`429 Too Many Requests`**, and verify authenticated endpoints never emit `Access-Control-Allow-Origin: *` with credentials.',
      realWorldScenarioTitle: 'Misconfigured CORS Allowed Any Website to Read User Profiles',
      realWorldScenarioDescription:
        'A wildcard CORS helper accidentally reflected any incoming `Origin:` header alongside `Access-Control-Allow-Credentials: true`. One header assertion caught it instantly.',
      mentalModelAnalogy:
        'Test the fire sprinkler (`429`), check the door lock (`CORS`), and rattle the window frames (`fuzz inputs`) before opening the store.',
      underTheHoodNotes: [
        'Use **safe benign probes** only (`\' OR 1=1 --`, `<script>alert(1)</script>`) — never run destructive fuzzers against prod.',
        'Confirm `429` responses include a helpful `Retry-After` header.',
        'Verify `Content-Type: application/json` plus `X-Content-Type-Options: nosniff` on API replies.'
      ],
      keyTakeaways: [
        'Never allow reflected arbitrary `Origin` with `Access-Control-Allow-Credentials: true`.',
        'Verify rate-limiting fires `429` + `Retry-After` on auth and expensive endpoints.',
        'Check injection probes never cause `500` SQL syntax errors or unescaped reflection.'
      ],
      codeSample: {
        title: 'CORS Reflection & Rate-Limit Smoke Assertions',
        description: 'Catch dangerous wildcard/reflected CORS and missing throttling.',
        language: 'python',
        code: `def test_cors_blocks_evil_origin(client):
    res = client.get("/v1/account", headers={"Origin": "https://evil.example"})
    assert res.headers.get("access-control-allow-origin") != "https://evil.example"
    assert not (
        res.headers.get("access-control-allow-origin") == "*"
        and res.headers.get("access-control-allow-credentials") == "true"
    )`
      },
      quiz: [
        {
          id: 'q-api-3-7',
          question: 'Which HTTP header combination is a classic CORS misconfiguration on authenticated APIs?',
          options: [
            '`Content-Type: application/json`',
            'Reflecting an arbitrary `Origin` header together with `Access-Control-Allow-Credentials: true`',
            '`Cache-Control: no-store`',
            '`Retry-After: 60`'
          ],
          correctIndex: 1,
          explanation: 'Allowing arbitrary origins with credentials lets malicious sites read authenticated responses.'
        },
        {
          id: 'q-api-3-8',
          question: 'Which response header should accompany a `429 Too Many Requests` status?',
          options: ['`Set-Cookie`', '`Retry-After`', '`Location`', '`ETag`'],
          correctIndex: 1,
          explanation: '`Retry-After` tells well-behaved clients how long to wait before retrying.'
        }
      ],
      badgeReward: 'Security Auditor',
      playgroundType: 'security'
    },
    {
      id: 'webhook-hmac-replay-duplicates',
      title: 'Validating Webhook Signatures (HMAC), Replay Windows & Duplicate Delivery',
      subtitle: 'Testing signed inbound events, stale timestamps, and idempotent webhook handlers',
      chapterId: 'ch-api-security',
      level: 'Intermediate',
      estimatedMinutes: 13,
      summary:
        'Webhook endpoints are public URLs — anyone can POST fake `"payment.succeeded"` events unless verified with **HMAC-SHA256 signatures**, a **strict timestamp replay window** (e.g. ≤ 5 min), and **event-ID deduplication**.',
      realWorldScenarioTitle: 'Forged Webhook Marked Unpaid Orders as "PAID"',
      realWorldScenarioDescription:
        'A staging webhook handler parsed JSON before verifying the signature header. Automated tests sending tampered bodies and stale timestamps closed the hole completely.',
      mentalModelAnalogy:
        'A wax seal (`HMAC`) proves the letter wasn’t altered; the postmark (`timestamp`) prevents reusing last month’s check; the check number (`event_id`) stops double-cashing.',
      underTheHoodNotes: [
        'Verify HMAC against the **raw unparsed request bytes** using a constant-time comparison (`hmac.compare_digest`).',
        'Test 4 cases: valid signature (`200`), 1-char tampered body (`401`/`403`), expired timestamp >5m (`401`), and duplicate `event_id` (`200` no-op!).',
        'Remember: Stripe/GitHub deliver webhooks **at-least-once** — duplicates are normal!'
      ],
      keyTakeaways: [
        'Always verify valid, tampered, expired-timestamp, and duplicate webhook deliveries.',
        'Compute HMAC over the raw request body bytes + timestamp header.',
        'Ensure duplicate `event_id` deliveries are idempotent no-ops returning `200`.'
      ],
      codeSample: {
        title: 'Signing & Testing an Inbound Webhook (Python)',
        description: 'Verify valid signature passes and tampered body is rejected.',
        language: 'python',
        code: `def sign(secret: str, ts: str, raw_body: str) -> str:
    msg = f"{ts}.{raw_body}".encode()
    return hmac.new(secret.encode(), msg, hashlib.sha256).hexdigest()

ts = str(int(time.time()))
body = '{"event_id":"evt_1","type":"payment.succeeded"}'
sig = sign(SECRET, ts, body)

assert client.post("/webhooks", content=body, headers={"X-Sig": sig, "X-Ts": ts}).status_code == 200
# Tamper 1 byte -> MUST reject!
assert client.post("/webhooks", content=body + " ", headers={"X-Sig": sig, "X-Ts": ts}).status_code == 401`
      },
      quiz: [
        {
          id: 'q-api-3-9',
          question: 'Why must webhook HMAC signatures be verified against the RAW request body bytes?',
          options: [
            'JSON cannot be hashed',
            'Re-serializing parsed JSON changes whitespace/key order and breaks the cryptographic signature check',
            'Browsers strip headers',
            'It speeds up TLS'
          ],
          correctIndex: 1,
          explanation: 'Even one extra space invalidates an HMAC signature; always verify exact raw bytes.'
        },
        {
          id: 'q-api-3-10',
          question: 'What should a webhook endpoint do when it receives the exact same valid `event_id` a second time?',
          options: [
            'Process the payment twice',
            'Treat it as an idempotent no-op and return `200 OK` without duplicating side effects',
            'Crash with 500',
            'Disable HMAC verification'
          ],
          correctIndex: 1,
          explanation: 'Webhook senders use at-least-once delivery, so handlers must deduplicate cleanly.'
        }
      ],
      badgeReward: 'Webhook Defender',
      playgroundType: 'security'
    }
  ]
};

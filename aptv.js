/*
 * APTV Pro entitlement rewrite for Quantumult X.
 * Logic restored 2026-12-15 from the obfuscated upstream script
 * https://raw.githubusercontent.com/89996462/Quantumult-X/main/ycdz/APTV.js
 * (via deezertidal aptv.conf). Upstream replaced the whole RevenueCat
 * subscriber object with a hardcoded 2022 snapshot; this version only
 * injects the pro entitlement/subscription into the real response and
 * preserves the original subscriber fields. No network requests, no eval.
 * Note: api.revenuecat.com is shared by many apps; if another app's
 * subscription state looks wrong, disable this rule first.
 */
var obj = JSON.parse($response.body);
if (obj && obj.subscriber) {
  var now = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
  obj.subscriber.subscriptions = obj.subscriber.subscriptions || {};
  obj.subscriber.entitlements = obj.subscriber.entitlements || {};
  obj.subscriber.subscriptions["com.kimen.aptvpro.lifetime"] = {
    is_sandbox: false,
    ownership_type: "PURCHASED",
    billing_issues_detected_at: null,
    period_type: "normal",
    expires_date: null,
    grace_period_expires_date: null,
    unsubscribe_detected_at: null,
    original_purchase_date: now,
    purchase_date: now,
    store: "app_store"
  };
  obj.subscriber.entitlements["pro"] = {
    grace_period_expires_date: null,
    purchase_date: now,
    product_identifier: "com.kimen.aptvpro.lifetime",
    expires_date: null
  };
  $done({ body: JSON.stringify(obj) });
} else {
  $done({});
}

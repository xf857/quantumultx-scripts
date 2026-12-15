/*
 * PornHub Premium request-header rewrite for Quantumult X.
 * Source: https://raw.githubusercontent.com/yqc007/QuantumultX/master/PornHubPremiumCrack.js
 *         (Hausd0rff, 2022-03-09; fetched & statically deobfuscated 2026-12-15)
 * Deobfuscation: jsjiami v5 string table (Base64 + RC4) fully decoded offline;
 *   upstream code was NOT executed. No network request, no eval, no $prefs,
 *   no runtime loading in the original. The shrtm.nu / t.me links in the
 *   original header are comments only and were dropped.
 * Logic (equivalent to original): overwrite Authorization, Cookie and
 *   User-Agent on cn.pornhubpremium.com requests with the values below,
 *   pass all other headers through unchanged.
 * WARNING: Authorization/Cookie below are the upstream author's embedded
 *   2022 session values, copied verbatim for equivalence. They overwrite
 *   your own login on that host, are very likely expired, and publishing
 *   this file republishes those credentials under your account.
 * Fixes vs original: null guards (missing $request/headers -> pass through),
 *   headers copied instead of mutated, dead anti-tamper IIFE removed.
 */
var PH_AUTHORIZATION = "identify_v1 45aebf2239f533611b172a8ecff036a3";
var PH_COOKIE = "etavt={\"ph61f427728a324\":\"7_5_NA_NA|0\"}; _gat=1; _ga=GA1.2.274774388.1645787757; _gid=GA1.2.65127171.1646922491; fg_1f595a21748e9a93d04690b86a079a2a=71027.100000; atatusScript=hide; expiredEnterModalShown=1; il=v1NblKgrdMc-I75Uo9atlQsw3EfRSnzfZcqFoLgyNXMEoxNjQ3MDkzODgwSW5lV25raXBnM1NGbmkwYmRuMzlqOVJISXY5b0dYWTlmYU1fNFdiMw..; bs=wfiadkwicwdzof7ofg9y3ydvvn42qko6; platform=tablet; ua=02d9fcce99753adf438308c47e023073; local_storage=1; ats_jp_vkey=ph6102a34319fee; ats=eyJhIjoyNiwibiI6MywicyI6MiwiZSI6ODAwMCwicCI6NSwiY24iOiJOb3RfTWVtYmVyX0xvZ2luX0MwMDBfNDJfMV80MiJ9; fg_fcf2e67d6468e8e1072596aead761f2b=83562.100000; ss=451736895113463680";
var PH_USER_AGENT = "Mozilla/5.0 (iPhone; CPU iPhone OS 12_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/12.1.2 Mobile/15E148 Safari/604.1";

(function () {
  try {
    if (typeof $request === "undefined" || !$request || !$request.headers || typeof $request.headers !== "object") {
      $done({});
      return;
    }
    var headers = {};
    for (var k in $request.headers) headers[k] = $request.headers[k];
    headers["Authorization"] = PH_AUTHORIZATION;
    headers["Cookie"] = PH_COOKIE;
    headers["User-Agent"] = PH_USER_AGENT;
    $done({ headers: headers });
  } catch (e) {
    $done({});
  }
})();

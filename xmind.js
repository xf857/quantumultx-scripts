/*
 * Xmind subscription response rewrite for Quantumult X.
 * Source: I-am-R-E/Functional-Store-Hub Xmind/Script/Xmind.js (2022.08.13)
 * https://raw.githubusercontent.com/I-am-R-E/Functional-Store-Hub/Master/Xmind/Script/Xmind.js
 * Copied 2026-12-15, obfuscated variable names restored, logic unchanged.
 * No network requests, no eval. Only rewrites the local response body.
 */
var body = JSON.parse($response.body);
body.license.status = 'sub';
body.license.expireTime = 1893456000000; // 2029-12-31T16:00:00Z
$done({ body: JSON.stringify(body) });

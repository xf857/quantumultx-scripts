/*
 * TIDAL HiFi Plus rewrite for Quantumult X (subscription + playback).
 * Sources (Hausd0rff, 2022-08-05; fetched & statically deobfuscated 2026-12-15):
 *   - subscription (plaintext upstream):
 *     https://raw.githubusercontent.com/yqc007/QuantumultX/master/TIDALHiFiPlusCrack.js
 *   - playback (jsjiami v5 obfuscated upstream, Base64 + RC4 string table
 *     fully decoded offline; upstream code was NOT executed):
 *     https://raw.githubusercontent.com/yqc007/QuantumultX/master/TidalHiFiPlusCrack.js
 * No eval, no third-party exfiltration, no runtime loading in either original.
 *   The only network calls are to TIDAL's own auth.tidal.com / api.tidal.com.
 *   t.cn / t.me links in the original headers are comments only, dropped.
 * Logic:
 *   1) /v1/users/<id>/subscription (script-response-body): return a fixed
 *      PREMIUM_PLUS / HI_RES subscription JSON, ignoring the real response.
 *   2) /v1/tracks/<id>/playbackinfopostpaywall (script-analyze-echo-response):
 *      re-request the playback URL with the cached Authorization from
 *      $prefs["TidalRauth"]; on success (audioQuality, no status) echo it
 *      back as HTTP 200 JSON. Otherwise refresh the token at
 *      auth.tidal.com with the embedded refresh_token/client_secret below,
 *      cache "token_type access_token" to $prefs["TidalRauth"], retry once,
 *      and echo on success; notify + pass through on failure.
 * WARNING: the Bearer token / refresh_token / client_secret below are the
 *   upstream author's embedded 2022 account credentials (scope includes
 *   w_usr+w_sub), copied verbatim for equivalence. Very likely revoked;
 *   publishing this file republishes those credentials under your account.
 * Fixes vs original: null/JSON-parse guards (original could throw and hang),
 *   retry after refresh now actually uses the new Authorization (original
 *   re-sent the stale header captured at start), garbled notify titles
 *   normalised to "TIDAL", dead anti-tamper IIFE removed.
 */
var TIDAL_AUTH_URL = "https://auth.tidal.com/v1/oauth2/token?countryCode=GB&deviceType=PHONE&locale=en";
var TIDAL_AUTH_BEARER = "Bearer eyJraWQiOiJ2OU1GbFhqWSIsImFsZyI6IkVTMjU2In0.eyJ0eXBlIjoibzJfYWNjZXNzIiwidWlkIjoxODgxODMwODgsInNjb3BlIjoid19zdWIgcl91c3Igd191c3IiLCJnVmVyIjowLCJzVmVyIjowLCJjaWQiOjUzNzcsImN1ayI6IjZCMTk0MzhELTlGRDQtNDBCRi1BMDQyLThBQjk1MEU2REMzMCIsImV4cCI6MTY1OTEwMzc3Mywic2lkIjoiMjVmMjVhN2UtNzliNC00OGQ5LTkzMjAtOGYwNjA1ZDkzNjQxIiwiaXNzIjoiaHR0cHM6Ly9hdXRoLnRpZGFsLmNvbS92MSJ9.JF-VBPO4MLiQrsUhy7pZGzb02L8Kxs2lRJWH47JkfRF-LwLCh0T5bb_DsMfK4yRSZeEOCGyBMZiRJjHdy2HKWg";
var TIDAL_REFRESH_BODY = "client_id=1MV2MrP38hSCPnzi&scope=r_usr+w_usr+w_sub&grant_type=refresh_token&refresh_token=eyJraWQiOiJoUzFKYTdVMCIsImFsZyI6IkVTNTEyIn0.eyJ0eXBlIjoibzJfcmVmcmVzaCIsInVpZCI6MTg4MTgzMDg4LCJzY29wZSI6Indfc3ViIHJfdXNyIHdfdXNyIiwiY2lkIjo1Mzc3LCJzVmVyIjowLCJnVmVyIjowLCJjdWsiOiI2QjE5NDM4RC05RkQ0LTQwQkYtQTA0Mi04QUI5NTBFNkRDMzAiLCJpc3MiOiJodHRwczovL2F1dGgudGlkYWwuY29tL3YxIn0.ALte9U0cxwjQiZbezck17NU06NzPKiWTMUCCjvjokrS56ROWB-8KxBWz9FHjuTSYi0mNkTM6xjsLsHc9zWt1ktlKAOabzNQaf2XzmuQ6Kqpc0YXP-zkomphSGvg0qwLd83ZP1lBrHn1cHcHDPrRUB6EFKm7g_-BhhXVmOyDOAOXhUZTL&client_secret=BoE3sn8BqFe25VvEquEMRj0U3w0OBpkqZBbyZlIwPh8=&appMode=ios";
var TIDAL_CLIENT_ID = "1MV2MrP38hSCPnzi";
var TIDAL_UA = "TIDAL/4478 CFNetwork/1206 Darwin/20.1.0";
var ECHO_HEADERS = { "Connection": "keep-alive", "Content-Type": "application/json;charset=UTF-8" };

function notify(msg) {
  if (typeof $notify === "function") $notify("TIDAL", msg, "");
}
function parseJSON(s) {
  try { return JSON.parse(s); } catch (e) { return null; }
}
function echo(body) {
  $done({ status: "HTTP/1.1 200 OK", headers: ECHO_HEADERS, body: body });
}
function isPlaybackOK(obj) {
  return !!obj && !obj.status && !!obj.audioQuality;
}

(function () {
  var url = (typeof $request !== "undefined" && $request && $request.url) || "";

  if (/\/v1\/users\/\d+\/subscription/.test(url)) {
    $done({
      body: JSON.stringify({
        "status": "ACTIVE",
        "canGetTrial": false,
        "startDate": "2019-09-28T09:09:09.000+0000",
        "subscription": { "type": "PREMIUM_PLUS", "offlineGracePeriod": 999999 },
        "premiumAccess": true,
        "paymentType": "ADYEN_CREDIT_CARD",
        "paymentOverdue": false,
        "highestSoundQuality": "HI_RES",
        "validUntil": "2999-09-28T09:09:09.000+0000"
      })
    });
    return;
  }

  if (!/\/v1\/tracks\/\d+\/playbackinfopostpaywall/.test(url) ||
      typeof $task === "undefined" || !$task || typeof $task.fetch !== "function") {
    $done({});
    return;
  }

  var cachedAuth = null;
  try { cachedAuth = $prefs.valueForKey("TidalRauth"); } catch (e) {}
  var playbackHeaders = {
    "Accept": "*/*",
    "Accept-Encoding": "gzip, deflate, br",
    "Connection": "keep-alive",
    "Host": "api.tidal.com",
    "User-Agent": TIDAL_UA,
    "Accept-Language": "zh-cn",
    "X-Tidal-Token": TIDAL_CLIENT_ID
  };
  if (cachedAuth) playbackHeaders["Authorization"] = cachedAuth;
  var playbackReq = { url: url, method: "GET", headers: playbackHeaders, body: "" };

  function handlePlayback(resp, isRetry) {
    var obj = resp && parseJSON(resp.body);
    if (isPlaybackOK(obj)) { echo(resp.body); return; }
    if (isRetry) {
      if (obj && obj.status) {
        if (String(obj.subStatus) === "11003") notify("Tidal参数过期!");
        else if (String(obj.subStatus) === "5003") notify("Tidal账号过期!");
        else notify("Tidal未知错误!");
      } else {
        notify("Tidal未知错误!");
      }
      $done();
      return;
    }
    refresh();
  }

  function refresh() {
    var req = {
      url: TIDAL_AUTH_URL,
      method: "POST",
      headers: {
        "Accept-Encoding": "gzip, deflate, br",
        "Connection": "keep-alive",
        "User-Agent": TIDAL_UA,
        "Authorization": TIDAL_AUTH_BEARER,
        "X-Tidal-Token": TIDAL_CLIENT_ID
      },
      body: TIDAL_REFRESH_BODY
    };
    $task.fetch(req).then(function (resp) {
      var obj = resp && parseJSON(resp.body);
      if (!obj || !obj.access_token || !obj.token_type) {
        notify("Tidal接口刷新错误!");
        $done();
        return;
      }
      var auth = obj.token_type + " " + obj.access_token;
      try { $prefs.setValueForKey(auth, "TidalRauth"); } catch (e) {}
      playbackHeaders["Authorization"] = auth; // fix: original retried with stale header
      $task.fetch(playbackReq).then(
        function (r2) { handlePlayback(r2, true); },
        function (err) { notify("Tidal请求超时!"); $done(); }
      );
    }, function (err) {
      notify("Tidal请求超时!");
      $done();
    });
  }

  $task.fetch(playbackReq).then(
    function (resp) { handlePlayback(resp, false); },
    function (err) { notify("Tidal请求超时!"); $done(); }
  );
})();

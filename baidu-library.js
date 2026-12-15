/*
 * Baidu Wenku VIP response rewrite for Quantumult X.
 * Source: https://raw.githubusercontent.com/510004015/Quantumult_X/Remote/Premium/BaiduLibrary.conf
 * Fetched 2026-12-15. Modified: extracted from the self-referencing .conf
 * (rules inlined in config) and preserves the account's own uid instead
 * of the upstream hardcoded author uid. No network requests, no eval.
 */
var url = $request.url;
var modified = JSON.parse($response.body);
if (url.indexOf('/user/getinfo') != -1 && modified.data && modified.data.vip) {
  var uid = modified.data.vip.base_vip_info && modified.data.vip.base_vip_info.uid;
  modified.data.vip.base_vip_info = {"end_time":4070880000,"is_vip":1,"pro_total":0,"start_time":1672502400,"type":2,"remain_day":365,"normal_total":0};
  if (uid !== undefined) modified.data.vip.base_vip_info.uid = uid;
}
if (url.indexOf('/doc/getdocdownloadcopywriter') != -1 && modified.data) {
  modified.data.copywriter2 = "";
  modified.data.downloadStatus = 21;
}
$done({ body: JSON.stringify(modified) });

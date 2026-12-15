/*
 * Baidu Netdisk membership response rewrite for Quantumult X.
 * Based on NobyDa/Script BaiduCloud.js logic, rewritten 2026-12-15:
 * dynamic timestamps instead of hardcoded ones.
 * No network requests, no eval. Only rewrites the local response body.
 *
 * [rewrite_local]
 * https:\/\/pan\.baidu\.com\/rest\/\d\.\d\/membership\/user url script-response-body https://raw.githubusercontent.com/xf857/quantumultx-scripts/main/baidu-cloud.js
 *
 * [mitm]
 * hostname = pan.baidu.com
 */

if ($response.body) {
    var now = Math.floor(Date.now() / 1000);
    var start = now - 86400 * 365;
    var end = now + 86400 * 365 * 10;
    $done({
        body: JSON.stringify({
            "product_infos": [{
                "product_id": "5310897792128633390",
                "start_time": start,
                "end_time": end,
                "buy_time": String(start),
                "cluster": "offlinedl",
                "detail_cluster": "offlinedl",
                "product_name": "gz_telecom_exp"
            }, {
                "product_name": "svip2_nd",
                "product_description": "超级会员",
                "function_num": 0,
                "start_time": start,
                "buy_description": "",
                "buy_time": 0,
                "product_id": "1",
                "auto_upgrade_to_svip": 0,
                "end_time": end,
                "cluster": "vip",
                "detail_cluster": "svip",
                "status": 0
            }],
            "currenttime": now,
            "reminder": {
                "reminderWithContent": [],
                "advertiseContent": []
            },
            "request_id": 7501873289383874371
        })
    });
} else {
    $done({});
}

/******************************
问真八字解锁钻石会员（还原修正版）

来源：yqc007/QuantumultX WzbzDiamondVipCrack.js（作者 Hausd0rff，2023-02-28）
还原说明：原脚本为 javascript-obfuscator 字符串数组混淆，2026-12-15 逐段还原为可读代码，
逻辑与原脚本等价：改 data.adtype=0、data.vipLevel=3、data.vipTipsType=0、
data.expires='2999-11-28 06:06:06'。审计结论：无网络请求、无 eval、无数据外传、不抓凭证。
修正：加空值守卫——响应非 JSON 或无 data 对象时原样放行，避免脚本报错中断。

[rewrite_local]
^https?:\/\/bzpp2\.iwzbz\.com\/api\/v1\.1\/user\/getpwnewios url script-response-body https://raw.githubusercontent.com/xf857/quantumultx-scripts/main/wenzhen.js

[mitm]
hostname = bzpp2.iwzbz.com
*******************************/

let body = $response.body;
try {
  const objc = JSON.parse(body);
  if (objc && typeof objc.data === "object" && objc.data !== null) {
    objc.data.adtype = 0;
    objc.data.vipLevel = 3;
    objc.data.vipTipsType = 0;
    objc.data.expires = "2999-11-28 06:06:06";
    body = JSON.stringify(objc);
  }
} catch (e) {
  // 非 JSON 响应原样放行
}
$done({ body });

# quantumultx-scripts

Quantumult X scripts, personal use.

Pinned copies of third-party scripts used in a personal Quantumult X
configuration, hosted here so upstream changes do not silently alter
what runs on the device. Each file header records its source URL and
fetch date. Updates are manual: review upstream, then replace the copy.

## Scripts

| File | Function | Source |
| --- | --- | --- |
| baidu-cloud.js | Baidu Netdisk membership response rewrite (dynamic timestamps) | Rewritten from NobyDa/Script BaiduCloud.js |
| youtube.js | YouTube ad removal response rewrite | Maasea/sgmodule |
| amap.js | Amap ad removal | ddgksf2013/Scripts |
| spotify-lyric.js | Spotify lyrics translation | app2smile/rules |
| spotify-proto.js | Spotify premium feature flags | app2smile/rules |
| aliyun-checkin.js | Aliyun Drive daily check-in + cookie capture | lowking/Scripts |
| bili-auto-regions.js | Bilibili region auto-switch + Douban rating | Orz-3/QuantumultX |
| jd-price.js | JD price comparison | Tartarus2014/Script |
| wechat-ad.js | WeChat official-account ad removal | NobyDa/Script |

All rights belong to the original authors. For personal use only.
| xmind.js | Xmind subscription response rewrite (deobfuscated) | I-am-R-E/Functional-Store-Hub |
| weibo-launch.js / weibo-ad.js | Weibo ad removal | yichahucha/surge |
| daylio.js | Daylio Premium receipt rewrite (bundle guard added) | Marol62926/MarScrpt |
| aptv.js | APTV Pro entitlement rewrite (deobfuscated, rewritten) | 89996462/Quantumult-X |
| baidu-library.js | Baidu Wenku VIP rewrite (own uid preserved) | 510004015/Quantumult_X |
| alidrive.js | Aliyun Drive SVIP/purify rewrite (promo removed) | chxm1023/Rewrite |
| kuwo.js | Kuwo Music ad removal / VIP (agreement gate removed; sends data to author's server, see header) | Yuheng0101/X |
| dualsub.js | Bilingual subtitles (Google/DeepL translation) | Neurogram-R/Quantumult-X |
| tiktok-jp.conf | TikTok JP region rules (no script) | Semporia/TikTok-Unlock |
| safe-redirect.conf | SafeRedirect rules (no script, $35 bug fixed) | blackmatrix7/ios_rule_script |

## 形态说明（2026-12-15）
重写规则以远程 snippet 形态引用：配置 [rewrite_remote] 逐条引用本仓库 *.conf（tag 为中文名），snippet 内含 hostname 与规则，脚本指向本仓库 *.js。在 Quantumult X「引用资源-重写」列表中逐条可见、可单独开关。本地 [rewrite_local] 只保留混淆不可复制的 PornHub、问真与 sub-store 固定版。

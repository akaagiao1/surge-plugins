# Surge 插件（Loon 插件移植）

把 [devchristian1337/loon-plugins](https://github.com/devchristian1337/loon-plugins) 的 6 个 Loon 插件移植成 Surge 模块，一键安装。

网站：https://cdn.statically.io/gh/akaagiao1/surge-plugins/main/index.html

## 模块

| 模块 | 功能 | MITM | 一键安装 |
|---|---|---|---|
| YouTube | 去广告、可选后台播放/隐藏 Shorts/字幕翻译 | 需要 | [安装](surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2Fakaagiao1%2Fsurge-plugins%2Fmain%2Fmodules%2FYouTube.sgmodule) |
| Spotify | 去广告+解锁部分 Premium，启用后重新登录 | 需要 | [安装](surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2Fakaagiao1%2Fsurge-plugins%2Fmain%2Fmodules%2FSpotify.sgmodule) |
| SoundCloud | 解锁 Go+ | 需要 | [安装](surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2Fakaagiao1%2Fsurge-plugins%2Fmain%2Fmodules%2FSoundCloud.sgmodule) |
| Tinder | 隐藏卡片流广告和推销 | 需要 | [安装](surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2Fakaagiao1%2Fsurge-plugins%2Fmain%2Fmodules%2FTinder.sgmodule) |
| X | 去网页版时间线推广帖（原生 App 不支持） | 需要 | [安装](surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2Fakaagiao1%2Fsurge-plugins%2Fmain%2Fmodules%2FX.sgmodule) |
| Badoo | 屏蔽广告 SDK 域名 | 不需要 | [安装](surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2Fakaagiao1%2Fsurge-plugins%2Fmain%2Fmodules%2FBadoo.sgmodule) |

## 说明

- 需 MITM 的模块要求 Surge 已开启 MITM 并信任证书，模块会自动追加域名。
- 参数在导入后于 Surge 模块参数界面修改。
- 未经真机逐项验证，效果以实际使用为准。
- 原插件版权归原作者 devchristian1337，本仓库仅做 Surge 格式移植。

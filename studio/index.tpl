<!DOCTYPE html>
<html lang="zh-Hans" data-theme="light"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="light dark"><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='9' fill='%23263f37'/%3E%3Cpath fill='%23ffe6a9' d='M15 5a11 11 0 1 0 12 15A10 10 0 0 1 15 5M23 5l1 4 4 1-4 1-1 4-1-4-4-1 4-1Z'/%3E%3C/svg%3E">
<title>SleepTight · 晚安花园 V1.2 | @TITLE@</title>
<style>@CSS@</style></head>
<body class="@ED@" data-page="tonight">
<div class="shell">
<audio id="eveningTrack" loop preload="none" playsinline src="Warmth_Beneath_The_Eyelids.mp3"></audio>
<header>
<a class="brand" href="#tonight"><svg viewBox="0 0 44 44" width="42" height="42" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="M25 3A18 18 0 1 0 41 26C23 39 7 16 25 3Z" fill="currentColor" opacity=".86"/><path d="M21 38Q24 19 33 16M24 30Q22 28 22 21Q27 23 24 30M26 25Q31 19 37 22Q32 27 26 25M31 17Q24 9 30 9L33 12Q35 4 38 8L37 12Q45 12 40 16Q36 18 31 17Z"/><path d="M12 5v6M9 8h6"/></svg>
<span>SleepTight<small>晚 安 花 园</small></span></a>
<nav aria-label="主导航"><button class="nav" data-page="tonight">今晚</button><button class="nav" data-page="garden">我的心田</button><button class="nav" data-page="collection">花种图鉴</button><button class="nav" data-page="bouquet">每周花束</button></nav>
<div class="sleepBadge"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2A10 10 0 1 0 22 15 9 9 0 0 1 10 2ZM18 3v6m-3-3h6"/></svg>睡眠模式</div>
<div class="tools"><button hidden id="eveningToggle" class="tool" aria-label="播放背景音乐"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="M8 18V6l12-3v13M8 9l12-3"/><ellipse cx="5" cy="18.5" rx="3" ry="2.5"/><ellipse cx="17" cy="16.5" rx="3" ry="2.5"/><path class="muteSlash" d="M3 3l18 18" stroke-width="2.2"/></svg></button><button id="theme" class="tool" title="切换显示模式" aria-label="切换显示模式"></button><button class="tool" id="prefs" data-do="settings" title="睡眠设置" aria-label="睡眠设置"></button><button id="mock" class="tool" data-do="demo" aria-label="演示控制"></button></div><span id="mailDot" hidden></span>
</header>
<main id="tonight" class="page">
<div id="story">
<section id="picture" aria-label="晚安花园">
<div class="hills"></div><div class="tint"></div><div class="luna"></div><div id="sky"></div><div id="shine"></div>
<div class="picCopy"><span class="overline" id="season"></span><div class="motto"></div></div>
<div id="stars"></div><div id="bed"></div>
<button id="pocket" data-do="notes"></button>
</section>
<section id="guide" aria-live="polite"></section>
</div>
</main>
@GARDEN@
</div>
<dialog id="modal"><div id="modalBody"></div><button class="close" id="closeModal" aria-label="关闭">×</button></dialog><div id="toast" role="status"></div>
<script>const edition='@ED@';window.SLEEP_TIGHT_ART=@ART@;
@JS@
</script></body></html>

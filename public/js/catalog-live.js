/**
 * L-MOD Vault —— 游戏数据加载（数据真源是 Cloudflare D1，后台改了直接生效）
 * ==============================================================================
 * 首屏只拉一份数据：
 *   - boot()                  向 /api/v1/catalog 要目录（轻字段 + 雷达 + 修改器有无/日期，约 35 KB gzip），
 *                             每款带 _partial 标记；接口拿不到（断网、8 秒超时、本地静态预览）才加载 data.js 快照
 *                             （整份数据，1.3 MB），这时每款都是完整的。
 *   - loadGame(games, id)     进详情时补这一款的整份数据：/api/v1/catalog/:id；接口拿不到就从 data.js 快照里取。
 *                             合进 games 里那一项（原地），返回是否有变化。
 *   - loadSnapshot()          加载 data.js（只加载一次），返回 window.GAMES_DATA。
 *
 * 以前是「先渲染 data.js 快照，再向接口要目录」，首屏两份都要拉（≈ 300 KB gzip）。2026-12 批 1 改成上面这样。
 * GitHub Pages 镜像没有接口，同样跨域读 Cloudflare 主站的接口；读不到才用它自带的 data.js。
 */
(function () {
  'use strict';

  var PROD_API = 'https://lmod-vault.pages.dev';
  var TIMEOUT_MS = 8000;
  var SNAPSHOT_SRC = 'data.js?v=20261201';

  var state = { listOk: null, snapshot: null };

  /** 接口地址：GitHub Pages / 本地文件去调 Cloudflare 主站；其它（Cloudflare Pages、自定义域名、wrangler pages dev）同源 */
  function apiBase() {
    try {
      var override = window.localStorage.getItem('lmod_api_base'); // 调试用：模拟 GitHub Pages 或接口挂掉
      if (override !== null) return override.replace(/\/$/, '');
    } catch (e) {}
    var host = window.location.hostname || '';
    if (window.location.protocol === 'file:' || /\.github\.io$/i.test(host)) return PROD_API;
    return '';
  }

  function getJson(path) {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, TIMEOUT_MS) : null;
    return fetch(apiBase() + path, {
      signal: ctrl ? ctrl.signal : undefined,
      credentials: 'omit',
      headers: { 'Accept': 'application/json' }
    }).then(function (res) {
      var type = res.headers.get('Content-Type') || '';
      // 静态服务器（python -m http.server 等）没有接口：404 或者回一个 HTML，都当作拿不到
      if (!res.ok || type.indexOf('application/json') === -1) return null;
      return res.json().then(function (body) {
        return body && body.code === 0 ? body.data : null;
      });
    }).catch(function () {
      return null;
    }).then(function (data) {
      if (timer) clearTimeout(timer);
      return data;
    });
  }

  /** 加载 data.js 快照（只加载一次）。成功返回 GAMES_DATA 数组，失败返回 null。 */
  function loadSnapshot() {
    if (state.snapshot) return state.snapshot;
    state.snapshot = new Promise(function (resolve) {
      if (Array.isArray(window.GAMES_DATA)) return resolve(window.GAMES_DATA);
      var s = document.createElement('script');
      s.src = SNAPSHOT_SRC;
      s.async = true;
      s.onload = function () { resolve(Array.isArray(window.GAMES_DATA) ? window.GAMES_DATA : null); };
      s.onerror = function () { resolve(null); };
      document.head.appendChild(s);
    });
    return state.snapshot;
  }

  function findById(games, id) {
    for (var i = 0; i < games.length; i++) {
      if (games[i] && games[i].id === id) return games[i];
    }
    return null;
  }

  /** 整份数据合进轻字段那一项（原地）：整份为准，列表专有的统计字段保留。 */
  function mergeFull(cur, full) {
    var changed = !!cur._partial;
    Object.keys(full).forEach(function (k) {
      if (JSON.stringify(cur[k]) === JSON.stringify(full[k])) return;
      cur[k] = full[k];
      changed = true;
    });
    delete cur._partial;
    return changed;
  }

  window.LmodCatalog = {
    apiBase: apiBase,
    loadSnapshot: loadSnapshot,

    /** 目录接口是否可用：null = 还没问过，true / false */
    available: function () {
      return state.listOk;
    },

    /** 首屏数据：{ games, source: 'api' | 'snapshot' | 'none' } */
    boot: function () {
      return getJson('/api/v1/catalog').then(function (data) {
        if (data && Array.isArray(data.games)) {
          state.listOk = true;
          data.games.forEach(function (g) { g._partial = true; });
          return { games: data.games, source: 'api' };
        }
        state.listOk = false;
        return loadSnapshot().then(function (games) {
          return games ? { games: games, source: 'snapshot' } : { games: [], source: 'none' };
        });
      });
    },

    /** 补一款游戏的整份数据。拿到了（或本来就是整份）返回 true，哪儿都拿不到返回 false。 */
    loadGame: function (games, id) {
      var cur = findById(games, id);
      if (!cur) return Promise.resolve(false);
      if (!cur._partial) return Promise.resolve(true);
      var fromApi = state.listOk === false ? Promise.resolve(null)
        : getJson('/api/v1/catalog/' + encodeURIComponent(id)).then(function (data) {
          return data && data.game ? data.game : null;
        });
      return fromApi.then(function (full) {
        if (full) return full;
        return loadSnapshot().then(function (snapshot) {
          return snapshot ? findById(snapshot, id) : null;
        });
      }).then(function (full) {
        if (!full || cur === full) return false;
        mergeFull(cur, full);
        return true;
      });
    }
  };
})();

#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
scripts/check_game_aliases.py
游戏别名（老头环 / 大表哥2 / bg3 …）的唯一来源是游戏数据里每款游戏的 `aliases` 字段，
网站搜索直接读它。本脚本只做校验：同一个别名不能指向两款游戏（否则搜索会跳错游戏）。

（以前叫 build_game_aliases.py，还会给服务端 AI 助手生成 functions/api/v1/ai/_game_aliases.js；
AI 助手已下线，那个模块和生成步骤一起删了。）

改别名：改 src/data/games_top100.json（或 public/data.js）里的 aliases → 运行本脚本。

用法：
  python3 scripts/check_game_aliases.py     # 有冲突退出码 1（修改器同步任务里当门禁用）
"""

import json
import os
import sys

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GAMES_JSON_PATH = os.path.join(BASE_DIR, "src/data/games_top100.json")
DATA_JS_PATH = os.path.join(BASE_DIR, "public/data.js")


def load_games():
    if os.path.exists(GAMES_JSON_PATH):
        with open(GAMES_JSON_PATH, encoding="utf-8") as f:
            return json.load(f)
    with open(DATA_JS_PATH, encoding="utf-8") as f:
        s = f.read()
    head = "window.GAMES_DATA = "
    a = s.index(head) + len(head)
    b = s.index(";\n\nwindow.GAMES_DATABASE", a)
    return json.loads(s[a:b])


def find_conflicts(games):
    """Return (alias_count, conflicts). Keys are lower-cased with spaces removed, like the site search."""
    alias_map, conflicts = {}, []
    for g in games:
        for alias in g.get("aliases") or []:
            key = alias.strip().lower().replace(" ", "")
            if not key:
                continue
            if key in alias_map and alias_map[key] != g["id"]:
                conflicts.append(f"{alias}: {alias_map[key]} / {g['id']}")
            alias_map[key] = g["id"]
    return len(alias_map), conflicts


def main():
    count, conflicts = find_conflicts(load_games())
    if conflicts:
        print("❌ 别名冲突（同一个别名指向多款游戏）：")
        for c in conflicts:
            print("   " + c)
        return 1
    print(f"✅ 别名 {count} 条，无冲突")
    return 0


if __name__ == "__main__":
    sys.exit(main())

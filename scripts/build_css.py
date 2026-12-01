#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
scripts/build_css.py
用钉死版本的 Tailwind CLI 生成 public/css/tailwind.css（两页共用，要提交）。

2026-12 批 1 起取代 Play CDN（cdn.tailwindcss.com，126 KB 脚本 + 浏览器里现编译）。
配置在 scripts/tailwind/tailwind.config.js，入口 scripts/tailwind/input.css。
页面或 public/js/*.js 里加了新的 Tailwind 类名，就要重新跑一次本脚本并提交生成的 CSS；
scripts/build_prod.py 会检查生成的 CSS 是不是最新的（--check）。

用法：
  python3 scripts/build_css.py           # 重新生成
  python3 scripts/build_css.py --check   # 只检查：重新生成到临时文件，和仓库里的不一样就退出码 1
需要 Node（npx 会下载 tailwindcss@3.4.17 到 npm 缓存，不在仓库里装依赖）。
"""

import os
import subprocess
import sys
import tempfile

TAILWIND_VERSION = "3.4.17"  # 和以前 Play CDN 实际给的版本一致
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONFIG = os.path.join(BASE_DIR, "scripts/tailwind/tailwind.config.js")
INPUT = os.path.join(BASE_DIR, "scripts/tailwind/input.css")
OUTPUT = os.path.join(BASE_DIR, "public/css/tailwind.css")


def run_tailwind(out_path):
    cmd = ["npx", "--yes", f"tailwindcss@{TAILWIND_VERSION}", "-c", CONFIG, "-i", INPUT, "-o", out_path, "--minify"]
    env = dict(os.environ, BROWSERSLIST_IGNORE_OLD_DATA="1")
    res = subprocess.run(cmd, cwd=BASE_DIR, env=env, capture_output=True, text=True)
    if res.returncode != 0:
        sys.stderr.write(res.stdout + res.stderr)
        raise SystemExit(f"❌ tailwindcss@{TAILWIND_VERSION} failed (exit {res.returncode})")


def main():
    if "--check" in sys.argv[1:]:
        with tempfile.TemporaryDirectory() as tmp:
            fresh = os.path.join(tmp, "tailwind.css")
            run_tailwind(fresh)
            with open(fresh, encoding="utf-8") as f:
                want = f.read()
        try:
            with open(OUTPUT, encoding="utf-8") as f:
                have = f.read()
        except FileNotFoundError:
            have = None
        if have != want:
            print("❌ public/css/tailwind.css is stale; run python3 scripts/build_css.py and commit it")
            return 1
        print(f"✅ public/css/tailwind.css is up to date ({len(want.encode('utf-8'))} bytes)")
        return 0
    os.makedirs(os.path.dirname(OUTPUT), exist_ok=True)
    run_tailwind(OUTPUT)
    print(f"✅ Written {OUTPUT} ({os.path.getsize(OUTPUT)} bytes, tailwindcss@{TAILWIND_VERSION})")
    return 0


if __name__ == "__main__":
    sys.exit(main())

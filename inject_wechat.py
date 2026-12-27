#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Inject the shared WeChat widget script into every public HTML page.

Usage:
    python3 inject_wechat.py          # update files in place
    python3 inject_wechat.py --check  # only report

The widget (wechat-widget.js) adds:
  - WeChat icon on the floating social bar
  - QR-code modal when the icon / contact link is clicked
  - WeChat entry inside contact blocks
"""
import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SNIPPET = '<script src="/wechat-widget.js" defer></script>'

SKIP_FILES = {
    'admin.html', 'admin-login.html', 'edit-product.html',
    'ai-batch.html', 'refresh.html', 'test.html',
}
SKIP_DIRS = {'.git', '.github', 'node_modules', 'collector'}


def main():
    check_only = '--check' in sys.argv
    changed = already = skipped = no_body = 0
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for fn in filenames:
            if not fn.lower().endswith('.html'):
                continue
            full = os.path.join(dirpath, fn)
            rel = os.path.relpath(full, ROOT).replace('\\', '/')
            if rel in SKIP_FILES:
                skipped += 1
                continue
            try:
                with open(full, 'r', encoding='utf-8', newline='') as f:
                    t = f.read()
            except Exception:
                continue
            if 'wechat-widget.js' in t:
                already += 1
                continue
            low = t.lower()
            idx = low.rfind('</body>')
            if idx < 0:
                no_body += 1
                continue
            if check_only:
                changed += 1
                continue
            new_t = t[:idx] + SNIPPET + '\n' + t[idx:]
            with open(full, 'w', encoding='utf-8', newline='') as f:
                f.write(new_t)
            changed += 1

    print('WeChat inject: changed=%d already=%d skipped=%d no_body=%d' % (changed, already, skipped, no_body))


if __name__ == '__main__':
    main()

from datetime import date
import os
import re
import sys
import json

BASE = "src/content/blog/"

AI_SLOP_EN = [
    r"\bdelve\b",
    r"\btapestry\b",
    r"\btestament\b",
    r"\bunlock\b",
    r"\belevate\b",
    r"\bempower\b",
    r"\bshowcase\b",
    r"\blandscape\b",
    r"\bjourney\b",
    r"\brobust\b",
    r"\bseamless\b",
    r"\bcutting-edge\b",
    r"\brevolutionary\b",
    r"\bgame-changer\b",
]


def load(f, lang="en"):
    path = f if os.path.exists(f) else os.path.join(BASE, lang, f)
    raw = open(path, encoding="utf-8").read()
    e = raw.find("\n---", 3)
    fm = raw[:e]
    b = raw[e + 4 :] if e > 0 else ""
    return raw, fm, b


def words_of(b):
    body = re.sub(r"```.*?```", "", b, flags=re.S)
    body = re.sub(r"<[^>]+>", "", body)
    body = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", body)
    body = re.sub(r"[#*`\-]>", "", body)
    return len(body.split())


def check(f, baseline_links=None, lang="en", geo_checks=False):
    bad = []
    warnings = []
    raw, fm, b = load(f, lang=lang)
    t = re.search(r"^title:\s*(.+)$", fm, re.M)
    d = re.search(r"^description:\s*(.+)$", fm, re.M)
    t = t.group(1).strip().strip("'\"") if t else ""
    d = d.group(1).strip().strip("'\"") if d else ""
    w = words_of(b)
    if w < 1500 and "DO_NOT_PAD" not in f:
        bad.append(f"{w} words (<1500)")
    if w > 2400:
        bad.append(f"{w} words (>2400)")
    if len(t) > 60:
        bad.append(f"title {len(t)}ch (>60)")
    if not (150 <= len(d) <= 160):
        bad.append(f"desc {len(d)}ch (want 150-160)")
    published = re.search(r"^date:\s*[\"']?(\d{4}-\d{2}-\d{2})", fm, re.M)
    updated = re.search(r"^updatedDate:\s*[\"']?(\d{4}-\d{2}-\d{2})\s*[\"']?\s*$", fm, re.M)
    try:
        valid_date = (
            published
            and updated
            and date.fromisoformat(published[1]) <= date.fromisoformat(updated[1]) <= date.today()
        )
    except ValueError:
        valid_date = False
    if not valid_date:
        bad.append("updatedDate invalid (want ISO date >= publish date and <= today)")
    if "keyTakeaways:" not in fm:
        bad.append("keyTakeaways MISSING")
    if re.search(r"^faq:", fm, re.M) is None:
        bad.append("faq MISSING")
    if re.search(r"^image:", fm, re.M) is None:
        bad.append("image MISSING")
    if re.search(r"^category:", fm, re.M) is None:
        bad.append("category MISSING")
    if re.search(r"^date:", fm, re.M) is None:
        bad.append("date MISSING")
    nofence = re.sub(r"```.*?```", "", b, flags=re.S)
    if re.search(r"^# ", nofence, re.M):
        bad.append("stray H1 in body")
    rt = re.search(r"^readTime:\s*(\d+)", fm, re.M)
    want = max(1, round(w / 200))
    if not rt:
        bad.append(f"readTime MISSING (want {want})")
    elif int(rt.group(1)) != want:
        bad.append(f"readTime {rt.group(1)} != {want}")
    kt = re.search(r"^keyTakeaways:\n((?:  - .*\n)+)", fm, re.M)
    nkt = len(re.findall(r"^  - ", kt.group(1), re.M)) if kt else 0
    if not (4 <= nkt <= 5):
        bad.append(f"keyTakeaways {nkt} items (want 4-5)")
    fq = len(re.findall(r"^  - question:", fm, re.M))
    if not (3 <= fq <= 5):
        bad.append(f"faq {fq} items (want 3-5)")
    if baseline_links:
        links = re.findall(rf"\]\(/{lang}/[^)]*\)", b)
        extracted = [m[2:-1] for m in links]
        missing = [l for l in baseline_links if l not in extracted]
        if missing:
            bad.append(f"LOST links: {missing}")
    nhr = len([l for l in b.split("\n") if l.strip() == "---"])
    if nhr > 1:
        bad.append(f"{nhr} horizontal rules in body (max 1)")
    lines = b.split("\n")
    h2info = []
    for i, ln in enumerate(lines):
        if re.match(r"^## ", ln):
            j = i + 1
            while j < len(lines) and not lines[j].strip():
                j += 1
            if j >= len(lines):
                bad.append(f"H2 no text at all: {ln[:50]}")
                continue
            opener = []
            while j < len(lines) and lines[j].strip():
                opener.append(lines[j].strip())
                j += 1
            first = opener[0]
            if first.startswith(("-", ">", "<", "```", "{", "!", "|", "1.", "2.", "3.", "4.", "5.")):
                bad.append(f"H2 opener not prose ({first[:25]!r}): {ln[:50]}")
                continue
            ow = words_of(" ".join(opener))
            h2info.append((ow, ln))
            if not (40 <= ow <= 60):
                bad.append(f"H2 opener {ow}w (want 40-60): {ln[:60]}")
    para = []
    cur = []
    for ln in b.split("\n"):
        s = ln.strip()
        if not s:
            if cur:
                para.append(" ".join(cur))
                cur = []
            continue
        if s.startswith(("#", "-", ">", "```", "|", "{", "<", "1.", "2.", "3.", "4.", "5.", "6.", "7.", "8.", "9.")) or re.match(r"^[۰-۹٠-٩]+\.", s):
            if cur:
                para.append(" ".join(cur))
                cur = []
        else:
            cur.append(s)
    if cur:
        para.append(" ".join(cur))
    for p in para:
        pw = words_of(p)
        if pw > 150:
            bad.append(f"paragraph {pw}w (>150): {p[:60]!r}")

    if geo_checks:
        em_count = nofence.count("—")
        if em_count > 0:
            warnings.append(f"em-dashes={em_count}")
        ext_links = re.findall(r"\]\(https?://[^)]+\)", nofence)
        if len(ext_links) == 0:
            warnings.append("0 external citations")
        if not re.search(r"^\|.*\|$", nofence, re.M):
            warnings.append("no markdown table")
        if lang == "en":
            slop = [p for p in AI_SLOP_EN if re.search(p, nofence, re.I)]
            if slop:
                warnings.append(f"ai-slop={len(slop)}")

    return dict(
        file=f"{lang}/{f}" if not os.path.exists(f) else f,
        words=w,
        title_len=len(t),
        desc_len=len(d),
        h2=len(h2info),
        bad=bad,
        warnings=warnings,
    )


if __name__ == "__main__":
    args = sys.argv[1:]
    scan_all = "--all" in args
    geo = "--geo" in args or scan_all
    strict = "--strict" in args
    positional = [a for a in args if not a.startswith("--")]

    manifest = positional[0] if positional else "scripts/blog-links-baseline.json"
    specs = json.load(open(manifest, encoding="utf-8"))
    baseline_map = {f: base_links for f, base_links in specs}

    rows = []
    if scan_all:
        for lang in ("en", "fa", "ar"):
            d = os.path.join(BASE, lang)
            for fn in sorted(os.listdir(d)):
                if not fn.endswith(".mdx"):
                    continue
                bl = baseline_map.get(fn) if lang == "en" else None
                rows.append(check(fn, bl, lang=lang, geo_checks=geo))
    else:
        for f, base_links in specs:
            rows.append(check(f, base_links, lang="en", geo_checks=geo))

    failures = 0
    warn_files = 0
    for r in rows:
        status = "PASS" if not r["bad"] else "FAIL"
        if r["bad"]:
            failures += 1
        if r["warnings"]:
            warn_files += 1
        warn_str = f" [GEO: {', '.join(r['warnings'])}]" if r["warnings"] else ""
        if not scan_all or r["bad"] or r["warnings"]:
            print(
                f"{r['file']}: words={r['words']} title={r['title_len']} desc={r['desc_len']} h2={r['h2']} -> {status}{warn_str}"
            )
            for x in r["bad"]:
                print(f"    - {x}")
    if scan_all:
        print(f"\nSummary: {len(rows)} files checked, {failures} spec failures, {warn_files} files with GEO/anti-slop notices.")
    if strict and failures > 0:
        sys.exit(1)

#!/usr/bin/env python3
from __future__ import annotations
import json, os, sys, urllib.error, urllib.request
from collections import Counter
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
SOURCE_PATH = ROOT_DIR / "backend" / "content" / "portfolio_source.json"
CACHE_DIR = ROOT_DIR / "data"
FRONTEND_DIR = ROOT_DIR / "frontend"
FRONTEND_DATA_DIR = FRONTEND_DIR / "data"
ALLOWED_CATEGORIES = {"GIS & Hidrometeorologi", "Iklim & Energi", "Pemodelan Atmosfer", "Web & Dashboard"}
MONTHS_ID = ["", "Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"]

def now_wib_label() -> str:
    wib = datetime.now(timezone(timedelta(hours=7)))
    return f"{wib.day} {MONTHS_ID[wib.month]} {wib.year}, {wib.strftime('%H:%M')} WIB"

def fetch_github_json(url: str) -> Any:
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "ismail20041218-portfolio-sync"}
    token = os.environ.get("GITHUB_TOKEN", "").strip()
    if token:
        headers["Authorization"] = f"Bearer {token}"
    with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=10) as resp:
        return json.loads(resp.read().decode("utf-8"))

def collect_github_stats(accounts: list[str]) -> dict[str, Any]:
    raw_cache_path = CACHE_DIR / "github_raw_cache.json"
    out_stats_path = FRONTEND_DATA_DIR / "github_stats.json"
    collected_accounts, all_repos = [], []
    lang_counter: Counter[str] = Counter()
    total_repos = total_stars = total_followers = 0
    had_success = False

    for username in accounts:
        try:
            u = fetch_github_json(f"https://api.github.com/users/{username}")
            repos = fetch_github_json(f"https://api.github.com/users/{username}/repos?sort=updated&per_page=100")
            had_success = True
            rc, fl, stars = int(u.get("public_repos", 0)), int(u.get("followers", 0)), 0
            for r in repos if isinstance(repos, list) else []:
                if r.get("fork"):
                    continue
                stars += int(r.get("stargazers_count", 0))
                if r.get("language"):
                    lang_counter[r["language"]] += 1
                all_repos.append({
                    "name": r.get("name", ""),
                    "full_name": r.get("full_name", ""),
                    "description": r.get("description") or "Repositori publik GitHub.",
                    "language": r.get("language") or "Mixed",
                    "stars": int(r.get("stargazers_count", 0)),
                    "html_url": r.get("html_url", ""),
                    "updated_at": r.get("updated_at", ""),
                })
            total_repos += rc; total_stars += stars; total_followers += fl
            collected_accounts.append({"username": username, "profile_url": u.get("html_url", f"https://github.com/{username}"), "public_repos": rc, "stars": stars, "followers": fl})
        except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError, ValueError) as exc:
            print(f"[warn] Gagal fetch @{username}: {exc}", file=sys.stderr)

    if had_success:
        all_repos.sort(key=lambda x: x.get("updated_at", ""), reverse=True)
        payload = {
            "status": "ok",
            "synced_at_wib": now_wib_label(),
            "totals": {"public_repos": total_repos, "total_stars": total_stars, "followers": total_followers, "accounts_tracked": len(collected_accounts)},
            "accounts": collected_accounts,
            "top_languages": [{"name": k, "count": v} for k, v in lang_counter.most_common(6)],
            "latest_repos": all_repos[:4],
        }
        CACHE_DIR.mkdir(parents=True, exist_ok=True)
        raw_cache_path.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
        return payload

    if out_stats_path.exists():
        existing = json.loads(out_stats_path.read_text(encoding="utf-8"))
        existing["status"] = "cached"
        return existing

    return {"status": "fallback", "synced_at_wib": now_wib_label(), "totals": {"public_repos": 0, "total_stars": 0, "followers": 0, "accounts_tracked": len(accounts)}, "accounts": [], "top_languages": [], "latest_repos": []}

def validate_and_enrich(source: dict[str, Any]) -> dict[str, Any]:
    for key in ("profile", "stats", "about", "education", "projects", "experience", "skills", "architecture"):
        if key not in source:
            raise ValueError(f"Key wajib hilang: {key}")
    data = json.loads(json.dumps(source))
    profile = data["profile"]
    profile["photo_url"] = next((f"./{c}" for c in profile.pop("photo_candidates", []) if (FRONTEND_DIR / c).is_file()), None)
    seen = set()
    for p in data["projects"]:
        pid = p.get("id", "").strip()
        if not pid or pid in seen:
            raise ValueError(f"ID proyek kosong/duplikat: {pid!r}")
        seen.add(pid)
        if p.get("category") not in ALLOWED_CATEGORIES:
            raise ValueError(f"Kategori tidak valid ({pid}): {p.get('category')!r}")
        rel = p.get("image_path")
        p["image_url"] = f"./{rel}" if rel and (FRONTEND_DIR / rel).is_file() else None
    data["meta"] = {"schema_version": "1.0", "built_at_wib": now_wib_label(), "project_count": len(data["projects"])}
    return data

def main() -> int:
    if not SOURCE_PATH.is_file():
        print(f"[error] Tidak ditemukan: {SOURCE_PATH}", file=sys.stderr)
        return 1
    FRONTEND_DATA_DIR.mkdir(parents=True, exist_ok=True)
    source = json.loads(SOURCE_PATH.read_text(encoding="utf-8"))
    portfolio = validate_and_enrich(source)
    (FRONTEND_DATA_DIR / "portfolio.json").write_text(json.dumps(portfolio, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    gh = collect_github_stats(source.get("profile", {}).get("github_accounts", []))
    (FRONTEND_DATA_DIR / "github_stats.json").write_text(json.dumps(gh, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"[ok] {portfolio['meta']['project_count']} proyek, GitHub={gh['status']}, {portfolio['meta']['built_at_wib']}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())

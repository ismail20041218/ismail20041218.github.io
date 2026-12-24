# Portofolio Ismail — Meteorologi & Sains Atmosfer

Struktur mengikuti pola **Cakrawala Cuaca**:
- `backend/` — sumber data utama (`portfolio_source.json`) dan skrip Python 3.12 (`sync_portfolio.py`).
- `data/` — cache mentah lokal (tidak di-commit ke Git).
- `frontend/` — antarmuka web statis (HTML/CSS/JS) yang membaca `frontend/data/*.json`.
- `.github/workflows/deploy.yml` — GitHub Actions otomatis untuk membangun JSON lalu menayangkan `./frontend` ke GitHub Pages.

## Jalankan lokal

    python3 backend/sync_portfolio.py
    python3 -m http.server 8000 --directory frontend

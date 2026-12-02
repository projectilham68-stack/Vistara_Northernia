#!/usr/bin/env python3
"""
Script Pemetaan & Optimasi Aset Google Drive -> /public/images/
Proyek: Vistara Northernia — Mandala Bumantara
Folder Google Drive: https://drive.google.com/drive/folders/1pD8RUMHLsCG4bXFk8HV5EGKuDn0L5uSK

Cara pakai:
  1. Unduh folder Google Drive ke direktori lokal (misal: ./raw_drive_assets/)
  2. Jalankan: python3 scripts/map_drive_assets.py ./raw_drive_assets
  3. Seluruh gambar otomatis dipetakan & dikonversi ke WebP/PNG optimal di ./public/images/
"""
import os
import sys
from pathlib import Path
from PIL import Image

ASSET_MAP = {
    # Logos (PNG transparan)
    "Logo mandala 1.png": ("logo/mandala-bumantara-light.png", "PNG", 420),
    "Vistara Northernia Tranasparant-05.png": ("logo/vistara-northernia-gold.png", "PNG", 480),
    "Vistara Northernia Tranasparant-03.png": ("logo/vistara-northernia-white.png", "PNG", 480),
    "Vistara Northernia Tranasparant-01.png": ("logo/vistara-northernia-navy.png", "PNG", 480),
    # Eksterior
    "Luxury White House with BYD SEAL.png": ("exterior/cover-facade.webp", "WEBP", 1200),
    "Vistara Northernia Grand Entrance.png": ("exterior/grand-entrance.webp", "WEBP", 1200),
    "Contemporary Mediterranean Duplex with Blue Sedans (1).png": ("exterior/concept-duplex.webp", "WEBP", 1200),
    "Sunlit Neoclassical Villa Facade.png": ("exterior/unit6-front.webp", "WEBP", 1200),
    "Modern Classic House Under Blue Skies.png": ("exterior/unit6-perspective.webp", "WEBP", 1200),
    # Site Plan
    "Watercolour Menteng I Site Plan (1)lm.png": ("plans/site-plan.webp", "WEBP", 1600),
    # 7 Foto Interior
    "WhatsApp Image 2026-07-04 at 12.20.49 PM.jpeg": ("interior/living-room.webp", "WEBP", 1200),
    "WhatsApp Image 2026-07-04 at 12.20.50 PM (2).jpeg": ("interior/laundry-room.webp", "WEBP", 1200),
    "WhatsApp Image 2026-07-04 at 12.20.51 PM.jpeg": ("interior/kitchen.webp", "WEBP", 1200),
    "WhatsApp Image 2026-07-04 at 12.20.50 PM.jpeg": ("interior/master-bedroom.webp", "WEBP", 1200),
    "WhatsApp Image 2026-07-04 at 12.20.51 PM (1).jpeg": ("interior/bedroom-1.webp", "WEBP", 1200),
    "Scandinavian Wood and White Bedroom Office.png": ("interior/bedroom-2.webp", "WEBP", 1200),
    "Warm Modern Marble Bathroom.png": ("interior/shower.webp", "WEBP", 1200),
}

def main():
    src_root = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("./raw_drive_assets")
    out_root = Path("./public/images")
    if not src_root.exists():
        print(f"Folder sumber tidak ditemukan: {src_root}")
        sys.exit(1)

    found = {p.name: p for p in src_root.rglob("*") if p.is_file()}
    for drive_name, (rel_out, fmt, max_dim) in ASSET_MAP.items():
        if drive_name not in found:
            print(f"[SKIP] Tidak ditemukan: {drive_name}")
            continue
        dst = out_root / rel_out
        dst.parent.mkdir(parents=True, exist_ok=True)
        im = Image.open(found[drive_name])
        if fmt == "PNG":
            im = im.convert("RGBA")
            if im.getbbox():
                im = im.crop(im.getbbox())
            im.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
            im.save(dst, "PNG", optimize=True)
        else:
            if im.mode not in ("RGB", "RGBA"):
                im = im.convert("RGB")
            im.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
            im.save(dst, "WEBP", quality=84, method=6)
        print(f"[OK] {drive_name} -> {dst}")

    denah_key = "DENAH VISTARA NORTHERNIA.jpg.jpeg"
    if denah_key in found:
        denah = Image.open(found[denah_key]).convert("RGB")
        w, h = denah.size
        (out_root / "plans").mkdir(parents=True, exist_ok=True)
        full = denah.copy(); full.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
        full.save(out_root / "plans/denah-full.webp", "WEBP", quality=86, method=6)
        f1 = denah.crop((0, 0, int(w * 0.565), h)); f1.thumbnail((1200, 1400), Image.Resampling.LANCZOS)
        f1.save(out_root / "plans/denah-1st-floor.webp", "WEBP", quality=86, method=6)
        f2 = denah.crop((int(w * 0.555), 0, w, h)); f2.thumbnail((1200, 1400), Image.Resampling.LANCZOS)
        f2.save(out_root / "plans/denah-2nd-floor.webp", "WEBP", quality=86, method=6)
        print("[OK] Denah dipotong ke denah-full.webp, denah-1st-floor.webp, denah-2nd-floor.webp")

if __name__ == "__main__":
    main()

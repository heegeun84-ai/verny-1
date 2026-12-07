#!/usr/bin/env python3
"""NG/OK 이미지 → 사이트용 WebP 일괄 생성 (Why VERNY 모자이크 · 비교 슬라이더 · 룩북 4:5).

사용 예
  # NG·OK를 각각 받은 경우 (ChatGPT 1536x1024 권장)
  python3 scripts/ng-pair.py wedding --ng ng.png --ok ok.png --ankle 520,600
  # 한 장에 좌 NG | 우 OK로 합쳐진 경우 (텍스트 라벨 없는 버전)
  python3 scripts/ng-pair.py wedding --pair pair.png --ankle 520,600

출력 (public/lib/ng/)
  {key}-ng.webp / {key}-ok.webp   1122x694, 비교 슬라이더 + 모자이크 타일
  {key}-ankle.webp                520x520 발목 확대 (원형 인셋) — --ankle 좌표(1122x694 기준) 필요
  {key}-ok-45.webp                555x694 룩북 4:5 크롭 — --okx 로 인물 중심 x 지정(기본 561)
발 부분이 잘리지 않도록 세로는 아래쪽을 기준으로 맞춘다.
"""
import argparse
from pathlib import Path

from PIL import Image

W, H = 1122, 694
OUT = Path(__file__).resolve().parent.parent / "public" / "lib" / "ng"


def fit(im: Image.Image) -> Image.Image:
    im = im.convert("RGB")
    s = max(W / im.width, H / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x = (im.width - W) // 2
    return im.crop((x, im.height - H, x + W, im.height))  # 아래(발) 기준


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("key")
    ap.add_argument("--ng")
    ap.add_argument("--ok")
    ap.add_argument("--pair")
    ap.add_argument("--ankle", help="x,y (1122x694 기준 발목 중심)")
    ap.add_argument("--okx", type=int, default=W // 2)
    a = ap.parse_args()

    if a.pair:
        p = Image.open(a.pair)
        ng, ok = p.crop((0, 0, p.width // 2, p.height)), p.crop((p.width // 2, 0, p.width, p.height))
    else:
        ng, ok = Image.open(a.ng), Image.open(a.ok)
    ng, ok = fit(ng), fit(ok)
    OUT.mkdir(parents=True, exist_ok=True)
    ng.save(OUT / f"{a.key}-ng.webp", quality=82)
    ok.save(OUT / f"{a.key}-ok.webp", quality=82)

    x = min(max(a.okx, 278), W - 277)
    ok.crop((x - 278, 0, x + 277, H)).save(OUT / f"{a.key}-ok-45.webp", quality=82)

    if a.ankle:
        cx, cy = map(int, a.ankle.split(","))
        r = 130
        cx, cy = min(max(cx, r), W - r), min(max(cy, r), H - r)
        ng.crop((cx - r, cy - r, cx + r, cy + r)).resize((520, 520), Image.LANCZOS).save(OUT / f"{a.key}-ankle.webp", quality=84)
    print("saved →", OUT, a.key)


if __name__ == "__main__":
    main()

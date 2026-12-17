"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Map as LMap, Marker } from "leaflet";
import "leaflet/dist/leaflet.css";
import { STORES, naverMapUrl, kakaoMapUrl, type Store } from "@/data/stores";

// 지도: Leaflet + CARTO Light 타일(키 불필요). 핀/목록 클릭 → 매장 카드(진열 사진·소개·주소).
const TILE = "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";
const ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>';

function pinHtml(n: number, on: boolean) {
  return `<div class="vs-pin${on ? " on" : ""}"><span>${n}</span></div>`;
}

export default function Stockists() {
  const box = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LMap | null>(null);
  const markers = useRef<Record<string, Marker>>({});
  const [active, setActive] = useState<string>(STORES[0].id);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !box.current || mapRef.current) return;
      const map = L.map(box.current, { scrollWheelZoom: false, zoomControl: true, attributionControl: true });
      map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
      L.tileLayer(TILE, { attribution: ATTR, subdomains: "abcd", maxZoom: 19 }).addTo(map);
      STORES.forEach((s, i) => {
        const m = L.marker([s.lat, s.lng], {
          icon: L.divIcon({ className: "vs-pin-wrap", html: pinHtml(i + 1, i === 0), iconSize: [34, 42], iconAnchor: [17, 40] }),
          title: `${s.name} ${s.branch ?? ""}`.trim(),
          keyboard: true,
        }).addTo(map);
        m.on("click", () => setActive(s.id));
        markers.current[s.id] = m;
      });
      map.fitBounds(L.latLngBounds(STORES.map((s) => [s.lat, s.lng] as [number, number])), { padding: [60, 60] });
      mapRef.current = map;
      setReady(true);
    })();
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      markers.current = {};
    };
  }, []);

  // 선택 매장 핀 강조 + 지도 이동
  useEffect(() => {
    if (!ready) return;
    STORES.forEach((s) => {
      const m = markers.current[s.id];
      m?.getElement()?.querySelector(".vs-pin")?.classList.toggle("on", s.id === active);
      m?.setZIndexOffset(s.id === active ? 1000 : 0);
    });
  }, [active, ready]);

  const select = (s: Store) => {
    setActive(s.id);
    mapRef.current?.flyTo([s.lat, s.lng], 15, { duration: 0.9 });
  };

  const store = STORES.find((s) => s.id === active)!;

  return (
    <section id="stockists" className="vs">
      <div className="vs-head">
        <span className="eyebrow">Stockists · {STORES.length} Stores</span>
        <h2 className="serif">오프라인에서 만나는 VERNY</h2>
        <p>수트를 맞추는 곳, 구두를 고르는 곳에서 VERNY를 직접 보고 신어 보실 수 있습니다.</p>
      </div>

      <div className="vs-grid">
        <div className="vs-mapcol">
          <div ref={box} className="vs-map" role="region" aria-label="VERNY 입점 매장 지도" />
          <ol className="vs-list">
            {STORES.map((s, i) => (
              <li key={s.id}>
                <button type="button" className={s.id === active ? "on" : ""} onClick={() => select(s)} aria-pressed={s.id === active}>
                  <span className="vs-no serif">{String(i + 1).padStart(2, "0")}</span>
                  <span className="vs-li-main">
                    <b className="serif">{s.name}{s.branch ? ` ${s.branch}` : ""}</b>
                    <small>{s.region} · {s.type}</small>
                  </span>
                  <span className="vs-arrow" aria-hidden>→</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <article className="vs-card" key={store.id} aria-live="polite">
          <div className="vs-photo">
            {store.photos[0] ? (
              <Image src={store.photos[0].src} alt={store.photos[0].alt} fill sizes="(max-width: 900px) 92vw, 520px" style={{ objectFit: "cover" }} />
            ) : (
              <div className="vs-photo-empty">
                <span className="serif">VERNY</span>
                <small>진열 사진 준비 중</small>
              </div>
            )}
          </div>
          <div className="vs-body">
            <span className="eyebrow eyebrow-ink">{store.region} · {store.type}</span>
            <h3 className="serif">{store.name}{store.branch ? <em> {store.branch}</em> : null}</h3>
            <p className="vs-desc">{store.desc}</p>
            <dl className="vs-meta">
              <div><dt>Address</dt><dd>{store.address}{store.addressNote ? `, ${store.addressNote}` : ""}</dd></div>
              {store.near && <div><dt>Access</dt><dd>{store.near}</dd></div>}
              <div><dt>Lineup</dt><dd>{store.lineup.join(" · ")}</dd></div>
            </dl>
            <div className="vs-links">
              <a href={naverMapUrl(store)} target="_blank" rel="noopener noreferrer" className="btn">네이버 지도</a>
              <a href={kakaoMapUrl(store)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">카카오맵</a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

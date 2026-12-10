"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

const CAPTION = "9×2 RIB · WIDE BAND DETAIL";

/**
 * 양말 사진 위에 미니멀한 돋보기 아이콘을 얹고,
 * 사진 또는 아이콘을 누르면 확대 디테일 컷 모달(라이트박스)을 띄운다.
 * 사진 영역은 부모 레이아웃(비율·테두리)을 그대로 유지하기 위해 style/className으로 넘긴다.
 * 모달은 framer-motion transform 영향을 피하려고 document.body 포털로 띄운다.
 */
export default function DetailZoom({
  detail,
  label,
  children,
  style,
  className,
}: {
  detail: string;
  label: string;
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      html.style.overflow = prev;
      document.body.style.overflow = "";
    };
  }, [open]);

  const openModal = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setOpen(true);
  }, []);

  const modal =
    mounted && open
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${label} 확대 디테일`}
            onClick={() => setOpen(false)}
            data-lenis-prevent
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 300,
              background: "rgba(14,18,26,0.92)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "clamp(16px,4vw,48px)",
              animation: "dz-fade .22s ease",
            }}
          >
            <button
              type="button"
              aria-label="닫기"
              onClick={(e) => {
                e.stopPropagation();
                setOpen(false);
              }}
              style={{
                position: "absolute",
                top: "clamp(10px,2.4vw,22px)",
                right: "clamp(10px,2.4vw,22px)",
                width: 46,
                height: 46,
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.28)",
                background: "rgba(255,255,255,0.06)",
                color: "#fff",
                fontSize: 24,
                lineHeight: 1,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ×
            </button>

            <figure
              onClick={(e) => e.stopPropagation()}
              style={{
                margin: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 18,
                animation: "dz-in .3s cubic-bezier(.22,1,.36,1)",
                maxWidth: "100%",
              }}
            >
              <div style={{ position: "relative", border: "1px solid rgba(255,255,255,0.14)", background: "#0b0d10" }}>
                <Image
                  src={detail}
                  alt={`${label} — ${CAPTION}`}
                  width={1638}
                  height={2048}
                  sizes="(max-width: 900px) 92vw, 740px"
                  quality={90}
                  priority={false}
                  style={{
                    display: "block",
                    width: "auto",
                    height: "auto",
                    maxWidth: "min(92vw, 740px)",
                    maxHeight: "74vh",
                    objectFit: "contain",
                  }}
                />
              </div>
              <figcaption style={{ textAlign: "center", color: "#fff" }}>
                <div className="serif" style={{ fontSize: "clamp(20px,2.4vw,26px)", letterSpacing: "0.02em" }}>
                  {label}
                </div>
                <div
                  style={{
                    marginTop: 7,
                    fontSize: 10.5,
                    letterSpacing: "0.26em",
                    color: "var(--gold-light)",
                  }}
                >
                  {CAPTION}
                </div>
              </figcaption>
            </figure>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <div
        className={`dz-hit${className ? ` ${className}` : ""}`}
        style={{ ...style, position: "relative", cursor: "zoom-in" }}
        onClick={openModal}
        role="button"
        tabIndex={0}
        aria-label={`${label} 확대 디테일 보기`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        {children}
        <span className="dz-btn" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="10.5" cy="10.5" r="6.4" stroke="currentColor" strokeWidth="1.6" />
            <path d="M15.4 15.4L20.8 20.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M10.5 7.6v5.8M7.6 10.5h5.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </span>
      </div>
      {modal}
    </>
  );
}

export { CAPTION };

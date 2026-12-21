// "스토리 퍼스트" 리뉴얼 — 양말 길이 비교 도식(서버 컴포넌트).
// 0~30cm 자 위에 시중 일반 양말(23~25cm)과 VERNY(27cm)를 나란히 놓고,
// "앉아서 다리를 꼬면 바지 밑단이 올라오는 구간(25~27cm)"과 비교한다.
// * 위치는 이해를 돕기 위한 도식이며 실제 노출 정도는 자세·바지 핏에 따라 다르다.
// 데스크톱은 SVG 자(axis) 도식, 모바일(≤700px)은 같은 비율을 CSS 가로 막대로 다시 그려 글자가 작아지지 않게 한다.

const X0 = 70; // 0cm 위치
const PER_CM = 18; // 1cm = 18px
const X = (cm: number) => X0 + cm * PER_CM;
const AXIS_Y = 236;
const TICKS = [0, 5, 10, 15, 20, 25, 30];

const DESC =
  "0에서 30cm까지의 자 위에 시중 일반 양말(23~25cm)은 바지 밑단이 올라오는 25~27cm 구간에 닿지 못해 맨살이 드러나고, VERNY 27cm는 그 구간을 넘어 종아리까지 덮어 맨살 노출이 없다는 것을 보여 주는 도식.";

export default function LengthDiagram() {
  return (
    <div className="ld">
      <div className="ld-head">
        <span className="ld-label">길이 비교</span>
        <h3 className="serif">양말 길이, 숫자로 보면</h3>
        <p>
          다리를 꼬면 바지 밑단이 종아리 쪽으로 올라옵니다. 시중 양말(23~25cm)은 그 구간에 닿지 못해 맨살이 드러나고,
          VERNY 27cm는 그 구간을 넘어 종아리까지 덮습니다.
        </p>
      </div>

      {/* 데스크톱 — 0~30cm 자 위의 가로 막대 SVG */}
      <div className="ld-scroll">
        <svg viewBox="0 0 720 300" role="img" aria-labelledby="ld-t ld-d">
          <title id="ld-t">양말 길이 비교 도식</title>
          <desc id="ld-d">{DESC}</desc>

          <defs>
            <pattern id="ld-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="7" height="7" fill="#f8e7e1" />
              <line x1="0" y1="0" x2="0" y2="7" stroke="#c46a55" strokeWidth="2" />
            </pattern>
            <pattern id="ld-rib" width="6" height="8" patternUnits="userSpaceOnUse">
              <rect width="6" height="8" fill="#2f466f" />
              <line x1="3" y1="0" x2="3" y2="8" stroke="#1b2a4a" strokeWidth="1.4" />
            </pattern>
          </defs>

          {/* 바지 밑단이 올라오는 구간 (25~27cm) */}
          <rect x={X(25)} y={30} width={X(27) - X(25)} height={AXIS_Y - 30} fill="rgba(176,137,79,0.12)" />
          <line x1={X(25)} y1={30} x2={X(25)} y2={AXIS_Y} stroke="#b0894f" strokeWidth="1.3" strokeDasharray="4 4" />
          <line x1={X(27)} y1={30} x2={X(27)} y2={AXIS_Y} stroke="#b0894f" strokeWidth="1.3" strokeDasharray="4 4" />
          <text x={(X(25) + X(27)) / 2} y={21} textAnchor="middle" className="ld-zone">
            앉아서 다리를 꼬면 바지 밑단이 올라오는 구간
          </text>

          {/* 행 1 — 시중 일반 양말 23~25cm */}
          <text x={X0} y={58} className="ld-row ld-row-before">
            시중 일반 양말 <tspan>· 23~25cm</tspan>
          </text>
          <rect x={X0} y={66} width={X(25) - X0} height={28} rx={3} fill="#c9c5ba" />
          <rect x={X(25)} y={66} width={X(27) - X(25)} height={28} fill="url(#ld-hatch)" stroke="#c46a55" strokeWidth="1" strokeDasharray="4 3" />
          <text x={X(27) + 16} y={80} dominantBaseline="central" className="ld-verdict ld-bad">
            ✕ 맨살이 드러남
          </text>

          {/* 행 2 — VERNY 27cm */}
          <text x={X0} y={128} className="ld-row ld-row-after">
            VERNY <tspan>· 27cm 장목</tspan>
          </text>
          <rect x={X0} y={136} width={X(27) - X0} height={28} rx={3} fill="#1b2a4a" />
          <rect x={X(21)} y={136} width={X(27) - X(21)} height={28} rx={3} fill="url(#ld-rib)" stroke="#16223d" strokeWidth="0.8" />
          <text x={X(27) + 16} y={150} dominantBaseline="central" className="ld-verdict ld-good">
            ✓ 맨살 노출 없음
          </text>

          {/* 6cm 와이드 밴드 구간 표시 */}
          <path d={`M${X(21)} 174 v6 H${X(27)} v-6`} fill="none" stroke="#b0894f" strokeWidth="1.4" />
          <text x={(X(21) + X(27)) / 2} y={197} textAnchor="middle" className="ld-band">
            6cm 와이드 밴드
          </text>

          {/* 자(axis) */}
          <line x1={X0} y1={AXIS_Y} x2={X(30)} y2={AXIS_Y} stroke="#d6d2c8" strokeWidth="1.2" />
          {TICKS.map((t) => (
            <g key={t}>
              <line x1={X(t)} y1={AXIS_Y} x2={X(t)} y2={AXIS_Y + 6} stroke="#b9b5aa" strokeWidth="1" />
              <text x={X(t)} y={AXIS_Y + 22} textAnchor="middle" className="ld-tick">
                {t === 30 ? "30cm" : t}
              </text>
            </g>
          ))}
          <text x={(X0 + X(30)) / 2} y={288} textAnchor="middle" className="ld-axis-label">
            양말 길이 (cm)
          </text>
        </svg>
      </div>

      {/* 모바일 — 같은 0~30cm 비율을 CSS 가로 막대로 */}
      <div className="ldm" role="img" aria-label={DESC}>
        <div className="ldm-zoneband" aria-hidden />
        <div className="ldm-row">
          <div className="ldm-top">
            <b className="ldm-before">시중 일반 양말</b>
            <span>23~25cm</span>
          </div>
          <div className="ldm-track">
            <div className="ldm-bar ldm-bar-before" style={{ width: `${(25 / 30) * 100}%` }} />
            <div className="ldm-gap" style={{ left: `${(25 / 30) * 100}%`, width: `${(2 / 30) * 100}%` }} />
          </div>
          <div className="ldm-verdict ldm-bad">✕ 맨살이 드러남</div>
        </div>

        <div className="ldm-row">
          <div className="ldm-top">
            <b className="ldm-after">VERNY</b>
            <span>27cm 장목</span>
          </div>
          <div className="ldm-track">
            <div className="ldm-bar ldm-bar-after" style={{ width: `${(27 / 30) * 100}%` }} />
            <div className="ldm-band" style={{ left: `${(21 / 30) * 100}%`, width: `${(6 / 30) * 100}%` }} />
          </div>
          <div className="ldm-bandlabel">└ 6cm 와이드 밴드</div>
          <div className="ldm-verdict ldm-good">✓ 맨살 노출 없음</div>
        </div>

        <div className="ldm-ruler" aria-hidden>
          {TICKS.map((t) => (
            <span key={t} style={{ left: `${(t / 30) * 100}%` }}>
              {t === 30 ? "30cm" : t}
            </span>
          ))}
        </div>
        <div className="ldm-legend">
          <i aria-hidden /> 금색 구간 = 앉아서 다리를 꼬면 바지 밑단이 올라오는 구간(25~27cm)
        </div>
      </div>

      <p className="ld-note">* 이해를 돕기 위한 도식입니다. 실제 노출 정도는 자세와 바지 핏에 따라 다릅니다.</p>

      <style>{`
        .ld {
          margin-top: clamp(40px, 5vw, 64px);
          padding: clamp(22px, 3vw, 40px) clamp(18px, 3vw, 44px);
          border: 1px solid var(--line);
          border-radius: 2px;
          background: var(--paper-2);
          word-break: keep-all;
        }
        .ld-head { text-align: center; max-width: 760px; margin: 0 auto clamp(18px, 2.2vw, 28px); }
        .ld-label { display: inline-block; font-size: 15px; font-weight: 600; color: var(--gold); letter-spacing: 0.01em; }
        .ld-head h3 {
          font-size: clamp(22px, 2.6vw, 30px);
          font-weight: 500;
          color: var(--navy);
          margin: 8px 0 12px;
        }
        .ld-head p { font-size: clamp(16px, 1.05vw, 17.5px); line-height: 1.85; color: #3a414c; margin: 0; }
        .ld-scroll { overflow-x: auto; max-width: 900px; margin: 0 auto; -webkit-overflow-scrolling: touch; }
        .ld-scroll svg { display: block; width: 100%; min-width: 640px; height: auto; font-family: var(--font-body); }
        .ld-zone { font-size: 13.5px; fill: #8f6f3a; font-weight: 600; letter-spacing: 0.01em; }
        .ld-row { font-size: 16px; font-weight: 700; letter-spacing: -0.01em; }
        .ld-row tspan { font-weight: 500; font-size: 14px; fill: var(--ink-soft); }
        .ld-row-before { fill: #5d5b55; }
        .ld-row-after { fill: var(--navy-deep); }
        .ld-verdict { font-size: 15px; font-weight: 700; }
        .ld-bad { fill: var(--alert); }
        .ld-good { fill: var(--navy-deep); }
        .ld-band { font-size: 13.5px; fill: #8f6f3a; font-weight: 600; }
        .ld-tick { font-size: 12.5px; fill: #8f8c84; }
        .ld-axis-label { font-size: 12.5px; fill: #a09c92; letter-spacing: 0.06em; }
        .ld-note { margin: 16px 0 0; text-align: center; font-size: 13.5px; color: #8a857a; letter-spacing: 0.01em; }

        /* 모바일용 CSS 막대 도식 — 데스크톱에서는 숨긴다 */
        .ldm { display: none; }

        @media (max-width: 700px) {
          .ld-head p { font-size: 15.5px; }
          .ld-scroll { display: none; }
          .ldm { display: block; position: relative; padding-top: 8px; }
          .ldm-zoneband {
            position: absolute; top: 0; bottom: 44px;
            left: ${(25 / 30) * 100}%; width: ${(2 / 30) * 100}%;
            background: rgba(176, 137, 79, 0.14);
            border-left: 1px dashed #b0894f; border-right: 1px dashed #b0894f;
          }
          .ldm-row { position: relative; margin-bottom: 16px; }
          .ldm-top { display: flex; align-items: baseline; gap: 8px; margin-bottom: 6px; }
          .ldm-top b { font-size: 15.5px; letter-spacing: -0.01em; }
          .ldm-top span { font-size: 14px; color: var(--ink-soft); }
          .ldm-before { color: #5d5b55; }
          .ldm-after { color: var(--navy-deep); }
          .ldm-track { position: relative; height: 26px; background: #efebe1; border-radius: 2px; }
          .ldm-bar { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 2px; }
          .ldm-bar-before { background: #c9c5ba; }
          .ldm-bar-after { background: var(--navy); }
          .ldm-gap {
            position: absolute; top: 0; bottom: 0;
            background: repeating-linear-gradient(45deg, #f8e7e1 0 4px, #c46a55 4px 6px);
            border: 1px dashed #c46a55;
          }
          .ldm-band {
            position: absolute; top: 0; bottom: 0;
            background: repeating-linear-gradient(90deg, #2f466f 0 4px, #1b2a4a 4px 7px);
            border-radius: 0 2px 2px 0;
          }
          .ldm-bandlabel { margin-top: 5px; text-align: right; font-size: 13.5px; font-weight: 600; color: #8f6f3a; }
          .ldm-verdict { margin-top: 6px; font-size: 15px; font-weight: 700; text-align: right; }
          .ldm-bad { color: var(--alert); }
          .ldm-good { color: var(--navy-deep); }
          .ldm-ruler { position: relative; height: 20px; margin-top: 4px; border-top: 1px solid #d6d2c8; }
          .ldm-ruler span { position: absolute; top: 5px; transform: translateX(-50%); font-size: 12.5px; color: #8f8c84; white-space: nowrap; }
          .ldm-ruler span:first-child { transform: none; }
          .ldm-ruler span:last-child { transform: translateX(-100%); }
          .ldm-legend { display: flex; align-items: flex-start; gap: 6px; margin-top: 14px; font-size: 13.5px; color: #8f8c84; line-height: 1.55; }
          .ldm-legend i { flex: none; width: 10px; height: 10px; margin-top: 2px; background: rgba(176, 137, 79, 0.25); border: 1px dashed #b0894f; }
        }
      `}</style>
    </div>
  );
}

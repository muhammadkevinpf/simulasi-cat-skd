import React from "react";
import type {
  DotPosition,
  MatrixCellSpec,
  MatrixCount,
  MatrixStyle,
  OptionVisual,
  QuestionVisual,
  SerialBoxSpec,
} from "@/types/exam";

const DOT_COORDS: Record<DotPosition, { cx: number; cy: number }> = {
  tl: { cx: 14, cy: 14 },
  tr: { cx: 66, cy: 14 },
  br: { cx: 66, cy: 66 },
  bl: { cx: 14, cy: 66 },
};

const MATRIX_FILL_MAP: Record<MatrixStyle, string> = {
  outline: "#ffffff",
  striped: "#94a3b8",
  solid: "#102a43",
};

const MATRIX_POSITIONS: Record<MatrixCount, { x: number; y: number }[]> = {
  1: [{ x: 40, y: 40 }],
  2: [
    { x: 26, y: 40 },
    { x: 54, y: 40 },
  ],
  3: [
    { x: 40, y: 24 },
    { x: 25, y: 53 },
    { x: 55, y: 53 },
  ],
};

export function SerialBoxSVG({
  angleDeg,
  dotPos,
  dotColor = "#10b981",
  isQuestion = false,
}: SerialBoxSpec) {
  if (isQuestion) {
    return (
      <svg viewBox="0 0 80 80" className="w-20 h-20 sm:w-24 sm:h-24">
        <rect
          x="4"
          y="4"
          width="72"
          height="72"
          rx="8"
          fill="#f8fafc"
          stroke="#102a43"
          strokeWidth="2.5"
          strokeDasharray="5 4"
        />
        <text
          x="40"
          y="50"
          textAnchor="middle"
          fontSize="30"
          fontWeight="800"
          fill="#102a43"
        >
          ?
        </text>
      </svg>
    );
  }

  const dot = DOT_COORDS[dotPos];

  return (
    <svg viewBox="0 0 80 80" className="w-20 h-20 sm:w-24 sm:h-24">
      <rect
        x="4"
        y="4"
        width="72"
        height="72"
        rx="8"
        fill="#ffffff"
        stroke="#334e68"
        strokeWidth="2"
      />
      <circle
        cx="40"
        cy="40"
        r="20"
        fill="#f0f4f8"
        stroke="#64748b"
        strokeWidth="1.5"
      />
      <circle cx={dot.cx} cy={dot.cy} r="5" fill={dotColor} />
      <g transform={`rotate(${angleDeg} 40 40)`}>
        <line
          x1="40"
          y1="53"
          x2="40"
          y2="26"
          stroke="#102a43"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <polygon points="40,21 34,31 46,31" fill="#102a43" />
      </g>
    </svg>
  );
}

function MatrixCellContent({ shape, count, style }: MatrixCellSpec) {
  const fill = MATRIX_FILL_MAP[style];
  const stroke = "#102a43";
  const positions = MATRIX_POSITIONS[count];

  return (
    <>
      {positions.map((p, idx) => {
        if (shape === "circle") {
          return (
            <circle
              key={idx}
              cx={p.x}
              cy={p.y}
              r="9.5"
              fill={fill}
              stroke={stroke}
              strokeWidth="2"
            />
          );
        }
        if (shape === "square") {
          return (
            <rect
              key={idx}
              x={p.x - 9}
              y={p.y - 9}
              width="18"
              height="18"
              rx="2"
              fill={fill}
              stroke={stroke}
              strokeWidth="2"
            />
          );
        }
        if (shape === "diamond") {
          return (
            <polygon
              key={idx}
              points={`${p.x},${p.y - 11} ${p.x + 11},${p.y} ${p.x},${p.y + 11} ${p.x - 11},${p.y}`}
              fill={fill}
              stroke={stroke}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          );
        }
        return (
          <polygon
            key={idx}
            points={`${p.x},${p.y - 10} ${p.x - 10},${p.y + 8} ${p.x + 10},${p.y + 8}`}
            fill={fill}
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        );
      })}
    </>
  );
}

export function MatrixGridSVG({ rows }: { rows: (MatrixCellSpec | null)[][] }) {
  return (
    <svg viewBox="0 0 260 260" className="w-60 h-60 sm:w-64 sm:h-64">
      {rows.map((row, rIdx) =>
        row.map((cell, cIdx) => {
          const ox = cIdx * 84 + 4;
          const oy = rIdx * 84 + 4;
          if (cell) {
            return (
              <g key={`${rIdx}-${cIdx}`} transform={`translate(${ox}, ${oy})`}>
                <rect
                  x="0"
                  y="0"
                  width="80"
                  height="80"
                  rx="6"
                  fill="#ffffff"
                  stroke="#cbd5e1"
                  strokeWidth="2"
                />
                <MatrixCellContent {...cell} />
              </g>
            );
          }
          return (
            <g key={`${rIdx}-${cIdx}`} transform={`translate(${ox}, ${oy})`}>
              <rect
                x="0"
                y="0"
                width="80"
                height="80"
                rx="6"
                fill="#fef3c7"
                stroke="#d97706"
                strokeWidth="2.5"
                strokeDasharray="5 4"
              />
              <text
                x="40"
                y="50"
                textAnchor="middle"
                fontSize="30"
                fontWeight="800"
                fill="#b45309"
              >
                ?
              </text>
            </g>
          );
        })
      )}
    </svg>
  );
}

export function MatrixOptionSVG(spec: MatrixCellSpec) {
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
      <rect
        x="2"
        y="2"
        width="76"
        height="76"
        rx="6"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="2"
      />
      <MatrixCellContent {...spec} />
    </svg>
  );
}

function AnalogyQuestionBoxSVG() {
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
      <rect
        x="2"
        y="2"
        width="76"
        height="76"
        rx="6"
        fill="#fef3c7"
        stroke="#d97706"
        strokeWidth="2.5"
        strokeDasharray="5 4"
      />
      <text
        x="40"
        y="50"
        textAnchor="middle"
        fontSize="30"
        fontWeight="800"
        fill="#b45309"
      >
        ?
      </text>
    </svg>
  );
}

export function QuestionVisualRenderer({ visual }: { visual: QuestionVisual }) {
  if (visual.type === "serial-sequence") {
    return (
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {visual.items.map((item, idx) => (
          <React.Fragment key={idx}>
            {idx > 0 && <span className="text-slate-400 font-bold">&rarr;</span>}
            <SerialBoxSVG {...item} />
          </React.Fragment>
        ))}
      </div>
    );
  }

  if (visual.type === "analogy-pair") {
    return (
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <MatrixOptionSVG {...visual.leftA} />
        <span className="text-navy-700 font-extrabold text-base">:</span>
        <MatrixOptionSVG {...visual.leftB} />
        <span className="px-2 py-1 rounded-md bg-slate-200 text-navy-900 font-extrabold text-xs">
          =
        </span>
        <MatrixOptionSVG {...visual.rightA} />
        <span className="text-navy-700 font-extrabold text-base">:</span>
        <AnalogyQuestionBoxSVG />
      </div>
    );
  }

  return <MatrixGridSVG rows={visual.rows} />;
}

export function OptionVisualRenderer({ visual }: { visual: OptionVisual }) {
  if (visual.type === "serial-box") {
    return <SerialBoxSVG {...visual.spec} />;
  }
  return <MatrixOptionSVG {...visual.spec} />;
}

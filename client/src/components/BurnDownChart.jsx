import React from "react";

const BURNDOWN_WIDTH = 380;
const BURNDOWN_HEIGHT = 240;
const BURNDOWN_ROW_HEIGHT = BURNDOWN_HEIGHT / 3;

function getMatrixColor(step, matrixColors) {
  const pr = Number(step.pr);
  const cr = Number(step.cr);

  if (!pr || !cr) {
    return null;
  }

  const rowIndex = 5 - pr;
  const columnIndex = cr - 1;

  if (
    rowIndex < 0 ||
    rowIndex > 4 ||
    columnIndex < 0 ||
    columnIndex > 4 ||
    !matrixColors[rowIndex]
  ) {
    return null;
  }

  return matrixColors[rowIndex][columnIndex] || "empty";
}

function getRiskLevel(color) {
  if (color === "red") {
    return "high";
  }

  if (color === "yellow") {
    return "medium";
  }

  return "low";
}

function getPointY(level) {
  if (level === "high") {
    return BURNDOWN_ROW_HEIGHT * 0.5;
  }

  if (level === "medium") {
    return BURNDOWN_ROW_HEIGHT * 1.5;
  }

  return BURNDOWN_ROW_HEIGHT * 2.5;
}

export default function BurnDownChart({ mitigationSteps, matrixColors }) {
  const points = mitigationSteps
    .map((step, index) => {
      const color = getMatrixColor(step, matrixColors);

      if (!color || color === "empty") {
        return null;
      }

      const level = getRiskLevel(color);

      return {
        index,
        level,
        event: step.event || `Step ${index}`,
        x:
          35 +
          (index * (BURNDOWN_WIDTH - 70)) /
            Math.max(mitigationSteps.length - 1, 1),
        y: getPointY(level)
      };
    })
    .filter(Boolean);

  const pathDefinition = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  return (
    <div className="burndown-card">
      <div className="burndown-title">Risk Burn Down Plan:</div>

      <div className="burndown-shell">
        <div className="burndown-chart">
          <div className="burndown-axis-column">
            <div className="burndown-axis-bands">
              <span>H</span>
              <span>M</span>
              <span>L</span>
            </div>
          </div>

          <div className={`burndown-plot ${points.length ? "" : "empty"}`}>
            {points.length ? (
              <>
                <div className="burndown-band high" />
                <div className="burndown-band medium" />
                <div className="burndown-band low" />

                <svg
                  className="burndown-svg"
                  viewBox={`0 0 ${BURNDOWN_WIDTH} ${BURNDOWN_HEIGHT}`}
                  preserveAspectRatio="none"
                  aria-label="Risk burndown chart"
                >
                  <path d={pathDefinition} className="burndown-path" />

                  {points.map((point) => (
                    <g key={point.index}>
                      <circle
                        className={`burndown-point ${point.level}`}
                        cx={point.x}
                        cy={point.y}
                        r="16"
                      />
                      <text
                        className="burndown-point-label"
                        x={point.x}
                        y={point.y + 5}
                        textAnchor="middle"
                      >
                        {point.index}
                      </text>
                    </g>
                  ))}
                </svg>
              </>
            ) : (
              <div className="burndown-empty">
                Add `Pr` and `Cr` values and color the matching matrix cells in
                the questionnaire to plot the mitigation sequence.
              </div>
            )}
          </div>
        </div>

        <div className="burndown-events-row">
          <div className="burndown-events-spacer" />
          <div className="burndown-events">
            <svg
              className="burndown-events-svg"
              viewBox={`0 0 ${BURNDOWN_WIDTH} 72`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {points.map((point) => (
                <text
                  key={point.index}
                  className="burndown-event-label"
                  x={point.x}
                  y="18"
                  textAnchor="middle"
                  transform={`rotate(-35 ${point.x} 18)`}
                >
                  {point.event}
                </text>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

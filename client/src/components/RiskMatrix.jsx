import React from "react";
import {
  consequenceLabels,
  likelihoodPercentages
} from "../data/defaultAssessment";

const markerCornerClasses = [
  "top-left",
  "top-right",
  "bottom-left",
  "bottom-right"
];

function toMatrixPosition(step) {
  const pr = Number(step.pr);
  const cr = Number(step.cr);

  if (!pr || !cr || pr < 1 || pr > 5 || cr < 1 || cr > 5) {
    return null;
  }

  return {
    row: 5 - pr,
    column: cr - 1
  };
}

export default function RiskMatrix({ matrixColors, mitigationSteps }) {
  const markersByCell = mitigationSteps.reduce((cells, step, index) => {
    const position = toMatrixPosition(step);

    if (!position) {
      return cells;
    }

    const key = `${position.row}-${position.column}`;

    if (!cells[key]) {
      cells[key] = [];
    }

    cells[key].push(index);

    return cells;
  }, {});

  return (
    <div className="risk-matrix-card">
      <div className="risk-matrix-title">Risk Assessment:</div>

      <div className="risk-matrix-chart">
        <div className="risk-matrix-layout">
          <div className="risk-matrix-layout-spacer" />
          <div className="risk-matrix-layout-spacer" />
          <div className="risk-matrix-top-axis">Consequence (Cr)</div>
          <div className="risk-matrix-layout-spacer" />

          <div className="risk-matrix-layout-spacer" />
          <div className="risk-matrix-layout-spacer" />
          <div className="risk-matrix-top-scale">
            {[1, 2, 3, 4, 5].map((value) => (
              <span key={value}>{value}</span>
            ))}
          </div>
          <div className="risk-matrix-layout-spacer" />

          <div className="risk-matrix-side-axis">Likelihood (Pr)</div>
          <div className="risk-matrix-left-scale">
            {[5, 4, 3, 2, 1].map((value) => (
              <span key={value}>{value}</span>
            ))}
          </div>

          <div className="risk-matrix-grid">
            {matrixColors.map((row, rowIndex) =>
              row.map((color, columnIndex) => {
                const key = `${rowIndex}-${columnIndex}`;
                const markers = markersByCell[key] || [];

                return (
                  <div className={`risk-matrix-cell ${color}`} key={key}>
                    <div
                      className={`risk-matrix-markers ${
                        markers.length > 1 ? "multi" : "single"
                      }`}
                    >
                      {markers.map((marker, markerIndex) => (
                        <span
                          className={`risk-marker ${
                            markers.length > 1
                              ? markerCornerClasses[markerIndex] || "overflow"
                              : ""
                          }`}
                          key={marker}
                        >
                          {marker}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              }),
            )}
          </div>

          <div className="risk-matrix-percentages">
            {likelihoodPercentages.map((value) => (
              <span key={value}>{value}</span>
            ))}
          </div>

          <div className="risk-matrix-layout-spacer" />
          <div className="risk-matrix-layout-spacer" />
          <div className="risk-matrix-bottom-axis">
            {consequenceLabels.map((label) => (
              <span className="risk-matrix-bottom-axis-item" key={label}>
                <span className="risk-matrix-bottom-axis-text">
                  {label.toLowerCase()}
                </span>
              </span>
            ))}
          </div>
          <div className="risk-matrix-percentages-spacer" />
        </div>
      </div>
    </div>
  );
}

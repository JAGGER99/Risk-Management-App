import React from "react";
import BurnDownChart from "./BurnDownChart";
import RiskMatrix from "./RiskMatrix";

function renderInlineValue(value) {
  return value ? value : <span className="report-empty-line" />;
}

function getStepMatrixColor(step, matrixColors) {
  const pr = Number(step.pr);
  const cr = Number(step.cr);

  if (
    !pr ||
    !cr ||
    pr < 1 ||
    pr > 5 ||
    cr < 1 ||
    cr > 5 ||
    !matrixColors[5 - pr]
  ) {
    return "empty";
  }

  return matrixColors[5 - pr][cr - 1] || "empty";
}

export default function RiskSummaryReport({ assessment }) {
  return (
    <div className="report-sheet">
      <section className="report-header">
        <div className="report-header-spacer" />

        <div className="report-heading-stack">
          <div className="report-reference">
            <div className="report-line">
              {renderInlineValue(assessment.projectReference)}
            </div>
          </div>
          <h3>Risk Summary Report</h3>
        </div>

        <div className="report-date-block">
          <span>Date:</span>
          <div className="report-line">{renderInlineValue(assessment.date)}</div>
        </div>
      </section>

      <section className="report-summary-grid">
        <div className="report-summary-item">
          <span>Risk Number:</span>
          <div className="report-line">
            {renderInlineValue(assessment.riskNumber)}
          </div>
        </div>

        <div className="report-summary-item">
          <span>Risk Type:</span>
          <div className="report-line">{renderInlineValue(assessment.riskType)}</div>
        </div>

        <div className="report-summary-item report-summary-name">
          <span>Risk Name:</span>
          <div className="report-line">{renderInlineValue(assessment.riskName)}</div>
        </div>
      </section>

      <section className="report-main-grid">
        <div className="report-narrative">
          <div className="report-block">
            <h4>Risk Description:</h4>
            <div className="report-text-box">
              {renderInlineValue(assessment.description)}
            </div>
          </div>

          <div className="report-block">
            <h4>Consequence / Impact:</h4>
            <div className="report-text-box">{renderInlineValue(assessment.impact)}</div>
          </div>

          <div className="report-block">
            <h4>Current Status:</h4>
            <div className="report-text-box">
              {renderInlineValue(assessment.currentStatus)}
            </div>
          </div>
        </div>

        <div className="report-visuals">
          <RiskMatrix
            matrixColors={assessment.riskMatrixColors}
            mitigationSteps={assessment.mitigationSteps}
          />

          <BurnDownChart
            mitigationSteps={assessment.mitigationSteps}
            matrixColors={assessment.riskMatrixColors}
          />
        </div>
      </section>

      <section className="report-bottom-grid">
        <div className="mitigation-report-card">
          <div className="mitigation-report-title">Mitigation Steps:</div>

          <div className="table-wrap report-table-wrap">
            <table className="mitigation-report-table">
              <thead>
                <tr>
                  <th />
                  <th>Description</th>
                  <th>Method</th>
                  <th>Event</th>
                  <th>Pr</th>
                  <th>Cr</th>
                  <th className="mitigation-complete-header">Complete</th>
                </tr>
              </thead>
              <tbody>
                {assessment.mitigationSteps.map((step, index) => {
                  const rowColor = getStepMatrixColor(
                    step,
                    assessment.riskMatrixColors,
                  );

                  return (
                  <tr
                    key={step.id}
                    className={`mitigation-report-row mitigation-report-row-${rowColor}`}
                  >
                    <td className="mitigation-index-cell">{index}</td>
                    <td>
                      {step.description || <span className="cell-placeholder"> </span>}
                    </td>
                    <td>{step.method || <span className="cell-placeholder"> </span>}</td>
                    <td>{step.event || <span className="cell-placeholder"> </span>}</td>
                    <td>{step.pr || <span className="cell-placeholder"> </span>}</td>
                    <td>{step.cr || <span className="cell-placeholder"> </span>}</td>
                    <td className="mitigation-complete-cell">
                      {step.complete ? (
                        <span className="report-checkmark" aria-label="Complete">
                          {"\u2713"}
                        </span>
                      ) : (
                        <span className="cell-placeholder"> </span>
                      )}
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

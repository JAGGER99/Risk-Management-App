import React from "react";
import MatrixEditor from "../components/MatrixEditor";
import SectionCard from "../components/SectionCard";

export default function QuestionnairePage({
  assessment,
  onFieldChange,
  onStepChange,
  onAddStep,
  onRemoveStep,
  onMatrixCellCycle
}) {
  return (
    <div className="page">
      <header className="page-header">
        <p className="eyebrow">Questionnaire</p>
        <h2>Risk Assessment Intake</h2>
        <p className="page-copy">
          Complete the report fields below and the dashboard tab will render the
          same information in the summary format from your reference image.
        </p>
      </header>

      <SectionCard
        title="Report Header"
        description="These fields populate the top section of the summary report."
      >
        <form className="form-grid">
          <label>
            Project / Team reference
            <input
              type="text"
              value={assessment.projectReference}
              onChange={(event) =>
                onFieldChange("projectReference", event.target.value)
              }
              placeholder="Launcher Upgrade Program"
            />
          </label>
          <label>
            Date
            <input
              type="date"
              value={assessment.date}
              onChange={(event) => onFieldChange("date", event.target.value)}
            />
          </label>
          <label>
            Risk number
            <input
              type="text"
              value={assessment.riskNumber}
              onChange={(event) =>
                onFieldChange("riskNumber", event.target.value)
              }
              placeholder="R-014"
            />
          </label>
          <label>
            Risk type
            <input
              type="text"
              value={assessment.riskType}
              onChange={(event) => onFieldChange("riskType", event.target.value)}
              placeholder="Schedule"
            />
          </label>
          <label className="form-span-2">
            Risk name
            <input
              type="text"
              value={assessment.riskName}
              onChange={(event) => onFieldChange("riskName", event.target.value)}
              placeholder="Supplier hardware delivery delay"
            />
          </label>
        </form>
      </SectionCard>

      <SectionCard
        title="Narrative"
        description="These text areas map into the report body on the dashboard."
      >
        <div className="stacked-form">
          <label>
            Risk description
            <textarea
              rows="4"
              value={assessment.description}
              onChange={(event) =>
                onFieldChange("description", event.target.value)
              }
              placeholder="Describe the underlying issue, trigger, and why it matters."
            />
          </label>

          <label>
            Consequence / impact
            <textarea
              rows="4"
              value={assessment.impact}
              onChange={(event) => onFieldChange("impact", event.target.value)}
              placeholder="Summarize the business, safety, cost, or schedule impact."
            />
          </label>

          <label>
            Current status
            <textarea
              rows="4"
              value={assessment.currentStatus}
              onChange={(event) =>
                onFieldChange("currentStatus", event.target.value)
              }
              placeholder="Capture current condition, owner actions, and latest updates."
            />
          </label>
        </div>
      </SectionCard>

      <SectionCard
        title="Mitigation Steps"
        description="Each row is numbered automatically. `Pr` and `Cr` place that row index into the dashboard risk matrix."
      >
        <div className="mitigation-editor">
          {assessment.mitigationSteps.map((step, index) => (
            <div className="mitigation-editor-row" key={step.id}>
              <div className="mitigation-editor-index">{index}</div>

              <label className="mitigation-description">
                Description
                <textarea
                  rows="2"
                  value={step.description}
                  onChange={(event) =>
                    onStepChange(index, "description", event.target.value)
                  }
                  placeholder="Add the action or decision for this step."
                />
              </label>

              <label>
                Method
                <input
                  type="text"
                  value={step.method}
                  onChange={(event) =>
                    onStepChange(index, "method", event.target.value)
                  }
                  placeholder="Analysis"
                />
              </label>

              <label>
                Event
                <input
                  type="text"
                  value={step.event}
                  onChange={(event) =>
                    onStepChange(index, "event", event.target.value)
                  }
                  placeholder="PDR"
                />
              </label>

              <label>
                Pr
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={step.pr}
                  onChange={(event) =>
                    onStepChange(index, "pr", event.target.value)
                  }
                  placeholder="1-5"
                />
              </label>

              <label>
                Cr
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={step.cr}
                  onChange={(event) =>
                    onStepChange(index, "cr", event.target.value)
                  }
                  placeholder="1-5"
                />
              </label>

              <label className="mitigation-complete-field">
                Complete
                <span className="mitigation-complete-control">
                  <input
                    type="checkbox"
                    checked={Boolean(step.complete)}
                    onChange={(event) =>
                      onStepChange(index, "complete", event.target.checked)
                    }
                  />
                </span>
              </label>

              <button
                type="button"
                className="secondary-button subtle-button"
                onClick={() => onRemoveStep(index)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={onAddStep}
        >
          Add mitigation row
        </button>
      </SectionCard>

      <SectionCard
        title="Risk Matrix Color Question"
        description="Fill the 5 x 5 grid that should appear on the dashboard. This becomes the colored background for the Risk Assessment section."
      >
        <MatrixEditor
          matrix={assessment.riskMatrixColors}
          onCellCycle={onMatrixCellCycle}
        />
      </SectionCard>

    </div>
  );
}

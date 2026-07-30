import React from "react";
import RiskSummaryReport from "../components/RiskSummaryReport";

export default function DashboardPage({
  assessment,
  onSubmitSnapshot,
  isSavingSnapshot,
  saveError
}) {
  return (
    <div className="page">
      <header className="page-header dashboard-header">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h2>Current Draft Dashboard</h2>
          <p className="page-copy">
            Review the current project draft and submit it to save a dated
            dashboard snapshot into history.
          </p>
        </div>

        <button
          type="button"
          className="primary-button dashboard-submit-button"
          onClick={onSubmitSnapshot}
          disabled={isSavingSnapshot}
        >
          {isSavingSnapshot ? "Submitting..." : "Submit dashboard snapshot"}
        </button>
      </header>

      {saveError ? (
        <section className="dashboard-history-bar">
          <p className="dashboard-history-note dashboard-history-note-error">
            {saveError}
          </p>
        </section>
      ) : null}

      <RiskSummaryReport assessment={assessment} />
    </div>
  );
}

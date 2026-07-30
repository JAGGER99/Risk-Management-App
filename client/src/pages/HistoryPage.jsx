import React from "react";
import RiskSummaryReport from "../components/RiskSummaryReport";

function sortSnapshotsByDate(snapshots) {
  return [...snapshots].sort((left, right) => {
    const dateDifference =
      new Date(right.snapshotDate).getTime() - new Date(left.snapshotDate).getTime();

    if (dateDifference !== 0) {
      return dateDifference;
    }

    return new Date(right.savedAt).getTime() - new Date(left.savedAt).getTime();
  });
}

export default function HistoryPage({
  assessment,
  savedAssessments,
  selectedProjectReference,
  selectedSnapshotId,
  onSelectProjectReference,
  onSelectSnapshotId,
  isLoading,
  errorMessage,
  deletingSnapshotId,
  onDeleteSnapshot
}) {
  const projectOptions = Array.from(
    new Set(savedAssessments.map((snapshot) => snapshot.projectReference)),
  ).sort((left, right) => left.localeCompare(right));
  const projectSnapshots = sortSnapshotsByDate(
    savedAssessments.filter(
      (snapshot) => snapshot.projectReference === selectedProjectReference,
    ),
  );
  const filteredSnapshots = projectSnapshots.filter(
    (snapshot) => snapshot.snapshotId === selectedSnapshotId,
  );

  return (
    <div className="page">
      <header className="page-header">
        <p className="eyebrow">History</p>
        <h2>Saved Dashboard History</h2>
        <p className="page-copy">
          Select a project and saved date to review an earlier dashboard
          snapshot. History is read-only.
        </p>
      </header>

      {errorMessage ? (
        <section className="dashboard-history-bar">
          <p className="dashboard-history-note dashboard-history-note-error">
            {errorMessage}
          </p>
        </section>
      ) : isLoading ? (
        <section className="dashboard-history-bar">
          <p className="dashboard-history-note">
            Loading saved dashboard history from the shared server database...
          </p>
        </section>
      ) : savedAssessments.length ? (
        <>
          <section className="dashboard-history-bar">
            <div className="dashboard-history-grid">
              <label>
                Project
                <select
                  value={selectedProjectReference}
                  onChange={(event) =>
                    onSelectProjectReference(event.target.value)
                  }
                >
                  {projectOptions.map((projectReference) => (
                    <option key={projectReference} value={projectReference}>
                      {projectReference}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Snapshot date
                <select
                  value={selectedSnapshotId}
                  onChange={(event) => onSelectSnapshotId(event.target.value)}
                >
                  {projectSnapshots.map((snapshot) => (
                    <option key={snapshot.snapshotId} value={snapshot.snapshotId}>
                      {snapshot.snapshotDate} - saved dashboard
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <p className="dashboard-history-note">
              Viewing a saved dashboard snapshot from the selected date.
            </p>

            <div className="dashboard-history-snapshot-list">
              {filteredSnapshots.map((snapshot) => (
                <div
                  key={snapshot.snapshotId}
                  className={`dashboard-history-snapshot-item ${
                    snapshot.snapshotId === selectedSnapshotId ? "selected" : ""
                  }`}
                >
                  <button
                    type="button"
                    className="dashboard-history-snapshot-button"
                    onClick={() => onSelectSnapshotId(snapshot.snapshotId)}
                  >
                    <span>{snapshot.snapshotDate}</span>
                    <span>{snapshot.projectReference}</span>
                  </button>

                  <button
                    type="button"
                    className="secondary-button danger-button"
                    onClick={() => onDeleteSnapshot(snapshot.snapshotId)}
                    disabled={deletingSnapshotId === snapshot.snapshotId}
                  >
                    {deletingSnapshotId === snapshot.snapshotId ? "Deleting..." : "Delete"}
                  </button>
                </div>
              ))}
            </div>
          </section>

          <RiskSummaryReport assessment={assessment} />
        </>
      ) : (
        <section className="dashboard-history-bar">
          <p className="dashboard-history-note">
            No submitted dashboards yet. Submit a dashboard from the Dashboard
            tab to start building project history.
          </p>
        </section>
      )}
    </div>
  );
}

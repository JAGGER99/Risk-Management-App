import React, { useEffect, useState } from "react";
import {
  createHistorySnapshot,
  deleteHistorySnapshot,
  fetchHistorySnapshots
} from "./api/history";
import {
  cloneAssessment,
  createAssessmentSnapshot,
  createInitialAssessment,
  createMitigationStep,
  matrixColorCycle,
  normalizeProjectReference
} from "./data/defaultAssessment";
import DashboardPage from "./pages/DashboardPage";
import HistoryPage from "./pages/HistoryPage";
import QuestionnairePage from "./pages/QuestionnairePage";

const tabs = [
  { id: "questionnaire", label: "Questionnaire" },
  { id: "dashboard", label: "Dashboard" },
  { id: "history", label: "History" }
];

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

function resolveHistorySelection(
  snapshots,
  preferredProjectReference = "",
  preferredSnapshotId = "",
) {
  if (!snapshots.length) {
    return {
      projectReference: "",
      snapshotId: ""
    };
  }

  const nextProjectReference = snapshots.some(
    (snapshot) => snapshot.projectReference === preferredProjectReference,
  )
    ? preferredProjectReference
    : snapshots[0].projectReference;
  const projectSnapshots = sortSnapshotsByDate(
    snapshots.filter(
      (snapshot) => snapshot.projectReference === nextProjectReference,
    ),
  );
  const nextSnapshotId = projectSnapshots.some(
    (snapshot) => snapshot.snapshotId === preferredSnapshotId,
  )
    ? preferredSnapshotId
    : projectSnapshots[0]?.snapshotId || "";

  return {
    projectReference: nextProjectReference,
    snapshotId: nextSnapshotId
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState("questionnaire");
  const [assessment, setAssessment] = useState(createInitialAssessment);
  const [savedAssessments, setSavedAssessments] = useState([]);
  const [selectedProjectReference, setSelectedProjectReference] = useState("");
  const [selectedSnapshotId, setSelectedSnapshotId] = useState("");
  const [historyStatus, setHistoryStatus] = useState("loading");
  const [historyError, setHistoryError] = useState("");
  const [saveStatus, setSaveStatus] = useState("idle");
  const [saveError, setSaveError] = useState("");
  const [deletingSnapshotId, setDeletingSnapshotId] = useState("");

  function getSnapshotsForProject(projectReference) {
    return sortSnapshotsByDate(
      savedAssessments.filter(
        (snapshot) => snapshot.projectReference === projectReference,
      ),
    );
  }

  useEffect(() => {
    let isActive = true;

    async function loadHistorySnapshots() {
      setHistoryStatus("loading");
      setHistoryError("");

      try {
        const snapshots = sortSnapshotsByDate(await fetchHistorySnapshots());

        if (!isActive) {
          return;
        }

        setSavedAssessments(snapshots);

        const nextSelection = resolveHistorySelection(
          snapshots,
          selectedProjectReference,
          selectedSnapshotId,
        );

        setSelectedProjectReference(nextSelection.projectReference);
        setSelectedSnapshotId(nextSelection.snapshotId);
        setHistoryStatus("ready");
      } catch (error) {
        if (!isActive) {
          return;
        }

        setHistoryError(error.message || "Unable to load dashboard history.");
        setHistoryStatus("error");
      }
    }

    loadHistorySnapshots();

    return () => {
      isActive = false;
    };
  }, []);

  function updateAssessmentField(field, value) {
    setAssessment((current) => ({
      ...current,
      [field]: value
    }));
  }

  function updateMitigationStep(index, field, value) {
    setAssessment((current) => ({
      ...current,
      mitigationSteps: current.mitigationSteps.map((step, stepIndex) =>
        stepIndex === index
          ? {
              ...step,
              [field]: value
            }
          : step,
      )
    }));
  }

  function addMitigationStep() {
    setAssessment((current) => ({
      ...current,
      mitigationSteps: [
        ...current.mitigationSteps,
        createMitigationStep(current.mitigationSteps.length)
      ]
    }));
  }

  function removeMitigationStep(index) {
    setAssessment((current) => ({
      ...current,
      mitigationSteps:
        current.mitigationSteps.length === 1
          ? current.mitigationSteps
          : current.mitigationSteps.filter((_, stepIndex) => stepIndex !== index)
    }));
  }

  function cycleMatrixCell(rowIndex, columnIndex) {
    setAssessment((current) => ({
      ...current,
      riskMatrixColors: current.riskMatrixColors.map((row, currentRowIndex) =>
        row.map((color, currentColumnIndex) => {
          if (
            currentRowIndex !== rowIndex ||
            currentColumnIndex !== columnIndex
          ) {
            return color;
          }

          const currentColorIndex = matrixColorCycle.indexOf(color);
          const nextColorIndex =
            (currentColorIndex + 1) % matrixColorCycle.length;

          return matrixColorCycle[nextColorIndex];
        }),
      )
    }));
  }

  async function saveAssessmentSnapshot() {
    setSaveStatus("saving");
    setSaveError("");

    try {
      const snapshot = createAssessmentSnapshot(assessment);
      const persistedSnapshot = await createHistorySnapshot(snapshot);
      const nextSnapshots = sortSnapshotsByDate([
        persistedSnapshot,
        ...savedAssessments
      ]);

      setAssessment(persistedSnapshot.assessment);
      setSavedAssessments(nextSnapshots);

      const nextSelection = resolveHistorySelection(
        nextSnapshots,
        persistedSnapshot.projectReference,
        persistedSnapshot.snapshotId,
      );

      setSelectedProjectReference(nextSelection.projectReference);
      setSelectedSnapshotId(nextSelection.snapshotId);
      setHistoryStatus("ready");
      setSaveStatus("success");
    } catch (error) {
      setSaveError(error.message || "Unable to save dashboard snapshot.");
      setSaveStatus("error");
    }
  }

  function handleSelectProjectReference(projectReference) {
    setSelectedProjectReference(projectReference);
    const projectSnapshots = getSnapshotsForProject(projectReference);
    setSelectedSnapshotId(projectSnapshots.length ? projectSnapshots[0].snapshotId : "");
  }

  function getSelectedHistoryAssessment() {
    const selectedSnapshot = savedAssessments.find(
      (snapshot) =>
        snapshot.projectReference === selectedProjectReference &&
        snapshot.snapshotId === selectedSnapshotId,
    );

    if (selectedSnapshot) {
      return cloneAssessment(selectedSnapshot.assessment);
    }

    const latestProjectSnapshot = getSnapshotsForProject(selectedProjectReference)[0];

    if (latestProjectSnapshot) {
      return cloneAssessment(latestProjectSnapshot.assessment);
    }

    return null;
  }

  async function handleDeleteSnapshot(snapshotId) {
    setDeletingSnapshotId(snapshotId);
    setHistoryError("");

    try {
      await deleteHistorySnapshot(snapshotId);

      const nextSnapshots = sortSnapshotsByDate(
        savedAssessments.filter((snapshot) => snapshot.snapshotId !== snapshotId),
      );
      const deletedSnapshot = savedAssessments.find(
        (snapshot) => snapshot.snapshotId === snapshotId,
      );
      const nextSelection = resolveHistorySelection(
        nextSnapshots,
        deletedSnapshot?.projectReference || selectedProjectReference,
        selectedSnapshotId === snapshotId ? "" : selectedSnapshotId,
      );

      setSavedAssessments(nextSnapshots);
      setSelectedProjectReference(nextSelection.projectReference);
      setSelectedSnapshotId(nextSelection.snapshotId);
      setHistoryStatus("ready");
    } catch (error) {
      setHistoryError(error.message || "Unable to delete dashboard snapshot.");
    } finally {
      setDeletingSnapshotId("");
    }
  }

  let page = (
    <QuestionnairePage
      assessment={assessment}
      onFieldChange={updateAssessmentField}
      onStepChange={updateMitigationStep}
      onAddStep={addMitigationStep}
      onRemoveStep={removeMitigationStep}
      onMatrixCellCycle={cycleMatrixCell}
    />
  );

  if (activeTab === "questionnaire") {
    page = (
      <QuestionnairePage
        assessment={assessment}
        onFieldChange={updateAssessmentField}
        onStepChange={updateMitigationStep}
        onAddStep={addMitigationStep}
        onRemoveStep={removeMitigationStep}
        onMatrixCellCycle={cycleMatrixCell}
      />
    );
  } else if (activeTab === "dashboard") {
    page = (
      <DashboardPage
        assessment={cloneAssessment({
          ...assessment,
          projectReference: normalizeProjectReference(assessment.projectReference)
        })}
        onSubmitSnapshot={saveAssessmentSnapshot}
        isSavingSnapshot={saveStatus === "saving"}
        saveError={saveError}
      />
    );
  } else if (activeTab === "history") {
    page = (
      <HistoryPage
        assessment={getSelectedHistoryAssessment()}
        savedAssessments={savedAssessments}
        selectedProjectReference={selectedProjectReference}
        selectedSnapshotId={selectedSnapshotId}
        onSelectProjectReference={handleSelectProjectReference}
        onSelectSnapshotId={setSelectedSnapshotId}
        isLoading={historyStatus === "loading"}
        errorMessage={historyError}
        deletingSnapshotId={deletingSnapshotId}
        onDeleteSnapshot={handleDeleteSnapshot}
      />
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">Internal Tool</p>
          <h1>Risk Radar</h1>
          <p className="sidebar-copy">
            Capture project risks early, standardize scoring, and keep the team
            aligned on mitigation plans.
          </p>
        </div>

        <nav className="nav">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={activeTab === tab.id ? "nav-link active" : "nav-link"}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="content">{page}</main>
    </div>
  );
}

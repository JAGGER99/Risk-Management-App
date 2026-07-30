export function calculateRiskSummary(responses) {
  if (!responses.length) {
    return {
      overall: "Unknown",
      averageScore: 0
    };
  }

  const totalScore = responses.reduce((sum, response) => {
    return sum + Number(response.score || 0);
  }, 0);

  const averageScore = totalScore / responses.length;

  let overall = "Low";

  if (averageScore >= 2.5) {
    overall = "High";
  } else if (averageScore >= 1.5) {
    overall = "Moderate";
  }

  return {
    overall,
    averageScore: Number(averageScore.toFixed(2))
  };
}

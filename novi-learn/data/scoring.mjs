// Draft server only scoring reference. Not a validated proficiency assessment.
// Responses: { NV01: "B", NV02: "NS", ... }. Omitted or null means unanswered.
// Never import this module or the bank into a client component.
export function scorePlacement(bank, responses) {
  if (!bank || bank.questionCount !== bank.questions?.length || !responses ||
      typeof responses !== "object" || Array.isArray(responses)) {
    throw new TypeError("Invalid assessment input");
  }
  const byId = new Map(bank.questions.map(q => [q.id,q]));
  if (byId.size !== bank.questionCount) throw new Error("Duplicate question ID");
  const config = bank.draftScoring;
  const bands = Object.fromEntries(bank.bands.map(b => [b,{correct:0,total:0,attempted:0}]));
  const skills = Object.fromEntries(bank.skills.map(s => [s,{correct:0,total:0,attempted:0}]));
  let correct=0, attempted=0, notSure=0;
  for (const [id,value] of Object.entries(responses)) {
    const q=byId.get(id);
    if (!q) throw new Error("Unknown question");
    if (value !== null && value !== "NS" && !q.options.some(o=>o.id===value)) {
      throw new Error("Unknown option");
    }
  }
  for (const q of bank.questions) {
    const answer = Object.hasOwn(responses,q.id) ? responses[q.id] : null;
    const a = bands[q.intendedBand], b=skills[q.skill];
    a.total++; b.total++;
    if (answer !== null) {
      attempted++; a.attempted++; b.attempted++;
      if(answer === "NS") notSure++;
    }
    if(answer === q.correctOptionId) {
      correct++; a.correct++; b.correct++;
    }
  }
  let level=null, firstFailed=false, irregular=false;
  for(const band of bank.bands) {
    const score=bands[band];
    score.passed = score.correct >= config.passThresholdPerBand;
    if(score.passed && !firstFailed) level=band;
    else if(score.passed && firstFailed) irregular=true;
    else firstFailed=true;
  }
  const incomplete=attempted < config.minAttemptedForEstimate;
  const limitedEvidence=notSure > config.limitedEvidenceNotSureAbove;
  const borderline=Boolean(level && bands[level].correct === config.passThresholdPerBand);
  const reviewRecommended=incomplete || limitedEvidence || irregular || borderline || level===null || level==="C1";
  return {
    version:bank.version,
    correct,total:bank.questionCount,attempted,unanswered:bank.questionCount-attempted,notSure,
    bands,skills,
    estimatedBand:incomplete ? null : level,
    resultLabel:incomplete ? "Incomplete estimate" : level===null ? "Foundation recommended" : level==="C1" ? "C1 range on this written quiz" : level+" range",
    flags:{incomplete,limitedEvidence,irregular,borderline,reviewRecommended},
    note:"Informal written English estimate only. Teacher confirmation is recommended."
  };
}

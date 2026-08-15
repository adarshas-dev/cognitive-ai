import api from "./axios";

export const startQuiz = (documentId) =>
  api.post("/quiz/start", {
    documentId,
  });

export const evaluateAnswer = (data) =>
  api.post("/quiz/evaluate", data);

export const getQuizHistory = () =>
  api.get("/quiz-attempts/history");
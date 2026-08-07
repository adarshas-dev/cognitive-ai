import api from "./axios";

export const evaluateAnswer = (data) =>
    api.post("/quiz/evaluate", data);
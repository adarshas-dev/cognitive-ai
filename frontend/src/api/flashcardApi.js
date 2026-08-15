import api from "./axios";

export const getFlashcards = (documentId) =>
  api.get(`/flashcards/document/${documentId}`);

export const getMyFlashcardLibrary = () =>
  api.get("/flashcards/my");
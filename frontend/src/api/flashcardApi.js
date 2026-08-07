import api from "./axios";

export const getFlashcards = (documentId) =>
    api.get(`/flashcards/document/${documentId}`);
const cache = new Map();
const pendingRequests = new Map();

export const fetchFlashcardsCached = async (apiUrl, documentId) => {
    if (cache.has(documentId)) {
        return cache.get(documentId);
    }
    
    if (pendingRequests.has(documentId)) {
        return pendingRequests.get(documentId);
    }
    
    const request = fetch(`${apiUrl}/flashcards/${documentId}/`)
        .then(res => {
            if (!res.ok) throw new Error('Network error');
            return res.json();
        })
        .then(data => {
            const cards = data.flashcards || [];
            cache.set(documentId, cards);
            pendingRequests.delete(documentId);
            return cards;
        })
        .catch(err => {
            pendingRequests.delete(documentId);
            throw err;
        });
        
    pendingRequests.set(documentId, request);
    return request;
};

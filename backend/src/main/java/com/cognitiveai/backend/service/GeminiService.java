package com.cognitiveai.backend.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class GeminiService {

    private final ChatClient chatClient;

    public GeminiService(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    public String ask(String prompt) {
        return chatClient.prompt()
                .user(prompt)
                .call()
                .content();
    }

    public String generateFlashcards(String text) {

        String prompt = """
Generate exactly 10 flashcards from the study material.

Rules:
- Return ONLY a JSON array.
- Do NOT wrap the JSON in ```json fences.
- Do NOT include explanations.
- Each object must have:
  - question
  - answer

Example:
[
  {
    "question":"What is Spring Boot?",
    "answer":"A Java framework..."
  }
]

Study Material:
""" + text;

        return chatClient.prompt()
                .user(prompt)
                .call()
                .content();
    }
}
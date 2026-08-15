package com.cognitiveai.backend.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class GeminiService {

    private final ChatClient chatClient;

    public GeminiService(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    // ✅ SAFE GENERIC CALL
    private String safeCall(String prompt) {
        try {
            return chatClient.prompt()
                    .user(prompt)
                    .call()
                    .content();

        } catch (Exception e) {

            System.out.println("GEMINI ERROR:");
            e.printStackTrace();

            String msg = e.getMessage() != null ? e.getMessage() : "";

            // 🔴 Better quota detection
            if (msg.contains("429") || msg.toLowerCase().contains("quota")) {
                return "QUOTA_EXCEEDED";
            }

            return null;
        }
    }

    // ✅ BASIC ASK
    public String ask(String prompt) {
        return safeCall(prompt);
    }

    // ✅ FLASHCARD GENERATION (FIXED)
    public String generateFlashcards(
            String text,
            int count,
            String difficulty
    ) {

        String difficultyInstruction = switch (difficulty.toLowerCase()) {
            case "easy" -> """
                    Difficulty: EASY
                    
                    - Create beginner-friendly flashcards.
                    - Focus on simple definitions and basic concepts.
                    - Keep answers concise.
                    """;

            case "medium" -> """
                    Difficulty: MEDIUM
                    
                    - Mix factual and conceptual questions.
                    - Test understanding as well as memory.
                    - Answers can be slightly more detailed.
                    """;

            case "hard" -> """
                    Difficulty: HARD
                    
                    - Create advanced conceptual questions.
                    - Ask "why", "how", and comparison questions.
                    - Avoid simple definition-only questions.
                    - Encourage deeper understanding.
                    """;

            default -> """
                    Difficulty: MEDIUM
                    
                    - Mix factual and conceptual questions.
                    """;
        };

        String prompt = """
                Generate exactly %d flashcards.
                
                %s
                
                Rules:
                - Return ONLY valid JSON.
                - Do NOT include markdown.
                - Do NOT wrap the JSON in ``` blocks.
                - Each flashcard must contain exactly these fields:
                  - question
                  - answer
                - Questions should not repeat.
                - Answers should be accurate, concise, and based only on the study material.
                
                Example:
                [
                  {
                    "question":"What is Spring Boot?",
                    "answer":"A Java framework that simplifies application development."
                  }
                ]
                
                Study Material:
                %s
                """.formatted(count, difficultyInstruction, text);

        return safeCall(prompt); // ✅ FIXED (was direct call)
    }

    // ✅ ANSWER EVALUATION (FIXED)
    public String evaluateAnswer(
            String question,
            String correctAnswer,
            String userAnswer
    ) {

        String prompt = """
                You are an AI tutor evaluating a student's answer.
                
                Question:
                %s
                
                Correct Answer:
                %s
                
                Student Answer:
                %s
                
                Instructions:
                - Compare the student's answer with the correct answer.
                - Be fair. Minor wording differences are acceptable.
                - Score the answer from 0 to 10.
                - Status must be exactly one of:
                  CORRECT
                  PARTIAL
                  INCORRECT
                - Give short, constructive feedback.
                - Return ONLY valid JSON.
                - Do NOT include markdown.
                - Do NOT wrap the JSON in ``` blocks.
                
                Example:
                {
                  "score":8,
                  "status":"PARTIAL",
                  "feedback":"Good explanation. Mention IoC as well."
                }
                """.formatted(question, correctAnswer, userAnswer);

        return safeCall(prompt); // ✅ FIXED (centralized handling)
    }
}
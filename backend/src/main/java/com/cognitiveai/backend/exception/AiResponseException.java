package com.cognitiveai.backend.exception;

public class AiResponseException extends RuntimeException {

    public AiResponseException(String message, Throwable cause) {
        super(message, cause);
    }
}

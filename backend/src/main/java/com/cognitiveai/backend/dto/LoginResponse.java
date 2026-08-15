package com.cognitiveai.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class LoginResponse {

    private String token;

    private Long id;

    private String name;

    private String email;

    private LocalDateTime createdAt;

}
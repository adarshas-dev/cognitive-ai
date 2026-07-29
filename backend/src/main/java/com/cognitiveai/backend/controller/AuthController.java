package com.cognitiveai.backend.controller;

import com.cognitiveai.backend.dto.LoginRequest;
import com.cognitiveai.backend.dto.LoginResponse;
import com.cognitiveai.backend.dto.RegisterRequest;
import com.cognitiveai.backend.dto.RegisterResponse;
import com.cognitiveai.backend.service.UserService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public RegisterResponse register(
            @Valid @RequestBody RegisterRequest request) {

        return userService.registerUser(request);

    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return userService.login(request);
    }

}
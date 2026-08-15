package com.cognitiveai.backend.controller;

import com.cognitiveai.backend.dto.*;
import com.cognitiveai.backend.service.UserService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import com.cognitiveai.backend.entity.User;
import org.springframework.security.core.Authentication;
import com.cognitiveai.backend.dto.VerifyOtpRequest;
import com.cognitiveai.backend.dto.VerifyOtpResponse;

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


    @PostMapping("/verify-otp")
    public VerifyOtpResponse verifyOtp(
            @Valid @RequestBody VerifyOtpRequest request) {

        return userService.verifyOtp(request);
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return userService.login(request);
    }

    @PutMapping("/profile")
    public ProfileResponse updateProfile(
            @Valid @RequestBody UpdateProfileRequest request,
            Authentication authentication) {

        User user = userService.updateProfile(
                authentication.getName(),
                request
        );

        return new ProfileResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getCreatedAt()
        );
    }

    @PostMapping("/forgot-password")
    public void forgotPassword(
            @Valid @RequestBody ForgotPasswordRequest request) {

        userService.forgotPassword(request);
    }

    @PostMapping("/verify-reset-otp")
    public VerifyResetOtpResponse verifyResetOtp(
            @Valid @RequestBody VerifyResetOtpRequest request) {

        return userService.verifyResetOtp(request);
    }

    @PostMapping("/reset-password")
    public void resetPassword(
            @Valid @RequestBody ResetPasswordRequest request) {

        userService.resetPassword(request);
    }



}
package com.cognitiveai.backend.service;

import com.cognitiveai.backend.dto.*;
import com.cognitiveai.backend.entity.Role;
import com.cognitiveai.backend.entity.User;
import com.cognitiveai.backend.exception.AuthenticationException;
import com.cognitiveai.backend.exception.DuplicateResourceException;
import com.cognitiveai.backend.repository.UserRepository;
import com.cognitiveai.backend.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.cognitiveai.backend.dto.VerifyOtpRequest;
import com.cognitiveai.backend.dto.VerifyOtpResponse;

import java.time.LocalDateTime;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final EmailService emailService;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            EmailService emailService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.emailService = emailService;
    }

    public RegisterResponse registerUser(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email already exists.");
        }

        // Generate a 6-digit OTP
        String otp = String.format(
                "%06d",
                ThreadLocalRandom.current().nextInt(0, 1_000_000)
        );

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.USER)
                .createdAt(LocalDateTime.now())
                .emailVerified(false)
                .verificationOtp(otp)
                .verificationOtpExpiry(
                        LocalDateTime.now().plusMinutes(10)
                )
                .build();

        userRepository.save(user);

        emailService.sendVerificationOtp(
                user.getEmail(),
                user.getName(),
                otp
        );

        return new RegisterResponse(
                "Registration successful. Verification code sent to your email."
        );
    }


    public VerifyOtpResponse verifyOtp(VerifyOtpRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("Invalid email or OTP."));

        if (user.isEmailVerified()) {
            return new VerifyOtpResponse(
                    "Email is already verified."
            );
        }

        if (user.getVerificationOtp() == null ||
                user.getVerificationOtpExpiry() == null) {

            throw new RuntimeException(
                    "No verification code found. Please request a new code."
            );
        }

        if (user.getVerificationOtpExpiry()
                .isBefore(LocalDateTime.now())) {

            throw new RuntimeException(
                    "Verification code has expired. Please request a new code."
            );
        }

        if (!user.getVerificationOtp()
                .equals(request.getOtp())) {

            throw new RuntimeException(
                    "Invalid verification code."
            );
        }

        user.setEmailVerified(true);
        user.setVerificationOtp(null);
        user.setVerificationOtpExpiry(null);

        userRepository.save(user);

        return new VerifyOtpResponse(
                "Email verified successfully."
        );
    }

    public LoginResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!user.isEmailVerified()) {
            throw new AuthenticationException(
                    "Please verify your email before logging in."
            );
        }

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new AuthenticationException("Invalid email or password");
        }

        String token = jwtService.generateToken(user.getEmail());

        return new LoginResponse(
                token,
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getCreatedAt()
        );
    }

    public User updateProfile(
            String email,
            UpdateProfileRequest request) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        user.setName(request.getName().trim());

        return userRepository.save(user);
    }


    public void forgotPassword(
            ForgotPasswordRequest request) {

        User user = userRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException(
                                "If an account exists with this email, "
                                        + "a reset code has been sent."
                        )
                );

        String otp = String.format(
                "%06d",
                ThreadLocalRandom.current().nextInt(0, 1_000_000)
        );

        user.setPasswordResetOtp(otp);

        user.setPasswordResetOtpExpiry(
                LocalDateTime.now().plusMinutes(10)
        );

        // Invalidate any previous reset token.
        user.setPasswordResetToken(null);
        user.setPasswordResetTokenExpiry(null);

        userRepository.save(user);

        emailService.sendPasswordResetOtp(
                user.getEmail(),
                user.getName(),
                otp
        );
    }

    public VerifyResetOtpResponse verifyResetOtp(
            VerifyResetOtpRequest request) {

        User user = userRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("Invalid email or OTP.")
                );

        if (user.getPasswordResetOtp() == null ||
                user.getPasswordResetOtpExpiry() == null) {

            throw new RuntimeException(
                    "No password reset code found."
            );
        }

        if (user.getPasswordResetOtpExpiry()
                .isBefore(LocalDateTime.now())) {

            user.setPasswordResetOtp(null);
            user.setPasswordResetOtpExpiry(null);

            userRepository.save(user);

            throw new RuntimeException(
                    "Password reset code has expired."
            );
        }

        if (!user.getPasswordResetOtp()
                .equals(request.getOtp())) {

            throw new RuntimeException(
                    "Invalid password reset code."
            );
        }

        String resetToken = UUID.randomUUID().toString();

        user.setPasswordResetOtp(null);
        user.setPasswordResetOtpExpiry(null);

        user.setPasswordResetToken(resetToken);

        user.setPasswordResetTokenExpiry(
                LocalDateTime.now().plusMinutes(10)
        );

        userRepository.save(user);

        return new VerifyResetOtpResponse(
                "OTP verified successfully.",
                resetToken
        );
    }


    public void resetPassword(
            ResetPasswordRequest request) {

        if (!request.getNewPassword()
                .equals(request.getConfirmPassword())) {

            throw new RuntimeException(
                    "Passwords do not match."
            );
        }

        User user = userRepository
                .findByPasswordResetToken(
                        request.getResetToken()
                )
                .orElseThrow(() ->
                        new RuntimeException(
                                "Invalid or expired reset session."
                        )
                );

        if (user.getPasswordResetTokenExpiry() == null ||
                user.getPasswordResetTokenExpiry()
                        .isBefore(LocalDateTime.now())) {

            throw new RuntimeException(
                    "Password reset session has expired."
            );
        }

        user.setPassword(
                passwordEncoder.encode(
                        request.getNewPassword()
                )
        );

        // Make the reset token single-use.
        user.setPasswordResetToken(null);
        user.setPasswordResetTokenExpiry(null);

        userRepository.save(user);
    }

}
package com.cognitiveai.backend.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendVerificationOtp(
            String to,
            String name,
            String otp) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(to);
        message.setSubject("Your Cogin verification code");

        message.setText(
                "Hi " + name + ",\n\n" +

                        "Welcome to Cogin!\n\n" +

                        "Your email verification code is:\n\n" +

                        otp + "\n\n" +

                        "This code will expire in 10 minutes.\n\n" +

                        "If you did not create a Cogin account, "
                        + "you can safely ignore this email.\n\n" +

                        "Thanks,\n" +
                        "Cogin"
        );

        mailSender.send(message);
    }

    public void sendPasswordResetOtp(
            String to,
            String name,
            String otp) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(to);
        message.setSubject("Your Cogin password reset code");

        message.setText(
                "Hi " + name + ",\n\n" +

                        "We received a request to reset your Cogin password.\n\n" +

                        "Your password reset code is:\n\n" +

                        otp + "\n\n" +

                        "This code will expire in 10 minutes.\n\n" +

                        "If you did not request a password reset, "
                        + "you can safely ignore this email.\n\n" +

                        "Thanks,\n" +
                        "Cogin"
        );

        mailSender.send(message);
    }
}
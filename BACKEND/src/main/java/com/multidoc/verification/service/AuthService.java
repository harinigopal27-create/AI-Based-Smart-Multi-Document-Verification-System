
package com.multidoc.verification.service;

import com.multidoc.verification.dto.AuthResponse;
import com.multidoc.verification.dto.LoginRequest;
import com.multidoc.verification.dto.RegisterRequest;
import com.multidoc.verification.entity.User;
import com.multidoc.verification.enums.Role;
import com.multidoc.verification.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {

        String email = request.getEmail()
                .trim()
                .toLowerCase(Locale.ROOT);

        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException(
                    "An account with this email already exists."
            );
        }

        String language = request.getPreferredLanguage();

        if (language == null || language.isBlank()) {
            language = "en";
        }

        language = language.trim().toLowerCase(Locale.ROOT);

        if (!language.equals("en") && !language.equals("ta")) {
            throw new IllegalArgumentException(
                    "Language must be English (en) or Tamil (ta)."
            );
        }

        User user = new User();

        user.setFullName(request.getFullName().trim());
        user.setEmail(email);
        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );
        user.setRole(Role.USER);
        user.setPreferredLanguage(language);
        user.setEnabled(true);

        User savedUser = userRepository.save(user);

        return new AuthResponse(
                savedUser.getId(),
                savedUser.getFullName(),
                savedUser.getEmail(),
                savedUser.getRole(),
                savedUser.getPreferredLanguage(),
                "Registration successful."
        );
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {

        String email = request.getEmail()
                .trim()
                .toLowerCase(Locale.ROOT);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Invalid email or password."
                ));

        if (!user.isEnabled()) {
            throw new IllegalArgumentException(
                    "Your account is disabled."
            );
        }

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new IllegalArgumentException(
                    "Invalid email or password."
            );
        }

        return new AuthResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole(),
                user.getPreferredLanguage(),
                "Login successful."
        );
    }
}

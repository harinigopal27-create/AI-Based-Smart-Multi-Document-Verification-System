
package com.multidoc.verification.dto;

import com.multidoc.verification.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class AuthResponse {

    private Long userId;

    private String fullName;

    private String email;

    private Role role;

    private String preferredLanguage;

    private String message;
}

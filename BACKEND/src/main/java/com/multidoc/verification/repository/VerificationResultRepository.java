
package com.multidoc.verification.repository;

import com.multidoc.verification.entity.VerificationResult;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface VerificationResultRepository
        extends JpaRepository<VerificationResult, Long> {

    Optional<VerificationResult> findByDocument_Id(Long documentId);

    boolean existsByDocument_Id(Long documentId);
}

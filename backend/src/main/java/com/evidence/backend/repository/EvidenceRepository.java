package com.evidence.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.evidence.backend.entity.Evidence;

@Repository
public interface EvidenceRepository extends JpaRepository<Evidence, Long> {

 List<Evidence> findByCaseId(String caseId);
List<Evidence> findByStatus(String status);
List<Evidence> findByCaseIdAndStatus(String caseId, String status);
    
}

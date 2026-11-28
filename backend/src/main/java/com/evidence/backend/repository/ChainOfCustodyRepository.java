package com.evidence.backend.repository;

import com.evidence.backend.model.ChainOfCustody;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ChainOfCustodyRepository extends JpaRepository<ChainOfCustody, Long> {

 
    List<ChainOfCustody> findByEvidenceIdOrderByTimestampAsc(Long evidenceId);
}

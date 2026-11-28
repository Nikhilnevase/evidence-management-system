package com.evidence.backend.services;

import com.evidence.backend.model.ChainOfCustody;
import com.evidence.backend.repository.ChainOfCustodyRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChainOfCustodyService {

    private final ChainOfCustodyRepository custodyRepository;

    public ChainOfCustodyService(ChainOfCustodyRepository custodyRepository) {
        this.custodyRepository = custodyRepository;
    }

    
    public ChainOfCustody addLog(
            Long evidenceId,
            String action,
            String performedBy,
            String targetRole,
            String remarks,
            String transactionHash
    ) {
        ChainOfCustody log = new ChainOfCustody();

        log.setEvidenceId(evidenceId);
        log.setAction(action);
        log.setPerformedBy(performedBy);
        log.setTargetRole(targetRole);
        log.setRemarks(remarks);
        log.setTransactionHash(transactionHash);

        return custodyRepository.save(log);
    }

 
    public List<ChainOfCustody> getLogsByEvidenceId(Long evidenceId) {
        return custodyRepository.findByEvidenceIdOrderByTimestampAsc(evidenceId);
    }
}
package com.evidence.backend.services;

import com.evidence.backend.DTO.EvidenceDTO;
import com.evidence.backend.entity.Evidence;

public class EvidenceMapper {

    public static EvidenceDTO toDTO(Evidence e) {

        EvidenceDTO dto = new EvidenceDTO();

        dto.setId(e.getId());
        dto.setCaseId(e.getCaseId());
        dto.setFileName(e.getFileName());
        dto.setIpfsHash(e.getIpfsHash());
        dto.setTransactionHash(e.getBlockchainTxHash());
        dto.setUploadedBy(e.getUploadedBy());
        dto.setUploadedAt(e.getCreatedAt()); // IMPORTANT mapping

        return dto;
    }
}



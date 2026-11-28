package com.evidence.backend.services;

import com.evidence.backend.DTO.EvidenceDTO;
import com.evidence.backend.entity.Evidence;
import com.evidence.backend.repository.EvidenceRepository;
import com.evidence.backend.services.ChainOfCustodyService;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;


import java.time.LocalDateTime;
import java.util.List;

@Service
public class EvidenceService {

    private final EvidenceRepository evidenceRepository;
    private final IpfsService ipfsService;
    private final BlockchainService blockchainService;
  private final ChainOfCustodyService custodyService;

public EvidenceService(
        EvidenceRepository evidenceRepository,
        IpfsService ipfsService,
        BlockchainService blockchainService,
        ChainOfCustodyService custodyService
) {
    this.evidenceRepository = evidenceRepository;
    this.ipfsService = ipfsService;
    this.blockchainService = blockchainService;
    this.custodyService = custodyService;
}

  
    public EvidenceDTO uploadEvidence(MultipartFile file,
                                              String caseId,
                                              String uploadedBy) throws Exception {

        System.out.println("UPLOAD API HIT");


     
        String ipfsHash = ipfsService.uploadFile(
                file.getBytes(),
                file.getOriginalFilename()
        );

      
        String txHash = blockchainService
                .storeEvidenceHash(ipfsHash, uploadedBy);

       
        Evidence evidence = new Evidence();
        evidence.setCaseId(caseId);
        evidence.setFileName(file.getOriginalFilename());
        evidence.setIpfsHash(ipfsHash);
        evidence.setBlockchainTxHash(txHash);
        evidence.setUploadedBy(uploadedBy);
        evidence.setCreatedAt(LocalDateTime.now());

        Evidence saved = evidenceRepository.save(evidence);

        custodyService.addLog(
        saved.getId(),                      
        "UPLOADED",                         
        uploadedBy,                     
        "INITIAL_SUBMISSION",                
        "Evidence uploaded to IPFS + Blockchain",
        saved.getBlockchainTxHash()          
);

        
        EvidenceDTO dto = new EvidenceDTO();
        dto.setId(saved.getId());
        dto.setCaseId(saved.getCaseId());
        dto.setFileName(saved.getFileName());
        dto.setIpfsHash(saved.getIpfsHash());
        dto.setTransactionHash(saved.getBlockchainTxHash());
        dto.setUploadedBy(saved.getUploadedBy());
        dto.setUploadedAt(saved.getCreatedAt());

        return EvidenceMapper.toDTO(saved);
    }

 
 public EvidenceDTO getEvidenceById(Long id) {

        Evidence evidence = evidenceRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Evidence not found with id: " + id)
                );

        return EvidenceMapper.toDTO(evidence);
    }

public Evidence getEvidenceEntity(Long id) {

    return evidenceRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Evidence not found with id: " + id));
}

public List<EvidenceDTO> getEvidenceByCaseId(String caseId) {

    List<Evidence> evidences = evidenceRepository.findByCaseId(caseId);

    return evidences.stream()
            .map(EvidenceMapper::toDTO)
            .toList();
}
public List<EvidenceDTO> getAllEvidence() {

    List<Evidence> list = evidenceRepository.findAll();

return list.stream().map(e -> new EvidenceDTO(
        e.getId(),
        e.getCaseId(),
        e.getFileName(),
        e.getIpfsHash(),
        e.getBlockchainTxHash(),
        e.getUploadedAt(),
        e.getUploadedBy(),
        e.getStatus()
)).toList();


}
public void verifyEvidence(Long id, String status) {

  
    Evidence evidence = evidenceRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("Evidence not found")
            );

 
    evidence.setStatus(status);

   
    Evidence updated = evidenceRepository.save(evidence);

   
    custodyService.addLog(
            updated.getId(),

    
            status.equalsIgnoreCase("APPROVED")
                    ? "APPROVED"
                    : "REJECTED",

          
            "JUDGE",

         
            "COURT_REVIEW",

           
            status.equalsIgnoreCase("APPROVED")
                    ? "Evidence approved by judge"
                    : "Evidence rejected by judge",

            
            updated.getBlockchainTxHash()
    );
}



}
        

      



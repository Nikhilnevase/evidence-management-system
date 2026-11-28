package com.evidence.backend.controllers;

import com.evidence.backend.DTO.EvidenceDTO;
import com.evidence.backend.entity.Evidence;
import com.evidence.backend.entity.AuditLog;
import com.evidence.backend.repository.AuditLogRepository;
import com.evidence.backend.repository.EvidenceRepository;
import com.evidence.backend.services.BlockchainService;
import com.evidence.backend.services.EvidenceService;
import com.evidence.backend.services.IpfsService;

import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/evidence")
public class EvidenceController {

    private final EvidenceService evidenceService;
    private final IpfsService ipfsService;
    private final BlockchainService blockchainService;
    private final AuditLogRepository auditLogRepository;
    private final EvidenceRepository evidenceRepository;

  
    public EvidenceController(
            EvidenceService evidenceService,
            IpfsService ipfsService,
            BlockchainService blockchainService,
            AuditLogRepository auditLogRepository,
            EvidenceRepository evidenceRepository) {

        this.evidenceService = evidenceService;
        this.ipfsService = ipfsService;
        this.blockchainService = blockchainService;
        this.auditLogRepository = auditLogRepository;
        this.evidenceRepository = evidenceRepository;
    }


    @PreAuthorize("hasAnyRole('POLICE','HOSPITAL','LAB')")
    @PostMapping("/upload")
    public ResponseEntity<EvidenceDTO> uploadEvidence(
            @RequestParam("file") MultipartFile file,
            @RequestParam("caseId") String caseId,
            @RequestParam("uploadedBy") String username) throws Exception {

        EvidenceDTO response = evidenceService.uploadEvidence(file, caseId, username);

        // ✅ AUDIT LOG
        auditLogRepository.save(
                new AuditLog(null, "UPLOAD", username, response.getId(), LocalDateTime.now())
        );

        return ResponseEntity.ok(response);
    }

    
    @PreAuthorize("hasAnyRole('POLICE','JUDGE')")
    @GetMapping("/{id}")
    public ResponseEntity<EvidenceDTO> getEvidence(@PathVariable Long id) {

        EvidenceDTO evidenceDTO = evidenceService.getEvidenceById(id);
        return ResponseEntity.ok(evidenceDTO);
    }

    
    @PreAuthorize("hasAnyRole('POLICE','JUDGE')")
    @GetMapping("/case/{caseId}")
    public ResponseEntity<List<EvidenceDTO>> getByCaseId(@PathVariable String caseId) {

        return ResponseEntity.ok(evidenceService.getEvidenceByCaseId(caseId));
    }

    // ================= DOWNLOAD =================
    @PreAuthorize("hasAnyRole('POLICE','HOSPITAL','LAB','JUDGE')")
    @GetMapping("/download/{id}")
    public ResponseEntity<byte[]> downloadEvidence(@PathVariable Long id) throws Exception {

        Evidence evidence = evidenceService.getEvidenceEntity(id);
        byte[] fileBytes = ipfsService.download(evidence.getIpfsHash());

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + evidence.getFileName() + "\"")
                .body(fileBytes);
    }

    
    @PreAuthorize("hasAnyRole('POLICE','JUDGE')")
    @GetMapping("/all")
    public List<EvidenceDTO> getAllEvidence() {
        return evidenceService.getAllEvidence();
    }

  
    @PreAuthorize("hasRole('JUDGE')")
    @PostMapping("/verify/{id}")
    public ResponseEntity<String> verifyEvidence(
            @PathVariable Long id,
            @RequestParam String status,
            @RequestParam String username) {

        evidenceService.verifyEvidence(id, status);

      
        auditLogRepository.save(
                new AuditLog(null, status, username, id, LocalDateTime.now())
        );

        return ResponseEntity.ok("Evidence " + status);
    }

    
    @PreAuthorize("hasAnyRole('POLICE','JUDGE')")
    @GetMapping("/search")
    public List<Evidence> search(
            @RequestParam(required = false) String caseId,
            @RequestParam(required = false) String status) {

        if (caseId != null && status != null && !caseId.isEmpty() && !status.isEmpty())
            return evidenceRepository.findByCaseIdAndStatus(caseId, status);

        if (caseId != null && !caseId.isEmpty())
            return evidenceRepository.findByCaseId(caseId);

        if (status != null && !status.isEmpty())
            return evidenceRepository.findByStatus(status);

        return evidenceRepository.findAll();
    }

 
    @GetMapping("/blockchain/health")
    public ResponseEntity<String> blockchainHealth() {
        return ResponseEntity.ok(blockchainService.checkConnection());
    }
}
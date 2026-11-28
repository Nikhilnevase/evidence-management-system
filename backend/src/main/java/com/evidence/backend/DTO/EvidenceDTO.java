package com.evidence.backend.DTO;

import java.time.LocalDateTime;



public class EvidenceDTO {

    private Long id;
    private String caseId;
    private String fileName;
    private String ipfsHash;
    private String transactionHash;
    private LocalDateTime uploadedAt;
    private String uploadedBy;
    private String status;


    public EvidenceDTO() {
    }

    public EvidenceDTO(Long id,
                   String caseId,
                   String fileName,
                   String ipfsHash,
                   String transactionHash,
                   LocalDateTime uploadedAt,
                   String uploadedBy,
                   String status)
{

        this.id = id;
        this.caseId = caseId;
        this.fileName = fileName;
        this.ipfsHash = ipfsHash;
        this.transactionHash = transactionHash;
        this.uploadedAt = uploadedAt;
        this.uploadedBy = uploadedBy;
        this.status = status;
    }

  
    public Long getId() { return id; }
    public String getCaseId() { return caseId; }
    public String getFileName() { return fileName; }
    public String getIpfsHash() { return ipfsHash; }
    public String getTransactionHash() { return transactionHash; }
    public LocalDateTime getUploadedAt() { return uploadedAt; }
    public String getUploadedBy() { return uploadedBy; }
    public String getStatus() { return status; }

  
    public void setId(Long id) { this.id = id; }
    public void setCaseId(String caseId) { this.caseId = caseId; }
    public void setFileName(String fileName) { this.fileName = fileName; }
    public void setIpfsHash(String ipfsHash) { this.ipfsHash = ipfsHash; }
    public void setTransactionHash(String transactionHash) { this.transactionHash = transactionHash; }
    public void setUploadedAt(LocalDateTime uploadedAt) { this.uploadedAt = uploadedAt; }
    public void setUploadedBy(String uploadedBy) { this.uploadedBy = uploadedBy; }
    public void setStatus(String status) { this.status = status; }
}



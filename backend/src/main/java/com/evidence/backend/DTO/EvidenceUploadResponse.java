package com.evidence.backend.DTO;



public class EvidenceUploadResponse {

    private String message;
    private String ipfsHash;
    private String transactionHash;

    public EvidenceUploadResponse() {
    }

    public EvidenceUploadResponse(String message, String ipfsHash, String transactionHash) {
        this.message = message;
        this.ipfsHash = ipfsHash;
        this.transactionHash = transactionHash;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getIpfsHash() {
        return ipfsHash;
    }

    public void setIpfsHash(String ipfsHash) {
        this.ipfsHash = ipfsHash;
    }

    public String getTransactionHash() {
        return transactionHash;
    }

    public void setTransactionHash(String transactionHash) {
        this.transactionHash = transactionHash;
    }
}


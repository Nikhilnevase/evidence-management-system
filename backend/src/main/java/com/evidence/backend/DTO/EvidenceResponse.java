package com.evidence.backend.DTO;

public class EvidenceResponse {

    private String ipfsHash;
    private String timestamp;
    private String uploader;

    public EvidenceResponse() {
    }

    public EvidenceResponse(String ipfsHash, String timestamp, String uploader) {
        this.ipfsHash = ipfsHash;
        this.timestamp = timestamp;
        this.uploader = uploader;
    }

    public String getIpfsHash() {
        return ipfsHash;
    }

    public void setIpfsHash(String ipfsHash) {
        this.ipfsHash = ipfsHash;
    }

    public String getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(String timestamp) {
        this.timestamp = timestamp;
    }

    public String getUploader() {
        return uploader;
    }

    public void setUploader(String uploader) {
        this.uploader = uploader;
    }
}


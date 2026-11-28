package com.evidence.backend.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class AuditLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String action;
    private String username;
    private Long evidenceId;
    private LocalDateTime timestamp;

    public AuditLog(Long id, String action, String username, Long evidenceId, LocalDateTime timestamp) {
    this.id = id;
    this.action = action;
    this.username = username;
    this.evidenceId = evidenceId;
    this.timestamp = timestamp;
}
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }
    public String getAction() {
        return action;
    }
    public void setAction(String action) {
        this.action = action;
    }
    public String getUsername() {
        return username;
    }
    public void setUsername(String username) {
        this.username = username;
    }
    public Long getEvidenceId() {
        return evidenceId;
    }
    public void setEvidenceId(Long evidenceId) {
        this.evidenceId = evidenceId;
    }
    public LocalDateTime getTimestamp() {
        return timestamp;
    }
    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }

    
}
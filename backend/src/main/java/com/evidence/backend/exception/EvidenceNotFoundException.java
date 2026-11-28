package com.evidence.backend.exception;


public class EvidenceNotFoundException extends RuntimeException {

    public EvidenceNotFoundException(String message) {
        super(message);
    }
}


package com.evidence.backend.model;

public enum UserRole {

    ROLE_POLICE,
    ROLE_HOSPITAL,
    ROLE_LAB,
    ROLE_JUDGE;

    public String getAuthority() {
        return name();
    }
}

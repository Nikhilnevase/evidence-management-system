
package com.evidence.backend.DTO;

public class AuthResponseWithRole {
    private String token;
    private String role;

    public AuthResponseWithRole(String token, String role) {
        this.token = token;
        this.role = role;
    }

    public String getToken() { return token; }
    public String getRole() { return role; }
    public void setToken(String token) { this.token = token; }
    public void setRole(String role) { this.role = role; }
}

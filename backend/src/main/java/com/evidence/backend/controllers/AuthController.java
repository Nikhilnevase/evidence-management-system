package com.evidence.backend.controllers;

import com.evidence.backend.DTO.AuthRequest;

import com.evidence.backend.DTO.AuthResponseWithRole;
import com.evidence.backend.security.JwtUtil;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.*;



@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserDetailsService userDetailsService;

    @Autowired
    private JwtUtil jwtUtil;

    
@PostMapping("/login")
public ResponseEntity<?> login(@RequestBody AuthRequest request) {
       System.out.println("LOGIN API HIT");
    authenticationManager.authenticate(
        new UsernamePasswordAuthenticationToken(
            request.getUsername(),
            request.getPassword()
        )
    );

    UserDetails userDetails = userDetailsService.loadUserByUsername(request.getUsername());

    String token = jwtUtil.generateToken(userDetails);

   
    String role = userDetails.getAuthorities().iterator().next().getAuthority().replace("ROLE_", "");

    return ResponseEntity.ok(new AuthResponseWithRole(token, role));
}
}


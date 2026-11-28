package com.evidence.backend.controllers;

import com.evidence.backend.model.ChainOfCustody;
import com.evidence.backend.services.ChainOfCustodyService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/custody")
@CrossOrigin(origins = "*")
public class ChainOfCustodyController {

    private final ChainOfCustodyService custodyService;

    public ChainOfCustodyController(ChainOfCustodyService custodyService) {
        this.custodyService = custodyService;
    }

    
    @GetMapping("/{evidenceId}")
    public List<ChainOfCustody> getCustodyLogs(
            @PathVariable Long evidenceId
    ) {
        return custodyService.getLogsByEvidenceId(evidenceId);
    }
}
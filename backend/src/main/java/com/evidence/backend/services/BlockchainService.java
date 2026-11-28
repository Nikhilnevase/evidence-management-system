package com.evidence.backend.services;

import com.evidence.backend.contracts.EvidenceStorage;
import org.springframework.stereotype.Service;
import org.web3j.protocol.Web3j;
import org.web3j.protocol.core.methods.response.TransactionReceipt;

import java.math.BigInteger;

@Service
public class BlockchainService {

    private final EvidenceStorage contract;
    private final Web3j web3j;

    public BlockchainService(EvidenceStorage contract, Web3j web3j) {
        this.contract = contract;
        this.web3j = web3j;
    }


    public String storeEvidenceHash(String ipfsHash,
                                    String uploadedBy) throws Exception {

        TransactionReceipt receipt =
                contract.uploadEvidence(ipfsHash, uploadedBy).send();

        return receipt.getTransactionHash();
    }

 
    public String checkConnection() {
        try {
            BigInteger blockNumber =
                    web3j.ethBlockNumber().send().getBlockNumber();

            return "✅ Blockchain connected. Current block: " + blockNumber;
        } catch (Exception e) {
            return "❌ Blockchain connection FAILED: " + e.getMessage();
        }
    }
}


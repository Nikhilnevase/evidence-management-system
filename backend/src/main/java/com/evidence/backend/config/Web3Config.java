package com.evidence.backend.config;

import com.evidence.backend.contracts.EvidenceStorage;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.web3j.crypto.Credentials;
import org.web3j.protocol.Web3j;
import org.web3j.protocol.http.HttpService;
import org.web3j.tx.gas.StaticGasProvider;

import java.math.BigInteger;

@Configuration
public class Web3Config {

    @Value("${blockchain.rpc.url}")
    private String rpcUrl;

    @Value("${blockchain.private.key}")
    private String privateKey;

    @Value("${blockchain.contract.address}")
    private String contractAddress;

    @Value("${blockchain.gas.price}")
    private BigInteger gasPrice;

    @Value("${blockchain.gas.limit}")
    private BigInteger gasLimit;

   
    @Bean
    public Web3j web3j() {
        return Web3j.build(new HttpService(rpcUrl));
    }

    
    @Bean
    public Credentials credentials() {
        return Credentials.create(privateKey);
    }

   
    @Bean
    public EvidenceStorage evidenceStorage(Web3j web3j,
                                           Credentials credentials) {

        return EvidenceStorage.load(
                contractAddress,
                web3j,
                credentials,
                new StaticGasProvider(gasPrice, gasLimit)
        );
    }
}

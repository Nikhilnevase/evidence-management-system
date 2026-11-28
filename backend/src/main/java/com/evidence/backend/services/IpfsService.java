package com.evidence.backend.services;

import io.ipfs.api.IPFS;
import io.ipfs.api.MerkleNode;
import io.ipfs.api.NamedStreamable;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.InputStream;
import java.net.URI;
import java.io.IOException;

@Service
public class IpfsService {

    private final IPFS ipfs;

 
    @Value("${ipfs.gateway}")
    private String ipfsGateway;


    public IpfsService(@Value("${ipfs.url}") String ipfsUrl) {
        this.ipfs = new IPFS(ipfsUrl);
    }

    
    public String uploadFile(byte[] fileBytes, String fileName) throws Exception {

        NamedStreamable.ByteArrayWrapper file =
                new NamedStreamable.ByteArrayWrapper(fileName, fileBytes);

        MerkleNode response = ipfs.add(file).get(0);

        String hash = response.hash.toString();

        System.out.println("✅ FILE STORED IN IPFS: " + hash);

        return hash;
    }

   
    public byte[] download(String hash) throws IOException {

        String fileUrl = ipfsGateway + hash;

        System.out.println("📥 Downloading from IPFS: " + fileUrl);

        try (InputStream in = URI.create(fileUrl).toURL().openStream()) {
            return in.readAllBytes();
        }
    }
}



// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract EvidenceStorage {

    struct Evidence {
        string ipfsHash;
        uint256 timestamp;
        string uploader;
    }

    Evidence[] public evidences;

    function uploadEvidence(
        string memory _ipfsHash,
        string memory _uploader
    ) public {
        evidences.push(Evidence(
            _ipfsHash,
            block.timestamp,
            _uploader
        ));
    }

    function getEvidence(uint256 index)
        public
        view
        returns (string memory, uint256, string memory)
    {
        Evidence memory e = evidences[index];
        return (e.ipfsHash, e.timestamp, e.uploader);
    }

    function getEvidenceCount() public view returns (uint256) {
        return evidences.length;
    }
}
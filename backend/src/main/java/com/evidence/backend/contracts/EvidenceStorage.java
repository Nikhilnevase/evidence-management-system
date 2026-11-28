package com.evidence.backend.contracts;

import java.math.BigInteger;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.concurrent.Callable;
import org.web3j.abi.TypeReference;
import org.web3j.abi.datatypes.Function;
import org.web3j.abi.datatypes.Type;
import org.web3j.abi.datatypes.Utf8String;
import org.web3j.abi.datatypes.generated.Uint256;
import org.web3j.crypto.Credentials;
import org.web3j.protocol.Web3j;
import org.web3j.protocol.core.RemoteCall;
import org.web3j.protocol.core.RemoteFunctionCall;
import org.web3j.protocol.core.methods.response.TransactionReceipt;
import org.web3j.tuples.generated.Tuple3;
import org.web3j.tx.Contract;
import org.web3j.tx.TransactionManager;
import org.web3j.tx.gas.ContractGasProvider;


@SuppressWarnings("rawtypes")
public class EvidenceStorage extends Contract {
    public static final String BINARY = "6080604052348015600e575f5ffd5b506106e98061001c5f395ff3fe608060405234801561000f575f5ffd5b506004361061004a575f3560e01c806307fbaad51461004e5780632e4546cd14610063578063b8d444871461008e578063c956f1431461009e575b5f5ffd5b61006161005c366004610485565b6100b1565b005b6100766100713660046104ea565b610132565b6040516100859392919061052f565b60405180910390f35b5f54604051908152602001610085565b6100766100ac3660046104ea565b610272565b604080516060810182528381524260208201529081018290525f8054600181018255908052815160039091027f290decd9548b62a8d60345a988386fc84ba6bc95484008f6362f93160ef3e5630190819061010c90826105e4565b50602082015160018201556040820151600282019061012b90826105e4565b5050505050565b5f8181548110610140575f80fd5b905f5260205f2090600302015f91509050805f01805461015f90610563565b80601f016020809104026020016040519081016040528092919081815260200182805461018b90610563565b80156101d65780601f106101ad576101008083540402835291602001916101d6565b820191905f5260205f20905b8154815290600101906020018083116101b957829003601f168201915b5050505050908060010154908060020180546101f190610563565b80601f016020809104026020016040519081016040528092919081815260200182805461021d90610563565b80156102685780601f1061023f57610100808354040283529160200191610268565b820191905f5260205f20905b81548152906001019060200180831161024b57829003601f168201915b5050505050905083565b60605f60605f5f858154811061028a5761028a61069f565b905f5260205f2090600302016040518060600160405290815f820180546102b090610563565b80601f01602080910402602001604051908101604052809291908181526020018280546102dc90610563565b80156103275780601f106102fe57610100808354040283529160200191610327565b820191905f5260205f20905b81548152906001019060200180831161030a57829003601f168201915b505050505081526020016001820154815260200160028201805461034a90610563565b80601f016020809104026020016040519081016040528092919081815260200182805461037690610563565b80156103c15780601f10610398576101008083540402835291602001916103c1565b820191905f5260205f20905b8154815290600101906020018083116103a457829003601f168201915b5050509190925250508151602083015160409093015190989297509550909350505050565b634e487b7160e01b5f52604160045260245ffd5b5f82601f830112610409575f5ffd5b813567ffffffffffffffff811115610423576104236103e6565b604051601f8201601f19908116603f0116810167ffffffffffffffff81118282101715610452576104526103e6565b604052818152838201602001851015610469575f5ffd5b816020850160208301375f918101602001919091529392505050565b5f5f60408385031215610496575f5ffd5b823567ffffffffffffffff8111156104ac575f5ffd5b6104b8858286016103fa565b925050602083013567ffffffffffffffff8111156104d4575f5ffd5b6104e0858286016103fa565b9150509250929050565b5f602082840312156104fa575f5ffd5b5035919050565b5f81518084528060208401602086015e5f602082860101526020601f19601f83011685010191505092915050565b606081525f6105416060830186610501565b84602084015282810360408401526105598185610501565b9695505050505050565b600181811c9082168061057757607f821691505b60208210810361059557634e487b7160e01b5f52602260045260245ffd5b50919050565b601f8211156105df57805f5260205f20601f840160051c810160208510156105c05750805b601f840160051c820191505b8181101561012b575f81556001016105cc565b505050565b815167ffffffffffffffff8111156105fe576105fe6103e6565b6106128161060c8454610563565b8461059b565b6020601f821160018114610644575f831561062d5750848201515b5f19600385901b1c1916600184901b17845561012b565b5f84815260208120601f198516915b828110156106735787850151825560209485019460019092019101610653565b508482101561069057868401515f19600387901b60f8161c191681555b50505050600190811b01905550565b634e487b7160e01b5f52603260045260245ffdfea2646970667358221220d633db96dfd9a109dc16684efb68f54cdef7956d61273e8b0cd4a80557c4c68d64736f6c634300081e0033";

    public static final String FUNC_EVIDENCES = "evidences";

    public static final String FUNC_GETEVIDENCE = "getEvidence";

    public static final String FUNC_GETEVIDENCECOUNT = "getEvidenceCount";

    public static final String FUNC_UPLOADEVIDENCE = "uploadEvidence";

    @Deprecated
    protected EvidenceStorage(String contractAddress, Web3j web3j, Credentials credentials, BigInteger gasPrice, BigInteger gasLimit) {
        super(BINARY, contractAddress, web3j, credentials, gasPrice, gasLimit);
    }

    protected EvidenceStorage(String contractAddress, Web3j web3j, Credentials credentials, ContractGasProvider contractGasProvider) {
        super(BINARY, contractAddress, web3j, credentials, contractGasProvider);
    }

    @Deprecated
    protected EvidenceStorage(String contractAddress, Web3j web3j, TransactionManager transactionManager, BigInteger gasPrice, BigInteger gasLimit) {
        super(BINARY, contractAddress, web3j, transactionManager, gasPrice, gasLimit);
    }

    protected EvidenceStorage(String contractAddress, Web3j web3j, TransactionManager transactionManager, ContractGasProvider contractGasProvider) {
        super(BINARY, contractAddress, web3j, transactionManager, contractGasProvider);
    }

    public RemoteFunctionCall<Tuple3<String, BigInteger, String>> evidences(BigInteger param0) {
        final Function function = new Function(FUNC_EVIDENCES, 
                Arrays.<Type>asList(new org.web3j.abi.datatypes.generated.Uint256(param0)), 
                Arrays.<TypeReference<?>>asList(new TypeReference<Utf8String>() {}, new TypeReference<Uint256>() {}, new TypeReference<Utf8String>() {}));
        return new RemoteFunctionCall<Tuple3<String, BigInteger, String>>(function,
                new Callable<Tuple3<String, BigInteger, String>>() {
                    @Override
                    public Tuple3<String, BigInteger, String> call() throws Exception {
                        List<Type> results = executeCallMultipleValueReturn(function);
                        return new Tuple3<String, BigInteger, String>(
                                (String) results.get(0).getValue(), 
                                (BigInteger) results.get(1).getValue(), 
                                (String) results.get(2).getValue());
                    }
                });
    }

    public RemoteFunctionCall<Tuple3<String, BigInteger, String>> getEvidence(BigInteger index) {
        final Function function = new Function(FUNC_GETEVIDENCE, 
                Arrays.<Type>asList(new org.web3j.abi.datatypes.generated.Uint256(index)), 
                Arrays.<TypeReference<?>>asList(new TypeReference<Utf8String>() {}, new TypeReference<Uint256>() {}, new TypeReference<Utf8String>() {}));
        return new RemoteFunctionCall<Tuple3<String, BigInteger, String>>(function,
                new Callable<Tuple3<String, BigInteger, String>>() {
                    @Override
                    public Tuple3<String, BigInteger, String> call() throws Exception {
                        List<Type> results = executeCallMultipleValueReturn(function);
                        return new Tuple3<String, BigInteger, String>(
                                (String) results.get(0).getValue(), 
                                (BigInteger) results.get(1).getValue(), 
                                (String) results.get(2).getValue());
                    }
                });
    }

    public RemoteFunctionCall<BigInteger> getEvidenceCount() {
        final Function function = new Function(FUNC_GETEVIDENCECOUNT, 
                Arrays.<Type>asList(), 
                Arrays.<TypeReference<?>>asList(new TypeReference<Uint256>() {}));
        return executeRemoteCallSingleValueReturn(function, BigInteger.class);
    }

    public RemoteFunctionCall<TransactionReceipt> uploadEvidence(String _ipfsHash, String _uploader) {
        final Function function = new Function(
                FUNC_UPLOADEVIDENCE, 
                Arrays.<Type>asList(new org.web3j.abi.datatypes.Utf8String(_ipfsHash), 
                new org.web3j.abi.datatypes.Utf8String(_uploader)), 
                Collections.<TypeReference<?>>emptyList());
        return executeRemoteCallTransaction(function);
    }

    @Deprecated
    public static EvidenceStorage load(String contractAddress, Web3j web3j, Credentials credentials, BigInteger gasPrice, BigInteger gasLimit) {
        return new EvidenceStorage(contractAddress, web3j, credentials, gasPrice, gasLimit);
    }

    @Deprecated
    public static EvidenceStorage load(String contractAddress, Web3j web3j, TransactionManager transactionManager, BigInteger gasPrice, BigInteger gasLimit) {
        return new EvidenceStorage(contractAddress, web3j, transactionManager, gasPrice, gasLimit);
    }

    public static EvidenceStorage load(String contractAddress, Web3j web3j, Credentials credentials, ContractGasProvider contractGasProvider) {
        return new EvidenceStorage(contractAddress, web3j, credentials, contractGasProvider);
    }

    public static EvidenceStorage load(String contractAddress, Web3j web3j, TransactionManager transactionManager, ContractGasProvider contractGasProvider) {
        return new EvidenceStorage(contractAddress, web3j, transactionManager, contractGasProvider);
    }

    public static RemoteCall<EvidenceStorage> deploy(Web3j web3j, Credentials credentials, ContractGasProvider contractGasProvider) {
        return deployRemoteCall(EvidenceStorage.class, web3j, credentials, contractGasProvider, BINARY, "");
    }

    @Deprecated
    public static RemoteCall<EvidenceStorage> deploy(Web3j web3j, Credentials credentials, BigInteger gasPrice, BigInteger gasLimit) {
        return deployRemoteCall(EvidenceStorage.class, web3j, credentials, gasPrice, gasLimit, BINARY, "");
    }

    public static RemoteCall<EvidenceStorage> deploy(Web3j web3j, TransactionManager transactionManager, ContractGasProvider contractGasProvider) {
        return deployRemoteCall(EvidenceStorage.class, web3j, transactionManager, contractGasProvider, BINARY, "");
    }

    @Deprecated
    public static RemoteCall<EvidenceStorage> deploy(Web3j web3j, TransactionManager transactionManager, BigInteger gasPrice, BigInteger gasLimit) {
        return deployRemoteCall(EvidenceStorage.class, web3j, transactionManager, gasPrice, gasLimit, BINARY, "");
    }
}

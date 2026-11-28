package com.evidence.backend.exception;



import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {
@ExceptionHandler(EvidenceNotFoundException.class)
public ResponseEntity<ErrorResponse> handleEvidenceNotFound(
        EvidenceNotFoundException ex
) {

    ErrorResponse error = new ErrorResponse(
            "NOT_FOUND",
            ex.getMessage()
    );

    return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
}


  

}


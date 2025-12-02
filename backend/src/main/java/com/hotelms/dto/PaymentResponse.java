package com.hotelms.dto;

public class PaymentResponse {
    private boolean success;
    private String message;
    private String paymentId;
    private String transactionId;
    
    public PaymentResponse() {
    }
    
    public PaymentResponse(boolean success, String message, String paymentId, String transactionId) {
        this.success = success;
        this.message = message;
        this.paymentId = paymentId;
        this.transactionId = transactionId;
    }
    
    public boolean isSuccess() {
        return success;
    }
    
    public void setSuccess(boolean success) {
        this.success = success;
    }
    
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
    
    public String getPaymentId() {
        return paymentId;
    }
    
    public void setPaymentId(String paymentId) {
        this.paymentId = paymentId;
    }
    
    public String getTransactionId() {
        return transactionId;
    }
    
    public void setTransactionId(String transactionId) {
        this.transactionId = transactionId;
    }
}


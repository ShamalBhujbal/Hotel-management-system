package com.hotelms.controller;

import com.hotelms.dto.PaymentRequest;
import com.hotelms.dto.PaymentResponse;
import com.hotelms.entity.Booking;
import com.hotelms.service.BookingService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = "http://localhost:3000")
public class PaymentController {
    
    @Autowired
    private BookingService bookingService;
    
    @PostMapping("/process")
    public ResponseEntity<?> processPayment(@Valid @RequestBody PaymentRequest paymentRequest) {
        try {
            // Validate booking exists
            if (paymentRequest.getBookingId() == null) {
                return ResponseEntity.badRequest()
                    .body(new PaymentResponse(false, "Booking ID is required", null, null));
            }
            
            // Simulate payment processing
            // In real application, integrate with payment gateway like Razorpay, Stripe, etc.
            
            // Validate card number (simple validation for demo)
            if (paymentRequest.getCardNumber() == null || paymentRequest.getCardNumber().trim().isEmpty()) {
                return ResponseEntity.badRequest()
                    .body(new PaymentResponse(false, "Card number is required", null, null));
            }
            
            String cardNumber = paymentRequest.getCardNumber().replaceAll("\\s", "");
            if (cardNumber.length() < 13 || cardNumber.length() > 19) {
                return ResponseEntity.badRequest()
                    .body(new PaymentResponse(false, "Invalid card number. Card number must be between 13 and 19 digits.", null, null));
            }
            
            // Simulate payment processing delay
            Thread.sleep(1000);
            
            // Generate payment ID and transaction ID
            String paymentId = "PAY_" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
            String transactionId = "TXN_" + UUID.randomUUID().toString().substring(0, 12).toUpperCase();
            
            // Update booking with payment information
            Booking booking = bookingService.updateBookingPayment(
                paymentRequest.getBookingId(),
                paymentId,
                "PAID"
            );
            
            PaymentResponse response = new PaymentResponse(
                true,
                "Payment successful! Your booking has been confirmed.",
                paymentId,
                transactionId
            );
            
            return ResponseEntity.ok(response);
            
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                .body(new PaymentResponse(false, e.getMessage(), null, null));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest()
                .body(new PaymentResponse(false, "Payment failed: " + e.getMessage(), null, null));
        }
    }
    
    @GetMapping("/verify/{bookingId}")
    public ResponseEntity<?> verifyPayment(@PathVariable Long bookingId) {
        try {
            Booking booking = bookingService.getBookingById(bookingId)
                    .orElseThrow(() -> new RuntimeException("Booking not found"));
            
            PaymentResponse response = new PaymentResponse(
                "PAID".equals(booking.getPaymentStatus()),
                booking.getPaymentStatus(),
                booking.getPaymentId(),
                null
            );
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new PaymentResponse(false, "Error: " + e.getMessage(), null, null));
        }
    }
}


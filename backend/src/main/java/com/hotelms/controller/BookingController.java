package com.hotelms.controller;

import com.hotelms.entity.Booking;
import com.hotelms.service.BookingService;
import com.hotelms.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:3000")
public class BookingController {
    
    @Autowired
    private BookingService bookingService;
    
    @Autowired
    private UserService userService;
    
    @GetMapping
    public ResponseEntity<List<Booking>> getAllBookings(Authentication authentication) {
        String email = authentication.getName();
        Long userId = userService.getUserByEmail(email).getId();
        return ResponseEntity.ok(bookingService.getBookingsByUserId(userId));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Booking> getBookingById(@PathVariable Long id) {
        return bookingService.getBookingById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<?> createBooking(@Valid @RequestBody Booking booking, Authentication authentication) {
        try {
            String email = authentication.getName();
            Long userId = userService.getUserByEmail(email).getId();
            booking.getUser().setId(userId);
            
            // Set guest details if provided
            if (booking.getGuestName() == null || booking.getGuestName().isEmpty()) {
                // Use logged-in user details as default
                com.hotelms.entity.User user = userService.getUserByEmail(email);
                booking.setGuestName(user.getName());
                booking.setGuestEmail(user.getEmail());
            }
            
            Booking createdBooking = bookingService.createBooking(booking);
            return ResponseEntity.ok(createdBooking);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> cancelBooking(@PathVariable Long id) {
        try {
            bookingService.deleteBooking(id);
            return ResponseEntity.ok("Booking cancelled successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
}


package com.hotelms.service;

import com.hotelms.entity.Booking;
import com.hotelms.entity.Room;
import com.hotelms.entity.User;
import com.hotelms.repository.BookingRepository;
import com.hotelms.repository.RoomRepository;
import com.hotelms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;

@Service
public class BookingService {
    
    @Autowired
    private BookingRepository bookingRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private RoomRepository roomRepository;
    
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }
    
    public List<Booking> getBookingsByUserId(Long userId) {
        return bookingRepository.findByUserId(userId);
    }
    
    public Optional<Booking> getBookingById(Long id) {
        return bookingRepository.findById(id);
    }
    
    public Booking createBooking(Booking booking) {
        // Verify user exists
        User user = userRepository.findById(booking.getUser().getId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Verify room exists and is available
        Room room = roomRepository.findById(booking.getRoom().getId())
                .orElseThrow(() -> new RuntimeException("Room not found"));
        
        if (!room.getIsAvailable()) {
            throw new RuntimeException("Room is not available");
        }
        
        // Calculate total price
        long days = ChronoUnit.DAYS.between(booking.getCheckInDate(), booking.getCheckOutDate());
        if (days <= 0) {
            throw new RuntimeException("Check-out date must be after check-in date");
        }
        
        double totalPrice = room.getPrice() * days;
        booking.setTotalPrice(totalPrice);
        booking.setUser(user);
        booking.setRoom(room);
        booking.setBookingStatus("PENDING");
        booking.setPaymentStatus("PENDING");
        
        return bookingRepository.save(booking);
    }
    
    public Booking updateBookingPayment(Long id, String paymentId, String paymentStatus) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        
        booking.setPaymentId(paymentId);
        booking.setPaymentStatus(paymentStatus);
        
        if ("PAID".equals(paymentStatus)) {
            booking.setBookingStatus("CONFIRMED");
            // Mark room as unavailable
            Room room = booking.getRoom();
            room.setIsAvailable(false);
            roomRepository.save(room);
        }
        
        return bookingRepository.save(booking);
    }
    
    public Booking updateBookingStatus(Long id, String status) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        
        booking.setBookingStatus(status);
        
        // If cancelled, make room available again
        if ("CANCELLED".equals(status)) {
            Room room = booking.getRoom();
            room.setIsAvailable(true);
            roomRepository.save(room);
        }
        
        return bookingRepository.save(booking);
    }
    
    public void deleteBooking(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        
        // Make room available again
        Room room = booking.getRoom();
        room.setIsAvailable(true);
        roomRepository.save(room);
        
        bookingRepository.delete(booking);
    }
}


package com.hotelms.entity;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "rooms")
@Getter
@Setter
@AllArgsConstructor
public class Room {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Room number is required")
    @Column(nullable = false)
    private String roomNumber;
    
    @NotBlank(message = "Room type is required")
    @Column(nullable = false)
    private String roomType; // Single, Double, Suite, Deluxe
    
    @NotBlank(message = "AC type is required")
    @Column(name = "ac_type", nullable = false)
    private String acType; // AC, Non-AC
    
    @NotNull(message = "Price is required")
    @Column(nullable = false)
    private Double price;
    
    @NotNull(message = "Capacity is required")
    @Column(nullable = false)
    private Integer capacity;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    @Column(name = "is_available")
    private Boolean isAvailable = true;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "hotel_id", nullable = false)
    @JsonIgnoreProperties({"rooms", "city"})
    private Hotel hotel;
    
    @OneToMany(mappedBy = "room", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonIgnoreProperties("room")
    private List<Booking> bookings;
    
    public Room() {
    }
    
    public Room(String roomNumber, String roomType, Double price, Integer capacity, String description, Hotel hotel) {
        this.roomNumber = roomNumber;
        this.roomType = roomType;
        this.price = price;
        this.capacity = capacity;
        this.description = description;
        this.hotel = hotel;
        this.isAvailable = true;
    }
    
}


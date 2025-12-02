package com.hotelms.controller;

import com.hotelms.entity.Hotel;
import com.hotelms.service.HotelService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hotels")
@CrossOrigin(origins = "http://localhost:3000")
public class HotelController {
    
    @Autowired
    private HotelService hotelService;
    
    @GetMapping
    public ResponseEntity<List<Hotel>> getAllHotels() {
        return ResponseEntity.ok(hotelService.getAllHotels());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Hotel> getHotelById(@PathVariable Long id) {
        return hotelService.getHotelById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<Hotel>> searchHotels(@RequestParam String location) {
        return ResponseEntity.ok(hotelService.searchHotelsByLocation(location));
    }
    
    @GetMapping("/city/{cityId}")
    public ResponseEntity<List<Hotel>> getHotelsByCity(@PathVariable Long cityId) {
        return ResponseEntity.ok(hotelService.getHotelsByCityId(cityId));
    }
}


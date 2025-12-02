package com.hotelms.controller;

import com.hotelms.config.DataInitializer;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/data")
@CrossOrigin(origins = "http://localhost:3000")
public class DataController {
    
    @Autowired
    private DataInitializer dataInitializer;
    
    @PostMapping("/initialize")
    public ResponseEntity<?> initializeData() {
        try {
            // This will re-run the data initialization
            dataInitializer.initializeAllData();
            return ResponseEntity.ok("Data initialized successfully! Cities, hotels, and rooms have been created.");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error initializing data: " + e.getMessage());
        }
    }
}


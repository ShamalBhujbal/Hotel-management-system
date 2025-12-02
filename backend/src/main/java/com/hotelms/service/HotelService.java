package com.hotelms.service;

import com.hotelms.entity.City;
import com.hotelms.entity.Hotel;
import com.hotelms.repository.CityRepository;
import com.hotelms.repository.HotelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class HotelService {
    
    @Autowired
    private HotelRepository hotelRepository;
    
    @Autowired
    private CityRepository cityRepository;
    
    public List<Hotel> getAllHotels() {
        return hotelRepository.findAll();
    }
    
    public Optional<Hotel> getHotelById(Long id) {
        return hotelRepository.findById(id);
    }
    
    public List<Hotel> getHotelsByCityId(Long cityId) {
        return hotelRepository.findByCity_Id(cityId);
    }
    
    public Hotel createHotel(Hotel hotel) {
        // Verify city exists
        if (hotel.getCity() != null && hotel.getCity().getId() != null) {
            City city = cityRepository.findById(hotel.getCity().getId())
                    .orElseThrow(() -> new RuntimeException("City not found"));
            hotel.setCity(city);
        }
        return hotelRepository.save(hotel);
    }
    
    public Hotel updateHotel(Long id, Hotel hotelDetails) {
        Hotel hotel = hotelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Hotel not found"));
        
        hotel.setName(hotelDetails.getName());
        hotel.setLocation(hotelDetails.getLocation());
        hotel.setDescription(hotelDetails.getDescription());
        hotel.setRating(hotelDetails.getRating());
        hotel.setImageUrl(hotelDetails.getImageUrl());
        
        if (hotelDetails.getCity() != null && hotelDetails.getCity().getId() != null) {
            City city = cityRepository.findById(hotelDetails.getCity().getId())
                    .orElseThrow(() -> new RuntimeException("City not found"));
            hotel.setCity(city);
        }
        
        return hotelRepository.save(hotel);
    }
    
    public void deleteHotel(Long id) {
        Hotel hotel = hotelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Hotel not found"));
        hotelRepository.delete(hotel);
    }
    
    public List<Hotel> searchHotelsByLocation(String location) {
        return hotelRepository.findByLocationContainingIgnoreCase(location);
    }
}


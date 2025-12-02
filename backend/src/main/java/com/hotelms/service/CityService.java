package com.hotelms.service;

import com.hotelms.entity.City;
import com.hotelms.repository.CityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class CityService {
    
    @Autowired
    private CityRepository cityRepository;
    
    public List<City> getAllCities() {
        return cityRepository.findAll();
    }
    
    public Optional<City> getCityById(Long id) {
        return cityRepository.findById(id);
    }
    
    public City createCity(City city) {
        if (cityRepository.existsByName(city.getName())) {
            throw new RuntimeException("City with this name already exists");
        }
        return cityRepository.save(city);
    }
    
    public City updateCity(Long id, City cityDetails) {
        City city = cityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("City not found"));
        
        // Check if name is being changed and if new name already exists
        if (!city.getName().equals(cityDetails.getName()) && 
            cityRepository.existsByName(cityDetails.getName())) {
            throw new RuntimeException("City with this name already exists");
        }
        
        city.setName(cityDetails.getName());
        city.setDescription(cityDetails.getDescription());
        
        return cityRepository.save(city);
    }
    
    public void deleteCity(Long id) {
        City city = cityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("City not found"));
        cityRepository.delete(city);
    }
}


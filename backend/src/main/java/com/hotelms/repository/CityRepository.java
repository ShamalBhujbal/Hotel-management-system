package com.hotelms.repository;

import com.hotelms.entity.City;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface CityRepository extends JpaRepository<City, Long> {
    Optional<City> findByName(String name); //pune //true if exists //  selct name from city wre?
    boolean existsByName(String name);
}


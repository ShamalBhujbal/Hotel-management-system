package com.hotelms.repository;

import com.hotelms.entity.Hotel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface HotelRepository extends JpaRepository<Hotel, Long> {
    List<Hotel> findByLocationContainingIgnoreCase(String location);
    List<Hotel> findByCityId(Long cityId);
    List<Hotel> findByCity_Id(Long cityId);
}


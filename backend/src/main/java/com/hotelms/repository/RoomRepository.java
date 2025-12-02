package com.hotelms.repository;

import com.hotelms.entity.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {
    List<Room> findByHotelId(Long hotelId);
    List<Room> findByHotelIdAndIsAvailable(Long hotelId, Boolean isAvailable);
    List<Room> findByHotelIdAndAcTypeAndIsAvailable(Long hotelId, String acType, Boolean isAvailable);
}


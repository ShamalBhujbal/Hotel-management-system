package com.hotelms.service;

import com.hotelms.entity.Hotel;
import com.hotelms.entity.Room;
import com.hotelms.repository.HotelRepository;
import com.hotelms.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class RoomService {
    
    @Autowired
    private RoomRepository roomRepository;
    
    @Autowired
    private HotelRepository hotelRepository;
    
    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }
    
    public List<Room> getRoomsByHotelId(Long hotelId) {
        return roomRepository.findByHotelId(hotelId);
    }
    
    public List<Room> getAvailableRoomsByHotelId(Long hotelId) {
        return roomRepository.findByHotelIdAndIsAvailable(hotelId, true);
    }
    
    public List<Room> getAvailableRoomsByHotelIdAndAcType(Long hotelId, String acType) {
        return roomRepository.findByHotelIdAndAcTypeAndIsAvailable(hotelId, acType, true);
    }
    
    public Optional<Room> getRoomById(Long id) {
        return roomRepository.findById(id);
    }
    
    public Room createRoom(Room room) {
        // Verify hotel exists
        Hotel hotel = hotelRepository.findById(room.getHotel().getId())
                .orElseThrow(() -> new RuntimeException("Hotel not found"));
        room.setHotel(hotel);
        return roomRepository.save(room);
    }
    
    public Room updateRoom(Long id, Room roomDetails) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Room not found"));
        
        room.setRoomNumber(roomDetails.getRoomNumber());
        room.setRoomType(roomDetails.getRoomType());
        room.setAcType(roomDetails.getAcType());
        room.setPrice(roomDetails.getPrice());
        room.setCapacity(roomDetails.getCapacity());
        room.setDescription(roomDetails.getDescription());
        room.setIsAvailable(roomDetails.getIsAvailable());
        
        if (roomDetails.getHotel() != null && roomDetails.getHotel().getId() != null) {
            Hotel hotel = hotelRepository.findById(roomDetails.getHotel().getId())
                    .orElseThrow(() -> new RuntimeException("Hotel not found"));
            room.setHotel(hotel);
        }
        
        return roomRepository.save(room);
    }
    
    public void deleteRoom(Long id) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Room not found"));
        roomRepository.delete(room);
    }
}


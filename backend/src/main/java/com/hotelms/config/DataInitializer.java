package com.hotelms.config;

import com.hotelms.entity.City;
import com.hotelms.entity.Hotel;
import com.hotelms.entity.Room;
import com.hotelms.entity.User;
import com.hotelms.repository.CityRepository;
import com.hotelms.repository.HotelRepository;
import com.hotelms.repository.RoomRepository;
import com.hotelms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private CityRepository cityRepository;
    
    @Autowired
    private HotelRepository hotelRepository;
    
    @Autowired
    private RoomRepository roomRepository;
    
    @Override
    public void run(String... args) throws Exception {
        initializeAllData();
    }
    
    public void initializeAllData() throws Exception {
        System.out.println("=== Starting Data Initialization ===");
        
        // Create default admin user if not exists
        if (!userRepository.existsByEmail("admin@hotel.com")) {
            User admin = new User();
            admin.setName("Admin");
            admin.setEmail("admin@hotel.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole("ADMIN");
            userRepository.save(admin);
            System.out.println("✓ Default admin created: admin@hotel.com / admin123");
        } else {
            System.out.println("✓ Admin user already exists");
        }
        
        // Create cities if not exists
        System.out.println("\n--- Creating Cities ---");
        createCities();
        
        // Create hotels and rooms if not exists
        System.out.println("\n--- Creating Hotels and Rooms ---");
        createHotelsAndRooms();
        
        System.out.println("\n=== Data Initialization Completed ===");
    }
    
    private void createCities() {
        List<String> cityNames = Arrays.asList("Mumbai", "Pune", "Jalgaon", "Nashik", "Delhi");
        
        for (String cityName : cityNames) {
            if (!cityRepository.existsByName(cityName)) {
                City city = new City();
                city.setName(cityName);
                city.setDescription("Beautiful city with great hotels and excellent tourist attractions");
                cityRepository.save(city);
                System.out.println("✓ City created: " + cityName);
            } else {
                System.out.println("✓ City already exists: " + cityName);
            }
        }
    }
    
    private void createHotelsAndRooms() {
        // Hotel names with descriptions for each city
        String[][][] hotelData = {
            // Mumbai - 6 hotels
            {
                {"Taj Mahal Palace", "Iconic luxury hotel overlooking the Gateway of India", "5000"},
                {"The Oberoi Mumbai", "5-star hotel with stunning city views", "5500"},
                {"ITC Maratha", "Luxury hotel with authentic Indian hospitality", "6000"},
                {"The Leela Mumbai", "Elegant hotel with world-class amenities", "6500"},
                {"JW Marriott Mumbai", "Modern luxury in the heart of the city", "7000"},
                {"Grand Hyatt Mumbai", "Contemporary hotel with exceptional service", "7500"}
            },
            // Pune - 6 hotels
            {
                {"Conrad Pune", "Luxury hotel in the IT hub of Pune", "4000"},
                {"Hyatt Regency Pune", "5-star hotel with excellent facilities", "4500"},
                {"The Westin Pune", "Modern hotel with wellness focus", "5000"},
                {"Novotel Pune", "Contemporary hotel for business and leisure", "3500"},
                {"Radisson Blu Pune", "Upscale hotel with great location", "4000"},
                {"Lemon Tree Hotel", "Vibrant hotel with excellent value", "3000"}
            },
            // Jalgaon - 6 hotels
            {
                {"Hotel Plaza Jalgaon", "Comfortable hotel in city center", "1500"},
                {"Grand Hotel Jalgaon", "Traditional hotel with modern amenities", "1800"},
                {"Hotel Paradise", "Budget-friendly hotel with good service", "1200"},
                {"City Inn Jalgaon", "Convenient location with clean rooms", "1600"},
                {"Royal Hotel Jalgaon", "Heritage hotel with classic charm", "2000"},
                {"Comfort Inn Jalgaon", "Affordable hotel with essential amenities", "1400"}
            },
            // Nashik - 6 hotels
            {
                {"The Gateway Hotel Nashik", "Luxury hotel near vineyards", "2500"},
                {"Hotel Express Nashik", "Modern hotel for business travelers", "2200"},
                {"Hotel Regent Nashik", "Comfortable stay in prime location", "2400"},
                {"Hotel Samrat Nashik", "Well-appointed hotel with good service", "2600"},
                {"Hotel Heritage Nashik", "Heritage property with modern facilities", "2800"},
                {"Hotel Surya Nashik", "Budget hotel with clean accommodations", "2000"}
            },
            // Delhi - 6 hotels
            {
                {"The Taj Palace Delhi", "Luxury hotel in diplomatic area", "8000"},
                {"The Leela Palace Delhi", "Opulent hotel with royal treatment", "9000"},
                {"ITC Maurya Delhi", "5-star hotel with award-winning restaurants", "8500"},
                {"The Oberoi Delhi", "Luxury hotel with impeccable service", "9500"},
                {"The Imperial Delhi", "Heritage hotel with colonial charm", "7000"},
                {"Hyatt Regency Delhi", "Modern luxury in the capital", "7500"}
            }
        };
        
        String[] cities = {"Mumbai", "Pune", "Jalgaon", "Nashik", "Delhi"};
        
        for (int cityIndex = 0; cityIndex < cities.length; cityIndex++) {
            City city = cityRepository.findByName(cities[cityIndex])
                    .orElse(null);
            
            if (city == null) {
                System.out.println("City not found: " + cities[cityIndex]);
                continue;
            }
            
            // Check if hotels already exist for this city
            List<Hotel> existingHotels = hotelRepository.findByCity_Id(city.getId());
            if (existingHotels.size() >= 6) {
                System.out.println("Hotels already exist for " + cities[cityIndex] + " (" + existingHotels.size() + " hotels)");
                continue; // Skip if 6 or more hotels already exist
            }
            
            System.out.println("Creating hotels for " + cities[cityIndex] + "...");
            
            for (int hotelIndex = 0; hotelIndex < hotelData[cityIndex].length; hotelIndex++) {
                String[] hotelInfo = hotelData[cityIndex][hotelIndex];
                String hotelName = hotelInfo[0];
                String hotelDesc = hotelInfo[1];
                double basePrice = Double.parseDouble(hotelInfo[2]);
                
                // Check if this specific hotel already exists
                boolean hotelExists = existingHotels.stream()
                    .anyMatch(h -> h.getName().equals(hotelName));
                
                if (hotelExists) {
                    System.out.println("Hotel already exists: " + hotelName);
                    continue;
                }
                
                Hotel hotel = new Hotel();
                hotel.setName(hotelName);
                hotel.setLocation(cities[cityIndex] + " City Center");
                hotel.setDescription(hotelDesc);
                hotel.setRating(4.0 + (hotelIndex * 0.08)); // Ratings from 4.0 to 4.48
                hotel.setImageUrl("https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800");
                hotel.setCity(city);
                
                hotel = hotelRepository.save(hotel);
                System.out.println("Created hotel: " + hotelName + " in " + cities[cityIndex]);
                
                // Create rooms for each hotel (AC and Non-AC)
                createRoomsForHotel(hotel, basePrice);
            }
        }
        
        System.out.println("Hotel and room creation completed!");
    }
    
    private void createRoomsForHotel(Hotel hotel, double basePrice) {
        String[] roomTypes = {"Single", "Double", "Suite", "Deluxe"};
        String[] acTypes = {"AC", "Non-AC"};
        
        int roomNumber = 101;
        for (String roomType : roomTypes) {
            for (String acType : acTypes) {
                Room room = new Room();
                room.setRoomNumber(String.valueOf(roomNumber++));
                room.setRoomType(roomType);
                room.setAcType(acType);
                
                // Price calculation: AC rooms cost more
                double price = basePrice;
                if ("AC".equals(acType)) {
                    price = basePrice * 1.3; // AC rooms 30% more expensive
                }
                if ("Suite".equals(roomType) || "Deluxe".equals(roomType)) {
                    price = price * 1.5; // Suite/Deluxe 50% more expensive
                }
                
                room.setPrice(price);
                room.setCapacity("Single".equals(roomType) ? 1 : 2);
                room.setDescription(roomType + " room with " + acType + " facility. " +
                    "Comfortable and well-furnished with modern amenities.");
                room.setIsAvailable(true);
                room.setHotel(hotel);
                
                roomRepository.save(room);
            }
        }
    }
}

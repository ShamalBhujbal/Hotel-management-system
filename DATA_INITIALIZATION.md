# Data Initialization Guide

## Automatic Initialization

When you start the Spring Boot application for the first time, the system automatically creates:

1. **Admin User**
   - Email: `admin@hotel.com`
   - Password: `admin123`

2. **5 Cities**
   - Mumbai
   - Pune
   - Jalgaon
   - Nashik
   - Delhi

3. **30 Hotels** (6 per city)
   - Each city has 6 hotels with unique names and descriptions
   - Hotels have different price ranges based on city

4. **Rooms for Each Hotel**
   - Each hotel has 8 rooms (4 room types × 2 AC types)
   - Room types: Single, Double, Suite, Deluxe
   - AC types: AC, Non-AC
   - Prices vary based on room type and AC type

## Manual Initialization

If hotels are not showing up, you can manually trigger data initialization:

### Option 1: Using API Endpoint

Make a POST request to:
```
POST http://localhost:8080/api/data/initialize
```

You can use:
- Postman
- curl: `curl -X POST http://localhost:8080/api/data/initialize`
- Browser (if you have a REST client extension)

### Option 2: Restart the Application

Simply restart your Spring Boot application. The DataInitializer will run automatically and create any missing data.

## Expected Data

After initialization, you should have:

- **5 Cities**
- **30 Hotels** (6 in each city)
- **240 Rooms** (8 rooms per hotel)

### Hotel Names by City

**Mumbai:**
1. Taj Mahal Palace
2. The Oberoi Mumbai
3. ITC Maratha
4. The Leela Mumbai
5. JW Marriott Mumbai
6. Grand Hyatt Mumbai

**Pune:**
1. Conrad Pune
2. Hyatt Regency Pune
3. The Westin Pune
4. Novotel Pune
5. Radisson Blu Pune
6. Lemon Tree Hotel

**Jalgaon:**
1. Hotel Plaza Jalgaon
2. Grand Hotel Jalgaon
3. Hotel Paradise
4. City Inn Jalgaon
5. Royal Hotel Jalgaon
6. Comfort Inn Jalgaon

**Nashik:**
1. The Gateway Hotel Nashik
2. Hotel Express Nashik
3. Hotel Regent Nashik
4. Hotel Samrat Nashik
5. Hotel Heritage Nashik
6. Hotel Surya Nashik

**Delhi:**
1. The Taj Palace Delhi
2. The Leela Palace Delhi
3. ITC Maurya Delhi
4. The Oberoi Delhi
5. The Imperial Delhi
6. Hyatt Regency Delhi

## Troubleshooting

### No Hotels Showing

1. **Check Console Logs**: Look for initialization messages when the app starts
2. **Check Database**: Verify that cities and hotels exist in the database
3. **Manual Initialization**: Use the API endpoint to re-initialize data
4. **Check City Relationship**: Ensure hotels are properly linked to cities

### Hotels Not Linked to Cities

If hotels exist but aren't showing:
- Verify the `city_id` foreign key in the hotels table
- Check that cities exist in the database
- Re-run initialization

### Database Issues

If you're getting database errors:
- Ensure MySQL is running
- Check database connection in `application.properties`
- Verify database exists: `hotelms`
- Check table creation (Hibernate should auto-create tables)

## Verification

To verify data was created:

1. **Check Cities**: `GET http://localhost:8080/api/cities`
2. **Check Hotels**: `GET http://localhost:8080/api/hotels`
3. **Check Hotels by City**: `GET http://localhost:8080/api/hotels/city/{cityId}`
4. **Check Rooms**: `GET http://localhost:8080/api/rooms`

## Notes

- Data initialization only creates data if it doesn't already exist
- If 6 hotels already exist for a city, no new hotels will be created for that city
- Individual hotels are checked by name to avoid duplicates
- Rooms are created for each hotel automatically


# Connection Troubleshooting Guide

## Quick Fixes

### 1. Check Backend is Running
```bash
# Check if backend is running on port 8080
curl http://localhost:8080/api/health
```

Expected response:
```json
{
  "status": "UP",
  "message": "Backend is running successfully"
}
```

### 2. Check Frontend is Running
```bash
# Frontend should be on http://localhost:3000
# Open browser console (F12) and check for errors
```

### 3. Initialize Data
If hotels and cities are not showing:

**Option A: Automatic (on startup)**
- Restart the Spring Boot application
- Check console logs for initialization messages

**Option B: Manual API Call**
```bash
curl -X POST http://localhost:8080/api/data/initialize
```

Or use Postman/Thunder Client:
- Method: POST
- URL: http://localhost:8080/api/data/initialize

### 4. Check Database Connection

Verify in `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hotel_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=cdac
```

Test database connection:
```sql
-- Connect to MySQL
mysql -u root -p

-- Check database exists
SHOW DATABASES;

-- Check tables
USE hotel_db;
SHOW TABLES;

-- Check cities
SELECT * FROM cities;

-- Check hotels
SELECT * FROM hotels;

-- Check hotel-city relationship
SELECT h.id, h.name, c.name as city_name 
FROM hotels h 
JOIN cities c ON h.city_id = c.id;
```

### 5. Fix Database Schema Issues

If you get "Field 'deleted' doesn't have a default value" error:

```sql
ALTER TABLE users MODIFY COLUMN deleted BOOLEAN DEFAULT FALSE;
UPDATE users SET deleted = FALSE WHERE deleted IS NULL;
```

### 6. Check CORS Issues

If you see CORS errors in browser console:
- Verify backend `SecurityConfig.java` allows `http://localhost:3000`
- Check `application.properties` has CORS configuration
- Restart backend after CORS changes

### 7. Clear Browser Cache
- Press `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac) to hard refresh
- Or clear browser cache completely

## Common Issues

### Issue: "No hotels found"
**Solution:**
1. Check if data was initialized: `GET http://localhost:8080/api/hotels`
2. If empty, call: `POST http://localhost:8080/api/data/initialize`
3. Check database has hotels: `SELECT COUNT(*) FROM hotels;`

### Issue: "Cities not showing"
**Solution:**
1. Check API: `GET http://localhost:8080/api/cities`
2. If empty, initialize data
3. Check browser console for errors

### Issue: "Network Error" or "Connection Refused"
**Solution:**
1. Verify backend is running: Check console for "Started HotelManagementSystemApplication"
2. Check port 8080 is not in use
3. Verify firewall is not blocking port 8080
4. Check `application.properties` has correct port

### Issue: "401 Unauthorized" or "403 Forbidden"
**Solution:**
1. Check if endpoint requires authentication
2. Verify JWT token is being sent in headers
3. Check SecurityConfig allows the endpoint

### Issue: "500 Internal Server Error"
**Solution:**
1. Check backend console logs for detailed error
2. Verify database connection
3. Check entity relationships are correct
4. Verify all required fields are present

## Testing Endpoints

### Test Backend Health
```bash
curl http://localhost:8080/api/health
```

### Test Cities Endpoint
```bash
curl http://localhost:8080/api/cities
```

### Test Hotels Endpoint
```bash
curl http://localhost:8080/api/hotels
```

### Test Hotels by City
```bash
curl http://localhost:8080/api/hotels/city/1
```

### Initialize Data
```bash
curl -X POST http://localhost:8080/api/data/initialize
```

## Step-by-Step Setup Verification

1. **Start MySQL**
   ```bash
   # Windows: Start MySQL service
   # Linux/Mac: sudo systemctl start mysql
   ```

2. **Start Backend**
   ```bash
   cd backend
   mvn spring-boot:run
   ```
   Look for: "Started HotelManagementSystemApplication"

3. **Verify Data Initialization**
   Check console for:
   - "=== Starting Data Initialization ==="
   - "✓ City created: Mumbai"
   - "✓ Created hotel: ..."
   - "=== Data Initialization Completed ==="

4. **Start Frontend**
   ```bash
   cd frontend
   npm start
   ```
   Should open http://localhost:3000

5. **Check Browser Console**
   - Open Developer Tools (F12)
   - Go to Console tab
   - Look for any red errors
   - Check Network tab for API calls

6. **Verify API Calls**
   - Open Network tab in browser
   - Refresh page
   - Look for calls to `/api/cities` and `/api/hotels`
   - Check response status (should be 200)
   - Check response data

## Database Reset (If Needed)

If you need to start fresh:

```sql
-- Drop and recreate database
DROP DATABASE IF EXISTS hotel_db;
CREATE DATABASE hotel_db;

-- Restart Spring Boot application
-- It will recreate all tables and initialize data
```

## Still Having Issues?

1. Check all console logs (backend and browser)
2. Verify database credentials in `application.properties`
3. Ensure MySQL is running and accessible
4. Check that ports 8080 (backend) and 3000 (frontend) are available
5. Verify all dependencies are installed:
   - Backend: `mvn clean install`
   - Frontend: `npm install`


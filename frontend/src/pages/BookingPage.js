import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Spinner, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './BookingPage.css';

const API_URL = 'http://localhost:8080/api';

const BookingPage = () => {
  const navigate = useNavigate();
  const [cities, setCities] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCities();
    fetchHotels();
  }, []);

  useEffect(() => {
    if (selectedCity) {
      fetchHotelsByCity(selectedCity);
    } else {
      fetchHotels();
    }
  }, [selectedCity]);

  const fetchCities = async () => {
    try {
      const response = await axios.get(`${API_URL}/cities`);
      setCities(response.data);
    } catch (error) {
      console.error('Error fetching cities:', error);
    }
  };

  const fetchHotels = async () => {
    try {
      const response = await axios.get(`${API_URL}/hotels`);
      setHotels(response.data);
    } catch (error) {
      console.error('Error fetching hotels:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchHotelsByCity = async (cityId) => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/hotels/city/${cityId}`);
      setHotels(response.data);
    } catch (error) {
      console.error('Error fetching hotels by city:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRooms = async (hotelId) => {
    try {
      const response = await axios.get(`${API_URL}/rooms/hotel/${hotelId}/available`);
      setRooms(response.data);
      setSelectedHotel(hotelId);
    } catch (error) {
      console.error('Error fetching rooms:', error);
      setError('Failed to load rooms');
    }
  };

  const handleHotelSelect = (hotelId) => {
    fetchRooms(hotelId);
  };

  const handleRoomSelect = (roomId) => {
    navigate(`/booking/${roomId}`);
  };

  if (loading && hotels.length === 0) {
    return (
      <div className="spinner-container">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  return (
    <Container className="my-5">
      <h2 className="mb-4">Book a Hotel Room</h2>

      {error && (
        <Alert variant="danger" dismissible onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {/* City Filter */}
      <Card className="mb-4">
        <Card.Body>
          <Form.Group>
            <Form.Label><strong>Select City</strong></Form.Label>
            <Form.Select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              size="lg"
            >
              <option value="">All Cities</option>
              {cities.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Card.Body>
      </Card>

      {/* Hotels List */}
      {hotels.length === 0 ? (
        <Alert variant="info">No hotels found. Please select a different city.</Alert>
      ) : (
        <Row>
          {hotels.map((hotel) => (
            <Col key={hotel.id} md={6} lg={4} className="mb-4">
              <Card className="card-hover h-100">
                {hotel.imageUrl && (
                  <Card.Img 
                    variant="top" 
                    src={hotel.imageUrl} 
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                )}
                <Card.Body>
                  <Card.Title>{hotel.name}</Card.Title>
                  <Card.Text>
                    <strong>Location:</strong> {hotel.location}<br />
                    {hotel.city && <><strong>City:</strong> {hotel.city.name}<br /></>}
                    <strong>Rating:</strong> {hotel.rating} ⭐
                  </Card.Text>
                  <Card.Text className="text-muted small">
                    {hotel.description}
                  </Card.Text>
                  <Button 
                    variant="primary" 
                    onClick={() => handleHotelSelect(hotel.id)}
                    className="w-100"
                  >
                    {selectedHotel === hotel.id ? 'Viewing Rooms' : 'View Rooms'}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {/* Rooms for Selected Hotel */}
      {selectedHotel && rooms.length > 0 && (
        <div className="mt-5">
          <h4 className="mb-3">Available Rooms</h4>
          <Row>
            {rooms.map((room) => (
              <Col key={room.id} md={6} lg={4} className="mb-3">
                <Card className="card-hover h-100">
                  <Card.Body>
                    <Card.Title>Room {room.roomNumber}</Card.Title>
                    <Card.Text>
                      <strong>Type:</strong> {room.roomType}<br />
                      <strong>AC Type:</strong> {room.acType}<br />
                      <strong>Capacity:</strong> {room.capacity} guests<br />
                      <strong>Price:</strong> ₹{room.price}/night
                    </Card.Text>
                    {room.description && (
                      <Card.Text className="text-muted small">
                        {room.description}
                      </Card.Text>
                    )}
                    <Button
                      variant="success"
                      onClick={() => handleRoomSelect(room.id)}
                      className="w-100"
                    >
                      Book This Room
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      )}

      {selectedHotel && rooms.length === 0 && (
        <Alert variant="warning" className="mt-4">
          No available rooms in this hotel. Please select another hotel.
        </Alert>
      )}
    </Container>
  );
};

export default BookingPage;


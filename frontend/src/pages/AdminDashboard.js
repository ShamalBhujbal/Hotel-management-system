import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Modal, Form, Alert, Table, Badge, Tabs, Tab } from 'react-bootstrap';
import axios from 'axios';
import './AdminDashboard.css';

const API_URL = 'http://localhost:8080/api';

const AdminDashboard = () => {
  const [cities, setCities] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [showCityModal, setShowCityModal] = useState(false);
  const [showHotelModal, setShowHotelModal] = useState(false);
  const [showRoomModal, setShowRoomModal] = useState(false);
  const [editingCity, setEditingCity] = useState(null);
  const [editingHotel, setEditingHotel] = useState(null);
  const [editingRoom, setEditingRoom] = useState(null);
  const [cityForm, setCityForm] = useState({
    name: '',
    description: ''
  });
  
  const [hotelForm, setHotelForm] = useState({
    name: '',
    location: '',
    description: '',
    rating: '',
    imageUrl: '',
    cityId: ''
  });
  const [roomForm, setRoomForm] = useState({
    roomNumber: '',
    roomType: '',
    acType: '',
    price: '',
    capacity: '',
    description: '',
    hotelId: '',
    isAvailable: true
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [citiesRes, hotelsRes, roomsRes, bookingsRes] = await Promise.all([
        axios.get(`${API_URL}/cities`),
        axios.get(`${API_URL}/hotels`),
        axios.get(`${API_URL}/rooms`),
        axios.get(`${API_URL}/admin/bookings`)
      ]);
      setCities(citiesRes.data);
      setHotels(hotelsRes.data);
      setRooms(roomsRes.data);
      setBookings(bookingsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCitySubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (editingCity) {
        await axios.put(`${API_URL}/admin/cities/${editingCity.id}`, cityForm);
        setSuccess('City updated successfully!');
      } else {
        await axios.post(`${API_URL}/admin/cities`, cityForm);
        setSuccess('City created successfully!');
      }

      setShowCityModal(false);
      resetCityForm();
      fetchData();
    } catch (error) {
      setError(error.response?.data || 'Failed to save city. Please try again.');
    }
  };

  const handleHotelSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const hotelData = {
        ...hotelForm,
        rating: parseFloat(hotelForm.rating),
        city: { id: parseInt(hotelForm.cityId) }
      };

      if (editingHotel) {
        await axios.put(`${API_URL}/admin/hotels/${editingHotel.id}`, hotelData);
        setSuccess('Hotel updated successfully!');
      } else {
        await axios.post(`${API_URL}/admin/hotels`, hotelData);
        setSuccess('Hotel created successfully!');
      }

      setShowHotelModal(false);
      resetHotelForm();
      fetchData();
    } catch (error) {
      setError(error.response?.data || 'Failed to save hotel. Please try again.');
    }
  };

  const handleRoomSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const roomData = {
        ...roomForm,
        price: parseFloat(roomForm.price),
        capacity: parseInt(roomForm.capacity),
        hotel: { id: parseInt(roomForm.hotelId) }
      };

      if (editingRoom) {
        await axios.put(`${API_URL}/admin/rooms/${editingRoom.id}`, roomData);
        setSuccess('Room updated successfully!');
      } else {
        await axios.post(`${API_URL}/admin/rooms`, roomData);
        setSuccess('Room created successfully!');
      }

      setShowRoomModal(false);
      resetRoomForm();
      fetchData();
    } catch (error) {
      setError(error.response?.data || 'Failed to save room. Please try again.');
    }
  };

  const handleEditCity = (city) => {
    setEditingCity(city);
    setCityForm({
      name: city.name,
      description: city.description || ''
    });
    setShowCityModal(true);
  };

  const handleDeleteCity = async (id) => {
    if (window.confirm('Are you sure you want to delete this city?')) {
      try {
        await axios.delete(`${API_URL}/admin/cities/${id}`);
        setSuccess('City deleted successfully!');
        fetchData();
      } catch (error) {
        setError('Failed to delete city. Please try again.');
      }
    }
  };

  const handleEditHotel = (hotel) => {
    setEditingHotel(hotel);
    setHotelForm({
      name: hotel.name,
      location: hotel.location,
      description: hotel.description,
      rating: hotel.rating.toString(),
      imageUrl: hotel.imageUrl || '',
      cityId: hotel.city?.id?.toString() || ''
    });
    setShowHotelModal(true);
  };

  const handleEditRoom = (room) => {
    setEditingRoom(room);
    setRoomForm({
      roomNumber: room.roomNumber,
      roomType: room.roomType,
      acType: room.acType,
      price: room.price.toString(),
      capacity: room.capacity.toString(),
      description: room.description || '',
      hotelId: room.hotel.id.toString(),
      isAvailable: room.isAvailable
    });
    setShowRoomModal(true);
  };

  const handleDeleteHotel = async (id) => {
    if (window.confirm('Are you sure you want to delete this hotel?')) {
      try {
        await axios.delete(`${API_URL}/admin/hotels/${id}`);
        setSuccess('Hotel deleted successfully!');
        fetchData();
      } catch (error) {
        setError('Failed to delete hotel. Please try again.');
      }
    }
  };

  const handleDeleteRoom = async (id) => {
    if (window.confirm('Are you sure you want to delete this room?')) {
      try {
        await axios.delete(`${API_URL}/admin/rooms/${id}`);
        setSuccess('Room deleted successfully!');
        fetchData();
      } catch (error) {
        setError('Failed to delete room. Please try again.');
      }
    }
  };

  const resetCityForm = () => {
    setCityForm({
      name: '',
      description: ''
    });
    setEditingCity(null);
  };

  const resetHotelForm = () => {
    setHotelForm({
      name: '',
      location: '',
      description: '',
      rating: '',
      imageUrl: '',
      cityId: ''
    });
    setEditingHotel(null);
  };

  const resetRoomForm = () => {
    setRoomForm({
      roomNumber: '',
      roomType: '',
      acType: '',
      price: '',
      capacity: '',
      description: '',
      hotelId: '',
      isAvailable: true
    });
    setEditingRoom(null);
  };

  const getStatusBadge = (status) => {
    const variants = {
      PENDING: 'warning',
      CONFIRMED: 'success',
      CANCELLED: 'danger'
    };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  return (
    <Container className="my-5">
      <h2 className="mb-4">Admin Dashboard</h2>

      {error && (
        <Alert variant="danger" dismissible onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert variant="success" dismissible onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      <Tabs defaultActiveKey="cities" className="mb-4">
        <Tab eventKey="cities" title="Cities">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5>Manage Cities</h5>
              <Button variant="primary" onClick={() => { resetCityForm(); setShowCityModal(true); }}>
                Add New City
              </Button>
            </Card.Header>
            <Card.Body>
              <div className="table-responsive">
                <Table striped bordered hover>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Description</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cities.map((city) => (
                      <tr key={city.id}>
                        <td>{city.id}</td>
                        <td>{city.name}</td>
                        <td>{city.description}</td>
                        <td>
                          <Button
                            variant="warning"
                            size="sm"
                            className="me-2"
                            onClick={() => handleEditCity(city)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleDeleteCity(city.id)}
                          >
                            Delete
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        </Tab>
        
        <Tab eventKey="hotels" title="Hotels">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5>Manage Hotels</h5>
              <Button variant="primary" onClick={() => { resetHotelForm(); setShowHotelModal(true); }}>
                Add New Hotel
              </Button>
            </Card.Header>
            <Card.Body>
              <div className="table-responsive">
                <Table striped bordered hover>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Location</th>
                      <th>Rating</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hotels.map((hotel) => (
                      <tr key={hotel.id}>
                        <td>{hotel.id}</td>
                        <td>{hotel.name}</td>
                        <td>{hotel.location}</td>
                        <td>{hotel.rating} ⭐</td>
                        <td>
                          <Button
                            variant="warning"
                            size="sm"
                            className="me-2"
                            onClick={() => handleEditHotel(hotel)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleDeleteHotel(hotel.id)}
                          >
                            Delete
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="rooms" title="Rooms">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5>Manage Rooms</h5>
              <Button variant="primary" onClick={() => { resetRoomForm(); setShowRoomModal(true); }}>
                Add New Room
              </Button>
            </Card.Header>
            <Card.Body>
              <div className="table-responsive">
                <Table striped bordered hover>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Room Number</th>
                      <th>Type</th>
                      <th>AC Type</th>
                      <th>Hotel</th>
                      <th>Price</th>
                      <th>Capacity</th>
                      <th>Available</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rooms.map((room) => (
                      <tr key={room.id}>
                        <td>{room.id}</td>
                        <td>{room.roomNumber}</td>
                        <td>{room.roomType}</td>
                        <td>{room.acType}</td>
                        <td>{room.hotel?.name}</td>
                        <td>₹{room.price}</td>
                        <td>{room.capacity}</td>
                        <td>{room.isAvailable ? 'Yes' : 'No'}</td>
                        <td>
                          <Button
                            variant="warning"
                            size="sm"
                            className="me-2"
                            onClick={() => handleEditRoom(room)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleDeleteRoom(room.id)}
                          >
                            Delete
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="bookings" title="Bookings">
          <Card>
            <Card.Header>
              <h5>All Bookings</h5>
            </Card.Header>
            <Card.Body>
              <div className="table-responsive">
                <Table striped bordered hover>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>User</th>
                      <th>Hotel</th>
                      <th>Room</th>
                      <th>Check-in</th>
                      <th>Check-out</th>
                      <th>Guests</th>
                      <th>Total Price</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking.id}>
                        <td>{booking.id}</td>
                        <td>{booking.user?.name}</td>
                        <td>{booking.room?.hotel?.name}</td>
                        <td>{booking.room?.roomNumber}</td>
                        <td>{booking.checkInDate}</td>
                        <td>{booking.checkOutDate}</td>
                        <td>{booking.numberOfGuests}</td>
                        <td>₹{booking.totalPrice?.toFixed(2)}</td>
                        <td>{getStatusBadge(booking.bookingStatus)}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        </Tab>
      </Tabs>

      {/* City Modal */}
      <Modal show={showCityModal} onHide={() => { setShowCityModal(false); resetCityForm(); }}>
        <Modal.Header closeButton>
          <Modal.Title>{editingCity ? 'Edit City' : 'Add New City'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleCitySubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>City Name</Form.Label>
              <Form.Control
                type="text"
                value={cityForm.name}
                onChange={(e) => setCityForm({ ...cityForm, name: e.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={cityForm.description}
                onChange={(e) => setCityForm({ ...cityForm, description: e.target.value })}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => { setShowCityModal(false); resetCityForm(); }}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {editingCity ? 'Update' : 'Create'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Hotel Modal */}
      <Modal show={showHotelModal} onHide={() => { setShowHotelModal(false); resetHotelForm(); }}>
        <Modal.Header closeButton>
          <Modal.Title>{editingHotel ? 'Edit Hotel' : 'Add New Hotel'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleHotelSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Hotel Name</Form.Label>
              <Form.Control
                type="text"
                value={hotelForm.name}
                onChange={(e) => setHotelForm({ ...hotelForm, name: e.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Location</Form.Label>
              <Form.Control
                type="text"
                value={hotelForm.location}
                onChange={(e) => setHotelForm({ ...hotelForm, location: e.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={hotelForm.description}
                onChange={(e) => setHotelForm({ ...hotelForm, description: e.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Rating</Form.Label>
              <Form.Control
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={hotelForm.rating}
                onChange={(e) => setHotelForm({ ...hotelForm, rating: e.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>City</Form.Label>
              <Form.Select
                value={hotelForm.cityId}
                onChange={(e) => setHotelForm({ ...hotelForm, cityId: e.target.value })}
                required
              >
                <option value="">Select city</option>
                {cities.map((city) => (
                  <option key={city.id} value={city.id}>
                    {city.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Image URL (Optional)</Form.Label>
              <Form.Control
                type="url"
                value={hotelForm.imageUrl}
                onChange={(e) => setHotelForm({ ...hotelForm, imageUrl: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => { setShowHotelModal(false); resetHotelForm(); }}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {editingHotel ? 'Update' : 'Create'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Room Modal */}
      <Modal show={showRoomModal} onHide={() => { setShowRoomModal(false); resetRoomForm(); }}>
        <Modal.Header closeButton>
          <Modal.Title>{editingRoom ? 'Edit Room' : 'Add New Room'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleRoomSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Room Number</Form.Label>
              <Form.Control
                type="text"
                value={roomForm.roomNumber}
                onChange={(e) => setRoomForm({ ...roomForm, roomNumber: e.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Room Type</Form.Label>
              <Form.Select
                value={roomForm.roomType}
                onChange={(e) => setRoomForm({ ...roomForm, roomType: e.target.value })}
                required
              >
                <option value="">Select room type</option>
                <option value="Single">Single</option>
                <option value="Double">Double</option>
                <option value="Suite">Suite</option>
                <option value="Deluxe">Deluxe</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>AC Type</Form.Label>
              <Form.Select
                value={roomForm.acType}
                onChange={(e) => setRoomForm({ ...roomForm, acType: e.target.value })}
                required
              >
                <option value="">Select AC type</option>
                <option value="AC">AC</option>
                <option value="Non-AC">Non-AC</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Price per Night ($)</Form.Label>
              <Form.Control
                type="number"
                step="0.01"
                min="0"
                value={roomForm.price}
                onChange={(e) => setRoomForm({ ...roomForm, price: e.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Capacity (Guests)</Form.Label>
              <Form.Control
                type="number"
                min="1"
                value={roomForm.capacity}
                onChange={(e) => setRoomForm({ ...roomForm, capacity: e.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={roomForm.description}
                onChange={(e) => setRoomForm({ ...roomForm, description: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Hotel</Form.Label>
              <Form.Select
                value={roomForm.hotelId}
                onChange={(e) => setRoomForm({ ...roomForm, hotelId: e.target.value })}
                required
                disabled={!!editingRoom}
              >
                <option value="">Select hotel</option>
                {hotels.map((hotel) => (
                  <option key={hotel.id} value={hotel.id}>
                    {hotel.name} - {hotel.location}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                label="Available"
                checked={roomForm.isAvailable}
                onChange={(e) => setRoomForm({ ...roomForm, isAvailable: e.target.checked })}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => { setShowRoomModal(false); resetRoomForm(); }}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {editingRoom ? 'Update' : 'Create'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default AdminDashboard;


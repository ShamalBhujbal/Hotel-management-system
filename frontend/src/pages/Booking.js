import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Booking.css';

const API_URL = 'http://localhost:8080/api';

const Booking = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [step, setStep] = useState(1); // 1: Booking details, 2: Guest details, 3: Payment
  
  const [bookingForm, setBookingForm] = useState({
    checkInDate: '',
    checkOutDate: '',
    numberOfGuests: 1
  });
  
  const [guestForm, setGuestForm] = useState({
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    guestAddress: ''
  });
  
  const [paymentForm, setPaymentForm] = useState({
    paymentMethod: 'CARD',
    cardNumber: '',
    cardHolderName: '',
    expiryDate: '',
    cvv: ''
  });
  
  const [booking, setBooking] = useState(null);
  const [totalPrice, setTotalPrice] = useState(0);
  const [days, setDays] = useState(0);

  useEffect(() => {
    fetchRoom();
  }, [roomId]);

  useEffect(() => {
    // Recalculate price when dates or room changes
    if (bookingForm.checkInDate && bookingForm.checkOutDate && room) {
      const checkIn = new Date(bookingForm.checkInDate);
      const checkOut = new Date(bookingForm.checkOutDate);
      const diffTime = Math.abs(checkOut - checkIn);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDays(diffDays);
      if (diffDays > 0) {
        setTotalPrice(room.price * diffDays);
      }
    }
  }, [bookingForm.checkInDate, bookingForm.checkOutDate, room]);

  const fetchRoom = async () => {
    try {
      const response = await axios.get(`${API_URL}/rooms/${roomId}`);
      setRoom(response.data);
    } catch (error) {
      setError('Failed to load room details');
    } finally {
      setLoading(false);
    }
  };

  const handleBookingChange = (e) => {
    setBookingForm({
      ...bookingForm,
      [e.target.name]: e.target.value
    });
  };

  const handleGuestChange = (e) => {
    setGuestForm({
      ...guestForm,
      [e.target.name]: e.target.value
    });
  };

  const handlePaymentChange = (e) => {
    setPaymentForm({
      ...paymentForm,
      [e.target.name]: e.target.value
    });
  };

  const handleStep1Submit = (e) => {
    e.preventDefault();
    if (!bookingForm.checkInDate || !bookingForm.checkOutDate) {
      setError('Please select check-in and check-out dates');
      return;
    }
    
    const checkIn = new Date(bookingForm.checkInDate);
    const checkOut = new Date(bookingForm.checkOutDate);
    
    if (checkOut <= checkIn) {
      setError('Check-out date must be after check-in date');
      return;
    }
    
    if (checkIn < new Date().setHours(0, 0, 0, 0)) {
      setError('Check-in date cannot be in the past');
      return;
    }
    
    setError('');
    setStep(2);
  };

  const handleStep2Submit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setProcessing(true);

    // Validate guest form
    if (!guestForm.guestName || !guestForm.guestEmail || !guestForm.guestPhone || !guestForm.guestAddress) {
      setError('Please fill in all guest information');
      setProcessing(false);
      return;
    }

    try {
      // Create booking
      const bookingData = {
        checkInDate: bookingForm.checkInDate,
        checkOutDate: bookingForm.checkOutDate,
        numberOfGuests: parseInt(bookingForm.numberOfGuests),
        guestName: guestForm.guestName,
        guestEmail: guestForm.guestEmail,
        guestPhone: guestForm.guestPhone,
        guestAddress: guestForm.guestAddress,
        room: { id: parseInt(roomId) },
        user: { id: null } // Will be set by backend
      };

      console.log('Creating booking:', bookingData);

      const response = await axios.post(`${API_URL}/bookings`, bookingData, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      });
      
      console.log('Booking created:', response.data);
      
      if (response.data && response.data.id) {
        setBooking(response.data);
        setStep(3);
      } else {
        setError('Failed to create booking. Please try again.');
      }
    } catch (error) {
      console.error('Booking error:', error);
      console.error('Error response:', error.response);
      
      let errorMessage = 'Failed to create booking. Please try again.';
      
      if (error.response) {
        const errorData = error.response.data;
        if (typeof errorData === 'string') {
          errorMessage = errorData;
        } else if (errorData && errorData.message) {
          errorMessage = errorData.message;
        } else if (errorData) {
          errorMessage = String(errorData);
        }
      } else if (error.request) {
        errorMessage = 'No response from server. Please check your connection.';
      } else {
        errorMessage = error.message || errorMessage;
      }
      
      setError(errorMessage);
    } finally {
      setProcessing(false);
    }
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setProcessing(true);

    // Validate payment form based on method
    if (paymentForm.paymentMethod === 'CARD') {
      if (!paymentForm.cardNumber || !paymentForm.cardHolderName || !paymentForm.expiryDate || !paymentForm.cvv) {
        setError('Please fill in all card details');
        setProcessing(false);
        return;
      }
    } else {
      if (!paymentForm.cardNumber) {
        setError('Please fill in the required payment details');
        setProcessing(false);
        return;
      }
    }

    if (!booking || !booking.id) {
      setError('Booking not found. Please complete guest information first.');
      setProcessing(false);
      return;
    }

    try {
      let paymentData = {
        bookingId: booking.id,
        paymentMethod: paymentForm.paymentMethod
      };
      
      if (paymentForm.paymentMethod === 'CARD') {
        paymentData = {
          ...paymentData,
          cardNumber: paymentForm.cardNumber,
          cardHolderName: paymentForm.cardHolderName,
          expiryDate: paymentForm.expiryDate,
          cvv: paymentForm.cvv
        };
      } else if (paymentForm.paymentMethod === 'UPI') {
        paymentData = {
          ...paymentData,
          upiId: paymentForm.cardNumber,
          amount: totalPrice
        };
      } else {
        paymentData = {
          ...paymentData,
          accountNumber: paymentForm.cardNumber
        };
      }

      console.log('Sending payment request:', paymentData);

      const response = await axios.post(`${API_URL}/payments/process`, paymentData, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      });
      
      console.log('Payment response:', response.data);

      // Handle both object and string responses
      let responseData = response.data;
      if (typeof responseData === 'string') {
        try {
          responseData = JSON.parse(responseData);
        } catch (e) {
          // If it's already an object, use it as is
        }
      }

      if (responseData && responseData.success === true) {
        setSuccess('Payment successful! Booking confirmed. Redirecting to dashboard...');
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      } else {
        setError(responseData?.message || 'Payment failed. Please try again.');
      }
    } catch (error) {
      console.error('Payment error:', error);
      console.error('Error response:', error.response);
      
      let errorMessage = 'Payment processing failed. Please check your details and try again.';
      
      if (error.response) {
        // Server responded with error
        const errorData = error.response.data;
        if (typeof errorData === 'string') {
          try {
            const parsed = JSON.parse(errorData);
            errorMessage = parsed.message || parsed || errorMessage;
          } catch (e) {
            errorMessage = errorData || errorMessage;
          }
        } else if (errorData && errorData.message) {
          errorMessage = errorData.message;
        } else if (errorData) {
          errorMessage = String(errorData);
        }
      } else if (error.request) {
        // Request made but no response
        errorMessage = 'No response from server. Please check your connection.';
      } else {
        // Error in request setup
        errorMessage = error.message || errorMessage;
      }
      
      setError(errorMessage);
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  if (!room) {
    return (
      <Container className="my-5">
        <Alert variant="danger">Room not found</Alert>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <h2 className="mb-4">Complete Your Booking</h2>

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

      <Row>
        <Col md={8}>
          <Card className="mb-4">
            <Card.Header>
              <h5>
                {step === 1 && 'Step 1: Select Dates'}
                {step === 2 && 'Step 2: Guest Information'}
                {step === 3 && 'Step 3: Payment'}
              </h5>
            </Card.Header>
            <Card.Body>
              {step === 1 && (
                <Form onSubmit={handleStep1Submit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Check-in Date</Form.Label>
                    <Form.Control
                      type="date"
                      name="checkInDate"
                      value={bookingForm.checkInDate}
                      onChange={handleBookingChange}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Check-out Date</Form.Label>
                    <Form.Control
                      type="date"
                      name="checkOutDate"
                      value={bookingForm.checkOutDate}
                      onChange={handleBookingChange}
                      min={bookingForm.checkInDate || new Date().toISOString().split('T')[0]}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Number of Guests</Form.Label>
                    <Form.Control
                      type="number"
                      name="numberOfGuests"
                      min="1"
                      max={room.capacity}
                      value={bookingForm.numberOfGuests}
                      onChange={handleBookingChange}
                      required
                    />
                  </Form.Group>

                  <Button type="submit" variant="primary">
                    Continue to Guest Details
                  </Button>
                </Form>
              )}

              {step === 2 && (
                <Form onSubmit={handleStep2Submit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="guestName"
                      value={guestForm.guestName}
                      onChange={handleGuestChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="guestEmail"
                      value={guestForm.guestEmail}
                      onChange={handleGuestChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control
                      type="tel"
                      name="guestPhone"
                      value={guestForm.guestPhone}
                      onChange={handleGuestChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Address</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="guestAddress"
                      value={guestForm.guestAddress}
                      onChange={handleGuestChange}
                      required
                    />
                  </Form.Group>

                  <div className="d-flex justify-content-between">
                    <Button variant="secondary" onClick={() => setStep(1)}>
                      Back
                    </Button>
                    <Button type="submit" variant="primary" disabled={processing}>
                      {processing ? 'Processing...' : 'Continue to Payment'}
                    </Button>
                  </div>
                </Form>
              )}

              {step === 3 && (
                <Form onSubmit={handlePaymentSubmit}>
                  {!booking && (
                    <Alert variant="warning" className="mb-3">
                      Booking not found. Please go back and complete guest information.
                    </Alert>
                  )}
                  
                  {booking && (
                    <Alert variant="info" className="mb-3">
                      <strong>Booking ID:</strong> #{booking.id}<br />
                      <strong>Total Amount:</strong> ₹{totalPrice > 0 ? totalPrice.toFixed(2) : booking.totalPrice?.toFixed(2) || '0.00'}
                    </Alert>
                  )}

                  <Form.Group className="mb-3">
                    <Form.Label>Payment Method</Form.Label>
                    <Form.Select
                      name="paymentMethod"
                      value={paymentForm.paymentMethod}
                      onChange={handlePaymentChange}
                      required
                    >
                      <option value="CARD">Credit/Debit Card</option>
                      <option value="UPI">UPI</option>
                      <option value="NETBANKING">Net Banking</option>
                      <option value="WALLET">Wallet</option>
                    </Form.Select>
                  </Form.Group>

                  {paymentForm.paymentMethod === 'CARD' && (
                    <>
                      <Form.Group className="mb-3">
                        <Form.Label>Card Number</Form.Label>
                        <Form.Control
                          type="text"
                          name="cardNumber"
                          value={paymentForm.cardNumber}
                          onChange={handlePaymentChange}
                          placeholder="1234 5678 9012 3456"
                          minLength="13"
                          maxLength="19"
                          required
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Card Holder Name</Form.Label>
                        <Form.Control
                          type="text"
                          name="cardHolderName"
                          value={paymentForm.cardHolderName}
                          onChange={handlePaymentChange}
                          required
                        />
                      </Form.Group>

                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Expiry Date</Form.Label>
                            <Form.Control
                              type="text"
                              name="expiryDate"
                              value={paymentForm.expiryDate}
                              onChange={handlePaymentChange}
                              placeholder="MM/YY"
                              required
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>CVV</Form.Label>
                            <Form.Control
                              type="text"
                              name="cvv"
                              value={paymentForm.cvv}
                              onChange={handlePaymentChange}
                              placeholder="123"
                              maxLength="3"
                              required
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                    </>
                  )}

                  {paymentForm.paymentMethod === 'UPI' && (
                    <div>
                      <div className="text-center mb-4">
                        <h6>Scan QR Code to Pay</h6>
                        <div className="p-3 border rounded" style={{ background: '#f8f9fa', display: 'inline-block' }}>
                          <img 
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=ishanraizada@axl%26pn=HotelMS%26am=${totalPrice}%26cu=INR%26tn=Hotel%20Booking%20Payment`}
                            alt="UPI QR Code"
                            style={{ width: '200px', height: '200px', border: '2px solid #ddd' }}
                          />
                        </div>
                        <p className="mt-2 small text-muted">Amount: ₹{totalPrice.toFixed(2)}</p>
                        <p className="small text-muted">UPI ID: ishanraizada@axl</p>
                      </div>
                      
                      <div className="text-center mb-3">
                        <p className="fw-bold">OR</p>
                      </div>
                      
                      <Form.Group className="mb-3">
                        <Form.Label>Enter UPI ID</Form.Label>
                        <Form.Control
                          type="text"
                          name="cardNumber"
                          value={paymentForm.cardNumber}
                          onChange={handlePaymentChange}
                          placeholder="yourname@paytm"
                          required
                        />
                        <Form.Text className="text-muted">
                          Enter your UPI ID (e.g., 9876543210@paytm, user@googlepay)
                        </Form.Text>
                      </Form.Group>
                      
                      <div className="alert alert-info">
                        <small>
                          <strong>Demo Mode:</strong> This is a simulated UPI payment. 
                          In production, this would integrate with actual UPI payment gateways.
                        </small>
                      </div>
                    </div>
                  )}

                  {paymentForm.paymentMethod === 'NETBANKING' && (
                    <Form.Group className="mb-3">
                      <Form.Label>Account Number</Form.Label>
                      <Form.Control
                        type="text"
                        name="cardNumber"
                        value={paymentForm.cardNumber}
                        onChange={handlePaymentChange}
                        placeholder="Enter account number"
                        required
                      />
                    </Form.Group>
                  )}

                  {paymentForm.paymentMethod === 'WALLET' && (
                    <Form.Group className="mb-3">
                      <Form.Label>Wallet ID</Form.Label>
                      <Form.Control
                        type="text"
                        name="cardNumber"
                        value={paymentForm.cardNumber}
                        onChange={handlePaymentChange}
                        placeholder="Enter wallet ID"
                        required
                      />
                    </Form.Group>
                  )}

                  <div className="d-flex justify-content-between">
                    <Button variant="secondary" onClick={() => setStep(2)}>
                      Back
                    </Button>
                    <Button type="submit" variant="success" disabled={processing || !booking}>
                      {processing ? 'Processing Payment...' : `Pay ₹${totalPrice > 0 ? totalPrice.toFixed(2) : '0.00'}`}
                    </Button>
                  </div>
                </Form>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="sticky-top" style={{ top: '20px' }}>
            <Card.Header>
              <h5>Booking Summary</h5>
            </Card.Header>
            <Card.Body>
              <p><strong>Hotel:</strong> {room.hotel?.name}</p>
              <p><strong>Room:</strong> {room.roomNumber} ({room.roomType})</p>
              <p><strong>AC Type:</strong> {room.acType}</p>
              <p><strong>Price per night:</strong> ₹{room.price}</p>
              {bookingForm.checkInDate && (
                <>
                  <hr />
                  <p><strong>Check-in:</strong> {bookingForm.checkInDate}</p>
                  <p><strong>Check-out:</strong> {bookingForm.checkOutDate}</p>
                  <p><strong>Nights:</strong> {days}</p>
                  <p><strong>Guests:</strong> {bookingForm.numberOfGuests}</p>
                  <hr />
                  <h5><strong>Total: ₹{totalPrice.toFixed(2)}</strong></h5>
                </>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Booking;


import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import './BookingPage.css';

const BookingPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const serviceId = queryParams.get('service');

  const [service, setService] = useState(null);
  const [stylists, setStylists] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const [formData, setFormData] = useState({
    serviceId: serviceId || '',
    stylistId: '',
    date: '',
    timeSlot: '',
    notes: '',
    customerName: '',
    customerEmail: '',
    customerPhone: ''
  });

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init("-hR7FF1dnnKzC-7YY");
  }, []);

  // Check authentication status first
  useEffect(() => {
    const checkAuthentication = () => {
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('user');
      
      if (!token || !userData) {
        // User is not authenticated, redirect to login
        navigate('/login', { 
          state: { 
            from: location.pathname + location.search,
            message: 'Please login to book an appointment' 
          } 
        });
        return;
      }

      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setIsAuthenticated(true);
        
        // Pre-fill form with user data
        setFormData(prev => ({
          ...prev,
          customerName: parsedUser.fullName || '',
          customerEmail: parsedUser.email || '',
          customerPhone: parsedUser.phone || ''
        }));
      } catch (err) {
        console.error('Error parsing user data:', err);
        // Invalid user data, redirect to login
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login', { 
          state: { 
            from: location.pathname + location.search,
            message: 'Session expired. Please login again.' 
          } 
        });
      }
    };

    checkAuthentication();
  }, [navigate, location]);

  // Fetch service details (only after authentication)
  useEffect(() => {
    const fetchServiceDetails = async () => {
      if (!isAuthenticated || !serviceId) {
        if (!serviceId && isAuthenticated) {
          navigate('/services');
        }
        return;
      }
      
      try {
        setLoading(true);
        
        

        const servicesData = [
          {
            id: 1,
            name: "Men's Haircut",
            description: "Professional haircut tailored to your style preferences.",
            price: "₹2,175",
            duration: "30 min",
            category: "haircuts",
            gender: "male",
            image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
          },
          {
            id: 2,
            name: "Women's Haircut",
            description: "Custom haircut and styling by our expert stylists.",
            price: "₹3,045",
            duration: "45 min",
            category: "haircuts",
            gender: "female",
            image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
          },
          {
            id: 3,
            name: "Hair Coloring",
            description: "Full hair coloring with premium products for vibrant, long-lasting color.",
            price: "₹5,655+",
            duration: "90 min",
            category: "coloring",
            gender: "female",
            image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80"
          },
          {
            id: 4,
            name: "Highlights",
            description: "Partial or full highlights to add dimension to your hair.",
            price: "₹6,525+",
            duration: "120 min",
            category: "coloring",
            gender: "female",
            image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1528&q=80"
          },
          {
            id: 5,
            name: "Deep Conditioning Treatment",
            description: "Intensive hair treatment to restore moisture and shine.",
            price: "₹3,480",
            duration: "45 min",
            category: "treatments",
            gender: "unisex",
            image: "https://images.unsplash.com/photo-1635364477626-7b8d59ad2a41?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
          },
          {
            id: 6,
            name: "Keratin Treatment",
            description: "Smoothing treatment that eliminates frizz and adds shine.",
            price: "₹13,050+",
            duration: "120 min",
            category: "treatments",
            gender: "unisex",
            image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
          },
          {
            id: 7,
            name: "Bridal Makeup",
            description: "Complete makeup application for your special day.",
            price: "₹10,440",
            duration: "90 min",
            category: "makeup",
            gender: "female",
            image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
          },
          {
            id: 8,
            name: "Everyday Makeup",
            description: "Natural-looking makeup for everyday occasions.",
            price: "₹4,350",
            duration: "45 min",
            category: "makeup",
            gender: "female",
            image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80"
          },
          {
            id: 9,
            name: "Swedish Massage",
            description: "Relaxing full-body massage to relieve tension and stress.",
            price: "₹5,220",
            duration: "60 min",
            category: "spa",
            gender: "unisex",
            image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
          },
          {
            id: 10,
            name: "Deep Tissue Massage",
            description: "Therapeutic massage targeting deeper muscle layers.",
            price: "₹6,525",
            duration: "60 min",
            category: "spa",
            gender: "unisex",
            image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
          },
          {
            id: 11,
            name: "Manicure",
            description: "Nail shaping, cuticle care, and polish application.",
            price: "₹2,175",
            duration: "30 min",
            category: "nails",
            gender: "unisex",
            image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
          },
          {
            id: 12,
            name: "Pedicure",
            description: "Foot soak, exfoliation, nail care, and polish.",
            price: "₹3,045",
            duration: "45 min",
            category: "nails",
            gender: "unisex",
            image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
          },
          {
            id: 13,
            name: "Beard Trim",
            description: "Professional beard shaping and trimming.",
            price: "₹1,305",
            duration: "15 min",
            category: "haircuts",
            gender: "male",
            image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
          },
          {
            id: 14,
            name: "Men's Hair Coloring",
            description: "Natural-looking color to cover gray or change your look.",
            price: "₹3,915",
            duration: "45 min",
             category: "coloring",
             gender: "male",
             image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
           }
         ];
        
        
        const service = servicesData.find(s => s.id.toString() === serviceId);
        
        if (service) {
          setService(service);
          setFormData(prev => ({...prev, serviceId: service.id}));
        } else {
          setError('Service not found');
        }
        
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch service details');
        setLoading(false);
      }
    };

    fetchServiceDetails();
  }, [serviceId, navigate, isAuthenticated]);

  // Fetch stylists
  useEffect(() => {
    if (!isAuthenticated) return;
    
    const mockStylists = [
      { _id: '1', name: 'Priya Sharma', specialization: 'Hair Stylist', email: 'priya@salon.com' },
      { _id: '2', name: 'Rahul Patel', specialization: 'Colorist', email: 'rahul@salon.com' },
      { _id: '3', name: 'Ananya Gupta', specialization: 'Makeup Artist', email: 'ananya@salon.com' },
      { _id: '4', name: 'Vikram Singh', specialization: 'Spa Therapist', email: 'vikram@salon.com' },
      { _id: '5', name: 'Meera Desai', specialization: 'Nail Technician', email: 'meera@salon.com' }
    ];
    
    setStylists(mockStylists);
  }, [isAuthenticated]);

  // Generate time slots
  useEffect(() => {
    if (!isAuthenticated) return;
    
    const generateMockTimeSlots = () => {
      if (!formData.date || !formData.stylistId || !formData.serviceId) return;
      
      setLoading(true);
      
      const mockSlots = [];
      for (let hour = 9; hour < 19; hour++) {
        mockSlots.push(`${hour.toString().padStart(2, '0')}:00`);
        mockSlots.push(`${hour.toString().padStart(2, '0')}:30`);
      }
      
      setAvailableSlots(mockSlots);
      setLoading(false);
    };

    generateMockTimeSlots();
  }, [formData.date, formData.stylistId, formData.serviceId, isAuthenticated]);

  // Email sending function
  const sendBookingEmails = async (bookingData) => {
    try {
      const selectedStylist = stylists.find(s => s._id === bookingData.stylistId);
      
      // Customer email parameters - matching your template exactly
      const customerParams = {
        to_name: bookingData.customerName,
        to_email: bookingData.customerEmail,
        service_name: service.name,
        service_price: service.price,
        service_duration: service.duration,
        stylist_name: selectedStylist?.name || 'TBD',
        booking_date: new Date(bookingData.date).toLocaleDateString('en-IN'),
        booking_time: bookingData.timeSlot,
        special_notes: bookingData.notes || 'None',
        booking_id: bookingData.bookingId,
        salon_name: 'Velora Salon',
        salon_phone: '+91-7999862117',
        salon_address: 'PritamGarh Jabalpur'
      };

      // Admin email parameters - matching your template exactly
      const adminParams = {
        customer_name: bookingData.customerName,
        customer_email: bookingData.customerEmail,
        customer_phone: bookingData.customerPhone || 'Not provided',
        service_name: service.name,
        service_price: service.price,
        stylist_name: selectedStylist?.name || 'TBD',
        booking_date: new Date(bookingData.date).toLocaleDateString('en-IN'),
        booking_time: bookingData.timeSlot,
        special_notes: bookingData.notes || 'None',
        booking_id: bookingData.bookingId,
        salon_name: 'Velora Salon',
        to_email: 'sarang2452@gmail.com',
        to_name: 'Salon Admin'
      };

      console.log('Sending customer email with params:', customerParams);
      console.log('Sending admin email with params:', adminParams);

      // Send email to customer
      const customerResult = await emailjs.send(
        'service_gt8wukr',
        'template_8cdes8j',
        customerParams
      );
      console.log('Customer email sent:', customerResult);

      // Send email to salon admin
      const adminResult = await emailjs.send(
        'service_gt8wukr',
        'template_j5iv78k',
        adminParams
      );
      console.log('Admin email sent:', adminResult);

      return true;
    } catch (error) {
      console.error('Failed to send emails:', error);
      return false;
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    if (name === 'date' || name === 'stylistId') {
      setFormData(prev => ({...prev, timeSlot: ''}));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Double-check authentication before processing
    if (!isAuthenticated || !user) {
      navigate('/login', { 
        state: { 
          from: location.pathname + location.search,
          message: 'Please login to complete your booking' 
        } 
      });
      return;
    }
    
    try {
      setLoading(true);
      setError('');

      // Validate required fields
      if (!formData.customerName || !formData.customerEmail) {
        setError('Please fill in your contact details');
        setLoading(false);
        return;
      }

      // Generate booking ID
      const bookingId = `BK${Date.now()}`;
      
      // Prepare booking data
      const bookingData = {
        ...formData,
        bookingId: bookingId,
        userId: user._id || user.id // Include user ID for backend tracking
      };
      
      // Send booking confirmation emails
      const emailSent = await sendBookingEmails(bookingData);
      
      if (emailSent) {
        // Store booking data in sessionStorage to pass to success page
        sessionStorage.setItem('lastBooking', JSON.stringify({
          ...bookingData,
          service: service,
          stylist: stylists.find(s => s._id === formData.stylistId),
          bookingId: bookingId
        }));
        
        setTimeout(() => {
          setLoading(false);
          navigate('/bookings/success');
        }, 1500);
      } else {
        setError('Booking created but email notification failed. Please contact us for confirmation.');
        setLoading(false);
      }
    } catch (err) {
      console.error('Booking error:', err);
      setError('Failed to create booking');
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/services');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Show loading while checking authentication
  if (!isAuthenticated) {
    return <div className="loading">Checking authentication...</div>;
  }

  if (loading && !service) return <div className="loading">Loading...</div>;
  
  if (error) return (
    <div className="error-container">
      <div className="error-message">{error}</div>
      <button onClick={() => navigate('/services')} className="btn-return">
        Return to Services
      </button>
    </div>
  );

  return (
    <div className="booking-page">
      <div className="booking-container">
        {/* User info and logout option */}
        <div className="user-info-bar" style={{
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '20px',
          padding: '10px',
          backgroundColor: '#f8f9fa',
          borderRadius: '5px'
        }}>
          <div>
            <span>Welcome, <strong>{user?.fullName || 'User'}</strong></span>
          </div>
          <button 
            onClick={handleLogout}
            style={{
              padding: '5px 15px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '3px',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>

        <h1>Book Your Appointment</h1>
        
        {service && (
          <div className="selected-service">
            <div className="service-image">
              <img src={service.image} alt={service.name} />
            </div>
            <div className="service-details">
              <h2>{service.name}</h2>
              <p>{service.description}</p>
              <div className="service-meta">
                <span className="price">{service.price}</span>
                <span className="duration">{service.duration}</span>
              </div>
            </div>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="booking-form">
          {/* Customer Details Section - Pre-filled from user account */}
          <div className="form-section">
            <h3>Your Details</h3>
            
            <div className="form-group">
              <label htmlFor="customerName">Full Name *</label>
              <input 
                type="text" 
                id="customerName" 
                name="customerName" 
                value={formData.customerName} 
                onChange={handleInputChange}
                required
                placeholder="Enter your full name"
              />
              <small style={{color: '#666'}}>Pre-filled from your account</small>
            </div>
            
            <div className="form-group">
              <label htmlFor="customerEmail">Email Address *</label>
              <input 
                type="email" 
                id="customerEmail" 
                name="customerEmail" 
                value={formData.customerEmail} 
                onChange={handleInputChange}
                required
                placeholder="Enter your email address"
              />
              <small style={{color: '#666'}}>Pre-filled from your account</small>
            </div>
            
            <div className="form-group">
              <label htmlFor="customerPhone">Phone Number</label>
              <input 
                type="tel" 
                id="customerPhone" 
                name="customerPhone" 
                value={formData.customerPhone} 
                onChange={handleInputChange}
                placeholder="Enter your phone number"
              />
            </div>
          </div>

          {/* Booking Details Section */}
          <div className="form-section">
            <h3>Appointment Details</h3>
            
            <div className="form-group">
              <label htmlFor="stylistId">Select Stylist</label>
              <select 
                id="stylistId" 
                name="stylistId" 
                value={formData.stylistId} 
                onChange={handleInputChange}
                required
              >
                <option value="">Select a stylist</option>
                {stylists.map(stylist => (
                  <option key={stylist._id} value={stylist._id}>
                    {stylist.name} - {stylist.specialization}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="date">Select Date</label>
              <input 
                type="date" 
                id="date" 
                name="date" 
                value={formData.date} 
                onChange={handleInputChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            
            {formData.date && formData.stylistId && (
              <div className="form-group">
                <label>Select Time Slot</label>
                <div className="time-slots">
                  {availableSlots.length > 0 ? (
                    availableSlots.map(slot => (
                      <button
                        key={slot}
                        type="button"
                        className={`time-slot ${formData.timeSlot === slot ? 'selected' : ''}`}
                        onClick={() => setFormData({...formData, timeSlot: slot})}
                      >
                        {slot}
                      </button>
                    ))
                  ) : (
                    <p className="no-slots">No available slots for the selected date.</p>
                  )}
                </div>
              </div>
            )}
            
            <div className="form-group">
              <label htmlFor="notes">Special Requests or Notes</label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                rows="3"
                placeholder="Any special requests or preferences..."
              ></textarea>
            </div>
          </div>
          
          <div className="form-actions">
            <button 
              type="submit" 
              className="btn-book-now"
              disabled={!formData.timeSlot || !formData.customerName || !formData.customerEmail || loading}
            >
              {loading ? 'Processing...' : 'Book Now'}
            </button>
            <button 
              type="button" 
              className="btn-cancel"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingPage;

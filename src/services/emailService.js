// 3. Email Service Utility (create new file: services/emailService.js)
import emailjs from '@emailjs/browser';

class EmailService {
  constructor() {
    // Initialize EmailJS with your public key
    emailjs.init("-hR7FF1dnnKzC-7YY");
  }

  async sendBookingConfirmation(bookingData) {
    try {
      // Customer email
      await emailjs.send(
        'service_gt8wukr',
        'template_8cdes8j',
        {
          to_name: bookingData.customerName,
          to_email: bookingData.customerEmail,
          service_name: bookingData.service.name,
          service_price: bookingData.service.price,
          service_duration: bookingData.service.duration,
          stylist_name: bookingData.stylist.name,
          booking_date: new Date(bookingData.date).toLocaleDateString('en-IN'),
          booking_time: bookingData.timeSlot,
          booking_id: bookingData.bookingId,
          special_notes: bookingData.notes || 'None',
          salon_name: 'Velora Salon',
          salon_phone: '+91-7999862117',
          salon_address: 'PritamGarh Jabalpur'
        }
      );

      // Admin email
      await emailjs.send(
        'service_gt8wukr',
        'template_j5iv78k',
        {
          customer_name: bookingData.customerName,
          customer_email: bookingData.customerEmail,
          customer_phone: bookingData.customerPhone,
          service_name: bookingData.service.name,
          service_price: bookingData.service.price,
          stylist_name: bookingData.stylist.name,
          booking_date: new Date(bookingData.date).toLocaleDateString('en-IN'),
          booking_time: bookingData.timeSlot,
          booking_id: bookingData.bookingId,
          special_notes: bookingData.notes || 'None',
          to_email: 'sarang2452@email.com', // Your salon email
          to_name: 'Salon Admin'
        }
      );

      return { success: true };
    } catch (error) {
      console.error('Email service error:', error);
      return { success: false, error: error.message };
    }
  }
}

export default new EmailService();
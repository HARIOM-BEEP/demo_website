import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle } from 'lucide-react';

export default function ReservationForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit = (data) => {
    console.log('Reservation Data (Demo):', data);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      reset();
    }, 5000);
  };

  return (
    <div className="glass-panel p-8 rounded-lg relative overflow-hidden">
      {isSubmitted && (
        <div className="absolute inset-0 bg-dark-charcoal/95 flex flex-col items-center justify-center z-10 p-6 text-center">
          <CheckCircle className="w-16 h-16 text-gold mb-4" />
          <h3 className="text-2xl font-heading text-white mb-2">Request Received!</h3>
          <p className="text-gray-300">
            Demo Only: In a real website, this would send an email and save to a database.
          </p>
        </div>
      )}

      <h3 className="text-2xl font-heading text-white mb-6">Book a Table</h3>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Name */}
          <div>
            <label className="block text-sm text-gray-400 mb-1" htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              className={`w-full bg-dark-charcoal/50 border ${errors.name ? 'border-red-500' : 'border-white/10'} rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-gold transition-colors`}
              {...register('name', { required: 'Name is required' })}
            />
            {errors.name && <span className="text-red-500 text-xs mt-1 block">{errors.name.message}</span>}
          </div>
          
          {/* Phone */}
          <div>
            <label className="block text-sm text-gray-400 mb-1" htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              type="tel"
              className={`w-full bg-dark-charcoal/50 border ${errors.phone ? 'border-red-500' : 'border-white/10'} rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-gold transition-colors`}
              {...register('phone', { 
                required: 'Phone is required',
                pattern: { value: /^[0-9+\-\s()]+$/, message: 'Invalid phone number' }
              })}
            />
            {errors.phone && <span className="text-red-500 text-xs mt-1 block">{errors.phone.message}</span>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Email */}
          <div>
            <label className="block text-sm text-gray-400 mb-1" htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              className={`w-full bg-dark-charcoal/50 border ${errors.email ? 'border-red-500' : 'border-white/10'} rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-gold transition-colors`}
              {...register('email', { 
                required: 'Email is required',
                pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' }
              })}
            />
            {errors.email && <span className="text-red-500 text-xs mt-1 block">{errors.email.message}</span>}
          </div>
          
          {/* Guests */}
          <div>
            <label className="block text-sm text-gray-400 mb-1" htmlFor="guests">Number of Guests</label>
            <select
              id="guests"
              className="w-full bg-dark-charcoal/50 border border-white/10 rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-gold transition-colors appearance-none"
              {...register('guests')}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map(num => (
                <option key={num} value={num} className="bg-dark-charcoal">{num} {num === 1 ? 'Person' : 'People'}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Date */}
          <div>
            <label className="block text-sm text-gray-400 mb-1" htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              className={`w-full bg-dark-charcoal/50 border ${errors.date ? 'border-red-500' : 'border-white/10'} rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-gold transition-colors`}
              {...register('date', { required: 'Date is required' })}
            />
            {errors.date && <span className="text-red-500 text-xs mt-1 block">{errors.date.message}</span>}
          </div>
          
          {/* Time */}
          <div>
            <label className="block text-sm text-gray-400 mb-1" htmlFor="time">Time</label>
            <input
              id="time"
              type="time"
              className={`w-full bg-dark-charcoal/50 border ${errors.time ? 'border-red-500' : 'border-white/10'} rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-gold transition-colors`}
              {...register('time', { required: 'Time is required' })}
            />
            {errors.time && <span className="text-red-500 text-xs mt-1 block">{errors.time.message}</span>}
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm text-gray-400 mb-1" htmlFor="message">Special Requests (Optional)</label>
          <textarea
            id="message"
            rows="3"
            className="w-full bg-dark-charcoal/50 border border-white/10 rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-gold transition-colors resize-none"
            {...register('message')}
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-gold hover:bg-gold-hover text-dark-charcoal py-3 rounded-sm font-semibold tracking-wide uppercase transition-all duration-300 transform hover:-translate-y-0.5"
        >
          Confirm Reservation
        </button>
        <p className="text-xs text-center text-gray-500 mt-2">
          Demo Only - No data is actually submitted.
        </p>
      </form>
    </div>
  );
}

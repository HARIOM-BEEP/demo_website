import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle } from 'lucide-react';

const inputClass = (hasError) =>
  `w-full bg-white/80 border ${hasError ? 'border-red-500' : 'border-ocean/15'} rounded-xl px-4 py-3 text-coast-text focus:outline-none focus:border-ocean transition-colors`;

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
    <div className="glass-panel p-8 rounded-[2rem] relative overflow-hidden">
      {isSubmitted && (
        <div className="absolute inset-0 bg-white/95 flex flex-col items-center justify-center z-10 p-6 text-center">
          <CheckCircle className="w-16 h-16 text-ocean mb-4" />
          <h3 className="text-2xl font-heading mb-2">Request Received</h3>
          <p className="text-coast-muted">Demo only: no reservation data is stored or processed.</p>
        </div>
      )}

      <h3 className="text-3xl font-heading mb-6">Book a Table</h3>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm text-coast-muted mb-1" htmlFor="name">Full Name</label>
            <input id="name" type="text" className={inputClass(errors.name)} {...register('name', { required: 'Name is required' })} />
            {errors.name && <span className="text-red-500 text-xs mt-1 block">{errors.name.message}</span>}
          </div>
          <div>
            <label className="block text-sm text-coast-muted mb-1" htmlFor="phone">Phone Number</label>
            <input id="phone" type="tel" className={inputClass(errors.phone)} {...register('phone', { required: 'Phone is required', pattern: { value: /^[0-9+\-\s()]+$/, message: 'Invalid phone number' } })} />
            {errors.phone && <span className="text-red-500 text-xs mt-1 block">{errors.phone.message}</span>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm text-coast-muted mb-1" htmlFor="email">Email Address</label>
            <input id="email" type="email" className={inputClass(errors.email)} {...register('email', { required: 'Email is required', pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' } })} />
            {errors.email && <span className="text-red-500 text-xs mt-1 block">{errors.email.message}</span>}
          </div>
          <div>
            <label className="block text-sm text-coast-muted mb-1" htmlFor="guests">Number of Guests</label>
            <select id="guests" className={`${inputClass(false)} appearance-none`} {...register('guests')}>
              {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map((num) => <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm text-coast-muted mb-1" htmlFor="date">Date</label>
            <input id="date" type="date" className={inputClass(errors.date)} {...register('date', { required: 'Date is required' })} />
            {errors.date && <span className="text-red-500 text-xs mt-1 block">{errors.date.message}</span>}
          </div>
          <div>
            <label className="block text-sm text-coast-muted mb-1" htmlFor="time">Time</label>
            <input id="time" type="time" className={inputClass(errors.time)} {...register('time', { required: 'Time is required' })} />
            {errors.time && <span className="text-red-500 text-xs mt-1 block">{errors.time.message}</span>}
          </div>
        </div>

        <div>
          <label className="block text-sm text-coast-muted mb-1" htmlFor="message">Special Requests</label>
          <textarea id="message" rows="3" className={`${inputClass(false)} resize-none`} {...register('message')}></textarea>
        </div>

        <button type="submit" className="w-full bg-terracotta hover:bg-terracotta-hover text-white py-3 rounded-full font-semibold tracking-wide uppercase transition-all duration-300 transform hover:-translate-y-0.5">
          Confirm Reservation
        </button>
        <p className="text-xs text-center text-coast-muted mt-2">Demo only - no data is submitted.</p>
      </form>
    </div>
  );
}

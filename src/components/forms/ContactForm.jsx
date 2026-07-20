import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle } from 'lucide-react';

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit = (data) => {
    console.log('Contact Data (Demo):', data);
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
          <h3 className="text-2xl font-heading text-white mb-2">Message Sent!</h3>
          <p className="text-gray-300">
            Demo Only: In a real website, this would send an email to the restaurant.
          </p>
        </div>
      )}

      <h3 className="text-2xl font-heading text-white mb-6">Send us a Message</h3>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="block text-sm text-gray-400 mb-1" htmlFor="contact-name">Full Name</label>
          <input
            id="contact-name"
            type="text"
            className={`w-full bg-dark-charcoal/50 border ${errors.name ? 'border-red-500' : 'border-white/10'} rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-gold transition-colors`}
            {...register('name', { required: 'Name is required' })}
          />
          {errors.name && <span className="text-red-500 text-xs mt-1 block">{errors.name.message}</span>}
        </div>
        
        <div>
          <label className="block text-sm text-gray-400 mb-1" htmlFor="contact-email">Email Address</label>
          <input
            id="contact-email"
            type="email"
            className={`w-full bg-dark-charcoal/50 border ${errors.email ? 'border-red-500' : 'border-white/10'} rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-gold transition-colors`}
            {...register('email', { 
              required: 'Email is required',
              pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' }
            })}
          />
          {errors.email && <span className="text-red-500 text-xs mt-1 block">{errors.email.message}</span>}
        </div>
        
        <div>
          <label className="block text-sm text-gray-400 mb-1" htmlFor="contact-subject">Subject</label>
          <input
            id="contact-subject"
            type="text"
            className={`w-full bg-dark-charcoal/50 border ${errors.subject ? 'border-red-500' : 'border-white/10'} rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-gold transition-colors`}
            {...register('subject', { required: 'Subject is required' })}
          />
          {errors.subject && <span className="text-red-500 text-xs mt-1 block">{errors.subject.message}</span>}
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1" htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            rows="4"
            className={`w-full bg-dark-charcoal/50 border ${errors.message ? 'border-red-500' : 'border-white/10'} rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-gold transition-colors resize-none`}
            {...register('message', { required: 'Message is required' })}
          ></textarea>
          {errors.message && <span className="text-red-500 text-xs mt-1 block">{errors.message.message}</span>}
        </div>

        <button
          type="submit"
          className="w-full bg-transparent border border-gold text-gold hover:bg-gold hover:text-dark-charcoal py-3 rounded-sm font-semibold tracking-wide uppercase transition-all duration-300"
        >
          Send Message
        </button>
        <p className="text-xs text-center text-gray-500 mt-2">
          Demo Only - No data is actually submitted.
        </p>
      </form>
    </div>
  );
}

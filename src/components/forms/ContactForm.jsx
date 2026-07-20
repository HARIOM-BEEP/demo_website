import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle } from 'lucide-react';

const inputClass = (hasError) =>
  `w-full bg-white/80 border ${hasError ? 'border-red-500' : 'border-ocean/15'} rounded-xl px-4 py-3 text-coast-text focus:outline-none focus:border-ocean transition-colors`;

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
    <div className="glass-panel p-8 rounded-[2rem] relative overflow-hidden">
      {isSubmitted && (
        <div className="absolute inset-0 bg-white/95 flex flex-col items-center justify-center z-10 p-6 text-center">
          <CheckCircle className="w-16 h-16 text-ocean mb-4" />
          <h3 className="text-2xl font-heading mb-2">Message Sent</h3>
          <p className="text-coast-muted">Demo only: this would email the restaurant in production.</p>
        </div>
      )}

      <h3 className="text-3xl font-heading mb-6">Send a Message</h3>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="block text-sm text-coast-muted mb-1" htmlFor="contact-name">Full Name</label>
          <input id="contact-name" type="text" className={inputClass(errors.name)} {...register('name', { required: 'Name is required' })} />
          {errors.name && <span className="text-red-500 text-xs mt-1 block">{errors.name.message}</span>}
        </div>

        <div>
          <label className="block text-sm text-coast-muted mb-1" htmlFor="contact-email">Email Address</label>
          <input id="contact-email" type="email" className={inputClass(errors.email)} {...register('email', { required: 'Email is required', pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' } })} />
          {errors.email && <span className="text-red-500 text-xs mt-1 block">{errors.email.message}</span>}
        </div>

        <div>
          <label className="block text-sm text-coast-muted mb-1" htmlFor="contact-subject">Subject</label>
          <input id="contact-subject" type="text" className={inputClass(errors.subject)} {...register('subject', { required: 'Subject is required' })} />
          {errors.subject && <span className="text-red-500 text-xs mt-1 block">{errors.subject.message}</span>}
        </div>

        <div>
          <label className="block text-sm text-coast-muted mb-1" htmlFor="contact-message">Message</label>
          <textarea id="contact-message" rows="4" className={`${inputClass(errors.message)} resize-none`} {...register('message', { required: 'Message is required' })}></textarea>
          {errors.message && <span className="text-red-500 text-xs mt-1 block">{errors.message.message}</span>}
        </div>

        <button type="submit" className="w-full bg-white border border-ocean/30 text-ocean-deep hover:bg-ocean hover:text-white py-3 rounded-full font-semibold tracking-wide uppercase transition-all duration-300">
          Send Message
        </button>
        <p className="text-xs text-center text-coast-muted mt-2">Demo only - no data is submitted.</p>
      </form>
    </div>
  );
}

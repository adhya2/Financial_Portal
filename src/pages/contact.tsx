'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Img } from 'react-image';

import styles from './Contact.module.scss';

const formSchema = z.object({
  name: z
    .string()
    .min(1, { message: 'Name is required' })
    .regex(/^[A-Za-zÀ-ÿ' -]+(?:[A-Za-zÀ-ÿ' -]*[A-Za-zÀ-ÿ])?$/, {
      message:
        'Name must contain only alphabets, spaces, apostrophes, or hyphens, and cannot start or end with a space.',
    }),
  email: z.string().min(1, { message: 'Email is required' }).email(),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || /^\d{10,}$/.test(val), {
      message:
        'Phone number must be at least 10 digits long and contain only numbers.',
    }),
  message: z.string().min(1, { message: 'Message is required' }),
  inquiryType: z.string().min(1, { message: 'Please select an inquiry type' }),
});

type FormData = z.infer<typeof formSchema>;

const backendUrl = import.meta.env.VITE_BACKEND_URL;

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setIsSuccess(false);

    try {
      const res = await fetch(`${backendUrl}/contact`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setIsSuccess(true);
        console.log('Email sent successfully!');
      } else {
        console.error('Error sending email');
      }
    } catch (error) {
      console.error('Something went wrong:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <main>
        {/* About Section */}
        <section className={`${styles.section} ${styles.about}`}>
          <div className={styles.info}>
            <span>About WealthVisory</span>
            <h1>Your Trusted Financial Partner</h1>
            <p>
              WealthVisory is a modern financial consultancy using AI and data analytics to deliver personalized solutions across investment planning, portfolio management, insurance, and tax strategy. We help you minimize risk, maximize growth, and achieve your financial goals with intelligent, tech-driven insights.
            </p>
          </div>
          <div className={styles['image-container']}>
            <Img
              src="/finance.jpg"
              alt="Financial Success"
              loading="lazy"
            />
          </div>
        </section>

        {/* Contact Form Section */}
        <section className={styles['contact-form']}>
          <h2>Contact Us</h2>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className={styles['form-row']}>
              <div>
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  {...register('name')}
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && (
                  <p className={styles['error-message']}>{errors.name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  {...register('email')}
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && (
                  <p className={styles['error-message']}>{errors.email.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                {...register('phone')}
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && (
                <p className={styles['error-message']}>{errors.phone.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="inquiryType">Inquiry Type</label>
              <select
                id="inquiryType"
                {...register('inquiryType')}
                defaultValue=""
                className={errors.inquiryType ? 'error' : ''}
              >
                <option value="" disabled>
                  Select an option
                </option>
                <option value="investment">Investment</option>
                <option value="retirement">Retirement Planning</option>
                <option value="tax">Tax Advice</option>
                <option value="other">Other</option>
              </select>
              {errors.inquiryType && (
                <p className={styles['error-message']}>
                  {errors.inquiryType.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                {...register('message')}
                rows={5}
                className={errors.message ? 'error' : ''}
              />
              {errors.message && (
                <p className={styles['error-message']}>{errors.message.message}</p>
              )}
            </div>

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>

            {isSuccess && (
              <p className={styles['success-message']}>Message sent successfully!</p>
            )}
          </form>
        </section>
      </main>
    </div>
  );
};

export default Contact;

"use client";
import React from 'react';
import { useForm } from 'react-hook-form';

type FormData = {
  name: string;
  email: string;
  message?: string;
};

export default function CTAForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    // In production, post to an API route or service
    console.log('submit', data);
    alert('Thanks — we will get back to you soon.');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" aria-label="Contact form">
      <div>
        <label className="block text-sm font-medium">Name</label>
        <input className="mt-1 block w-full rounded-md border px-3 py-2" {...register('name', { required: true })} />
        {errors.name && <span className="text-sm text-red-600">Name is required</span>}
      </div>
      <div>
        <label className="block text-sm font-medium">Email</label>
        <input className="mt-1 block w-full rounded-md border px-3 py-2" {...register('email', { required: true })} />
        {errors.email && <span className="text-sm text-red-600">Email is required</span>}
      </div>
      <div>
        <label className="block text-sm font-medium">Message</label>
        <textarea className="mt-1 block w-full rounded-md border px-3 py-2" {...register('message')} rows={4} />
      </div>
      <div>
        <button type="submit" disabled={isSubmitting} className="inline-flex items-center px-4 py-2 bg-brand-500 text-white rounded-md">
          {isSubmitting ? 'Sending...' : 'Send message'}
        </button>
      </div>
    </form>
  );
}

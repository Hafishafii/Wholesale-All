// hooks/useAddressForm.ts
import { useState } from 'react';
//import { useNavigate } from 'react-router-dom';

export const useAddressForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    building: '',
    street: '',
    landmark: '',
    label: '',
    city: '',
    pincode: '',
    country: '',
    state: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Replace with your country/state logic
  const countries = ['India'];
  const states = ['Karnataka', 'Maharashtra', 'Delhi'];
  //const navigate = useNavigate()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear error on input change
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  // Basic validation function
  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Enter a valid 10-digit phone number';
    }
    if (!formData.building.trim()) newErrors.building = 'Building is required';
    if (!formData.street.trim()) newErrors.street = 'Street is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.pincode.trim()) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = 'Pincode must be 6 digits';
    }
    if (!formData.country.trim()) newErrors.country = 'Country is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    // label and landmark can be optional
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }
    // Proceed with successful submission (API call etc.)
    alert('Address Changed!');  // replace with actual logic
    //navigate('/checkout')
  };

  return { formData, handleChange, handleSubmit, countries, states, errors };
};
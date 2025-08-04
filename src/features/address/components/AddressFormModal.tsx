import React, { useState } from 'react';
import type { Address } from '../../../types/address';
import '../../../styles/address.css';

interface Props {
  initialData: Address;
  onClose: () => void;
  onSave: (data: Address) => void;
}

const AddressFormModal: React.FC<Props> = ({ initialData, onClose, onSave }) => {
  const [form, setForm] = useState<Address>(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!form.name || form.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters.';
    }

    if (!form.phone || !/^\d{10,15}$/.test(form.phone)) {
      newErrors.phone = 'Phone must be 10 to 15 digits.';
    }

    if (!form.street || form.street.trim().length < 5) {
      newErrors.street = 'Street address is too short.';
    }

    if (!form.city) {
      newErrors.city = 'City is required.';
    }

    if (!form.state) {
      newErrors.state = 'State is required.';
    }

    if (!form.country) {
      newErrors.country = 'Country is required.';
    }

    if (!form.postalCode || !/^\d{7,10}$/.test(form.postalCode)) {
      newErrors.postalCode = 'Postal code must be 7 to 10 digits.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = () => {
    if (validate()) {
      onSave(form);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-container form-modal">
        <h2 className="modal-title">{initialData?.id ? 'Edit Address' : 'Add New Address'}</h2>
        <div className="form-grid">
          {['name', 'phone', 'street', 'city', 'state', 'country', 'postalCode'].map((field) => (
            <div key={field}>
              <input
                name={field}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={(form as any)[field]}
                onChange={handleChange}
              />
              {errors[field] && <p className="error-text">{errors[field]}</p>}
            </div>
          ))}
        </div>

        <div className="modal-actions">
          <button className="btn primary" onClick={handleSubmit}>Save Address</button>
          <button className="btn secondary" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default AddressFormModal;

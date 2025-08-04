import React from 'react';
import type { Address } from '../../../types/address';
import '../../../styles/address.css';

interface ViewAddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  address: Address;
}

const ViewAddressModal: React.FC<ViewAddressModalProps> = ({ isOpen, onClose, address }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-container view-modal">
        <h2 className="modal-title">Address Details</h2>
        <div className="view-grid">
          <div><span className="label">Name:</span> {address.name}</div>
          <div><span className="label">Phone:</span> {address.phone}</div>
          <div><span className="label">Street:</span> {address.street}</div>
          <div><span className="label">City:</span> {address.city}</div>
          <div><span className="label">State:</span> {address.state}</div>
          <div><span className="label">Country:</span> {address.country}</div>
          <div><span className="label">Postal Code:</span> {address.postalCode}</div>
        </div>
        <div className="modal-actions">
          <button className="btn secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default ViewAddressModal;

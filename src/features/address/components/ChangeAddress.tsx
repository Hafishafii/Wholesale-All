//import React from 'react';
import { AddressForm } from './AddressForm';

const ChangeAddressPage = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-between p-4">
      <div className="max-w-md w-full mx-auto">
        <h1 className="text-center text-2xl font-bold mb-4">Change Address</h1>
        <AddressForm />
      </div>
      <img
        src="/2301898.png"
        alt="illustration"
        className="w-70 mx-auto mt-6"
      />
    </div>
  );
};

export default ChangeAddressPage;

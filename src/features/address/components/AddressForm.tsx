import { useAddressForm } from '../hooks/useAddressForm';

export const AddressForm = () => {
  const {
    formData,
    handleChange,
    handleSubmit,
    countries,
    states,
    errors, // <-- grab errors
  } = useAddressForm();

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded bg-white"
        />
        {errors.fullName && <p className="text-red-500 text-xs">{errors.fullName}</p>}
      </div>
      <div className="flex gap-2">
        <span className="px-3 py-2 rounded bg-white">+91</span>
        <div className="w-full">
          <input
            type="tel"
            name="phoneNumber"
            placeholder="Phone Number"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-white"
          />
          {errors.phoneNumber && <p className="text-red-500 text-xs">{errors.phoneNumber}</p>}
        </div>
      </div>
      <div>
        <input
          type="text"
          name="building"
          placeholder="House no , Building name"
          value={formData.building}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded bg-white"
        />
        {errors.building && <p className="text-red-500 text-xs">{errors.building}</p>}
      </div>
      <div>
        <input
          type="text"
          name="street"
          placeholder="Street Name, Area, Colony"
          value={formData.street}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded bg-white"
        />
        {errors.street && <p className="text-red-500 text-xs">{errors.street}</p>}
      </div>
      <input
        type="text"
        name="landmark"
        placeholder="Landmark (Optional)"
        value={formData.landmark}
        onChange={handleChange}
        className="w-full px-4 py-2 rounded bg-white"
      />
      <input
        type="text"
        name="label"
        placeholder="Home, Work, Other"
        value={formData.label}
        onChange={handleChange}
        className="w-full px-4 py-2 rounded bg-white"
      />
      <div className="flex gap-2">
        <div className="w-full">
          <input
            type="text"
            name="city"
            placeholder="City/Town"
            value={formData.city}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-white"
          />
          {errors.city && <p className="text-red-500 text-xs">{errors.city}</p>}
        </div>
        <div className="w-full">
          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={formData.pincode}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-white"
          />
          {errors.pincode && <p className="text-red-500 text-xs">{errors.pincode}</p>}
        </div>
      </div>
      <div className="flex gap-2">
        <div className="w-full">
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-white"
          >
            <option value="">Country</option>
            {countries.map((country) => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>
          {errors.country && <p className="text-red-500 text-xs">{errors.country}</p>}
        </div>
        <div className="w-full">
          <select
            name="state"
            value={formData.state}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-white"
          >
            <option value="">States</option>
            {states.map((state) => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
          {errors.state && <p className="text-red-500 text-xs">{errors.state}</p>}
        </div>
      </div>
      <button
        type="submit"
        className="w-full bg-blue-900 text-white py-2 rounded shadow-md"
      >
        Change Address
      </button>
    </form>
  );
};

import React, { useState } from "react";
import {
  getNameError,
  getEmailError,
  getPhoneError,
  getProductTypeError,
  getCustomizationOptionError,
  getColorError,
  getPatternError,
  getSizeError,
  getQuantityError,
  getDateError,
  getInstructionsError,
  getMultipleFilesError,
} from "../utlis/validations";

const colorOptions = [
  "#f00",
  "#ffa500",
  "#ff0",
  "#008000",
  "#00f",
  "#ffb6eb",
  "#000",
  "#fff",
];

const sizeOptions = ["Small", "Medium", "Large", "XL", "XXL", "XXXL"];

const CustomizeOrder = () => {
  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [productType, setProductType] = useState("");
  const [customizationOption, setCustomizationOption] = useState("");
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [pattern, setPattern] = useState("");
  const [quantity, setQuantity] = useState("");
  const [date, setDate] = useState("");
  const [instructions, setInstructions] = useState("");
  const [customColor, setCustomColor] = useState<string>("#000000");
  const [customColorActive, setCustomColorActive] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  // Error state
  const [errors, setErrors] = useState<any>({});
  const [colorImagePreviews, setColorImagePreviews] = useState<string[]>([]);
  const [sampleImagePreviews, setSampleImagePreviews] = useState<string[]>([]);
  const [sizeChartPreviews, setSizeChartPreviews] = useState<string[]>([]);
  const [colorImageFiles, setColorImageFiles] = useState<File[]>([]);
  const [sampleImageFiles, setSampleImageFiles] = useState<File[]>([]);
  const [sizeChartFiles, setSizeChartFiles] = useState<File[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate all fields
    const newErrors: any = {};
    newErrors.name = getNameError(name);
    newErrors.email = getEmailError(email);
    newErrors.phone = getPhoneError(phone);
    newErrors.productType = getProductTypeError(productType);
    newErrors.customizationOption =
      getCustomizationOptionError(customizationOption);
    newErrors.selectedColor = getColorError(selectedColor || "");
    newErrors.pattern = getPatternError(pattern);
    newErrors.selectedSize = getSizeError(selectedSize || "");
    newErrors.quantity = getQuantityError(Number(quantity));
    newErrors.date = getDateError(date);
    newErrors.instructions = getInstructionsError(instructions);
    newErrors.colorImage = getMultipleFilesError(colorImageFiles, {
      required: true,
      minCount: 3,
      allowedTypes: ["image/png", "image/jpeg", "image/jpg"],
      maxSizeMB: 5,
    });
    newErrors.sampleImage = getMultipleFilesError(sampleImageFiles, {
      required: true,
      minCount: 3,
      allowedTypes: ["image/png", "image/jpeg", "image/jpg"],
      maxSizeMB: 5,
    });
    newErrors.sizeChart = getMultipleFilesError(sizeChartFiles, {
      required: true,
      minCount: 3,
      allowedTypes: ["image/png", "image/jpeg", "image/jpg"],
      maxSizeMB: 5,
    });
    setErrors(newErrors);
    // If any error exists, do not submit
    if (Object.values(newErrors).some((err) => err)) return;
    setShowSuccess(true);
  };

  return (
    <div className="bg-gray-200 min-h-screen flex flex-col items-center py-4 sm:py-6 md:py-8 relative px-1 sm:px-2 md:px-0">
      <h1 className="w-full text-xl sm:text-2xl md:text-4xl font-extrabold text-[#06194A] mb-3 sm:mb-4 md:mb-6 px-2 text-center">
        Customize Your Order
      </h1>
      <form
        className={`bg-gray-200 p-2 sm:p-4 md:p-10 rounded w-full max-w-full sm:max-w-2xl md:max-w-4xl lg:max-w-6xl flex flex-col gap-0 transition-all duration-300 ${
          showSuccess ? "blur-sm pointer-events-none select-none" : ""
        }`}
        onSubmit={handleSubmit}
        noValidate
      >
        <h2 className="font-bold text-base sm:text-lg md:text-xl mb-2 sm:mb-3 md:mb-4">
          Customer Info
        </h2>
        <input
          type="text"
          placeholder="Name"
          className="w-full border border-gray-700 rounded mb-1 sm:mb-2 md:mb-1 px-3 py-2 bg-transparent cursor-text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && (
          <div className="text-red-500 text-xs mb-2">{errors.name}</div>
        )}
        <input
          type="email"
          placeholder="Email"
          className="w-full border border-gray-700 rounded mb-1 sm:mb-2 md:mb-1 px-3 py-2 bg-transparent cursor-text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && (
          <div className="text-red-500 text-xs mb-2">{errors.email}</div>
        )}
        <input
          type="tel"
          placeholder="Phone Number"
          className="w-full border border-gray-700 rounded mb-3 sm:mb-4 md:mb-1 px-3 py-2 bg-transparent cursor-text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        {errors.phone && (
          <div className="text-red-500 text-xs mb-2">{errors.phone}</div>
        )}

        <h2 className="font-bold text-base sm:text-lg md:text-lg mb-1 sm:mb-2 ">
          Product Type
        </h2>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 mb-3 sm:mb-4 md:mb-1">
          {["Sarees", "Shirts", "Dhothis"].map((type) => (
            <label key={type} className="flex items-center gap-1 font-medium">
              <input
                type="radio"
                name="productType"
                className="accent-black"
                checked={productType === type}
                onChange={() => setProductType(type)}
              />{" "}
              {type}
            </label>
          ))}
        </div>
        {errors.productType && (
          <div className="text-red-500 text-xs mb-2">{errors.productType}</div>
        )}

        <h2 className="font-bold text-base sm:text-lg md:text-lg mb-1 sm:mb-2">
          Customization Options
        </h2>
        <select
          className="w-full border border-gray-700 rounded mb-3 sm:mb-4 md:mb-1 px-3 py-2 bg-transparent cursor-pointer"
          value={customizationOption}
          onChange={(e) => setCustomizationOption(e.target.value)}
        >
          <option value="">Fabric Type</option>
          <option value="Stitching">Stitching</option>
          <option value="Size">Size</option>
        </select>
        {errors.customizationOption && (
          <div className="text-red-500 text-xs mb-2">
            {errors.customizationOption}
          </div>
        )}

        <h2 className="font-bold text-base sm:text-lg md:text-lg mb-1 sm:mb-2">
          Color Preferences
        </h2>
        <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6 mb-3 sm:mb-4 md:mb-1">
          <div className="flex flex-wrap gap-2 md:gap-3 items-center">
            {colorOptions.map((color) => (
              <button
                key={color}
                type="button"
                className={`w-7 h-7 md:w-8 md:h-8 rounded ${
                  color === "#fff" ? "border border-gray-700" : ""
                } ${selectedColor === color ? "ring-2 ring-black" : ""}`}
                style={{ backgroundColor: color }}
                aria-label={color}
                onClick={() => {
                  setSelectedColor(color);
                  setCustomColorActive(false);
                }}
              >
                {selectedColor === color && (
                  <span className="block w-full h-full border-2 border-black rounded"></span>
                )}
              </button>
            ))}
            {/* Custom color button */}
            <button
              type="button"
              className={`w-7 h-7 md:w-8 md:h-8 rounded border border-gray-700 flex items-center justify-center bg-white ${
                customColorActive ? "ring-2 ring-black" : ""
              }`}
              aria-label="Custom color"
              onClick={() => {
                setCustomColorActive(true);
                setSelectedColor(customColor);
              }}
            >
              <span className="text-xs font-bold">+</span>
            </button>
            {/* Color picker input, shown only if custom color is active */}
            {customColorActive && (
              <input
                type="color"
                value={customColor}
                onChange={(e) => {
                  setCustomColor(e.target.value);
                  setSelectedColor(e.target.value);
                }}
                className="ml-2 w-8 h-8 border-none cursor-pointer"
                aria-label="Pick custom color"
              />
            )}
          </div>
          <div className="w-full max-w-xs sm:max-w-sm md:w-80 mx-auto md:mx-0 flex justify-center">
            <label
              htmlFor="colorImage"
              className="block cursor-pointer border border-gray-700 rounded flex flex-col items-center justify-center py-4 px-4 sm:px-8 w-full hover:bg-gray-100 transition"
            >
              <span className="font-bold mb-2">
                Upload color reference images (at least 3)
              </span>
              <svg
                className="w-7 h-7 text-black"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M12 16V4m0 0l-4 4m4-4l4 4" />
                <rect x="4" y="16" width="16" height="4" rx="2" />
              </svg>
              <input
                id="colorImage"
                type="file"
                accept="image/*"
                className="hidden"
                multiple
                onChange={(e) => {
                  const files = Array.from(e.target.files || []).slice(0, 3);
                  setColorImageFiles(files);
                  setColorImagePreviews(
                    files.map((file) => URL.createObjectURL(file))
                  );
                }}
              />
            </label>
            {errors.colorImage && (
              <div className="text-red-500 text-xs mt-2 text-center">
                {errors.colorImage}
              </div>
            )}
            {colorImagePreviews.length > 0 && (
              <div className="flex gap-2 mt-2">
                {colorImagePreviews.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={`Color Reference Preview ${idx + 1}`}
                    className="w-24 h-24 object-cover rounded border"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
        {errors.selectedColor && (
          <div className="text-red-500 text-xs mb-2">
            {errors.selectedColor}
          </div>
        )}

        <h2 className="font-bold text-base sm:text-lg md:text-lg mb-1 sm:mb-2">
          Style/ Pattern Preferences
        </h2>
        <select
          className="w-full border border-gray-700 rounded mb-3 sm:mb-4 md:mb-1 px-3 py-2 bg-transparent cursor-pointer"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
        >
          <option value="">Select Pattern</option>
          <option value="Floral">Floral</option>
          <option value="Geometric">Geometric</option>
          <option value="Abstract">Abstract</option>
        </select>
        {errors.pattern && (
          <div className="text-red-500 text-xs mb-2">{errors.pattern}</div>
        )}
        <div className="flex justify-center mb-6">
          <label
            htmlFor="sampleImage"
            className="block cursor-pointer border border-gray-700 rounded flex flex-col items-center justify-center py-4 px-4 sm:px-8 w-full max-w-xs sm:max-w-sm md:w-80 hover:bg-gray-100 transition"
          >
            <span className="font-bold mb-2">
              Upload Sample Images/ Designs (at least 3)
            </span>
            <svg
              className="w-6 h-6 md:w-7 md:h-7 text-black"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M12 16V4m0 0l-4 4m4-4l4 4" />
              <rect x="4" y="16" width="16" height="4" rx="2" />
            </svg>
            <input
              id="sampleImage"
              type="file"
              accept="image/*"
              className="hidden"
              multiple
              onChange={(e) => {
                const files = Array.from(e.target.files || []).slice(0, 3);
                setSampleImageFiles(files);
                setSampleImagePreviews(
                  files.map((file) => URL.createObjectURL(file))
                );
              }}
            />
          </label>
          {errors.sampleImage && (
            <div className="text-red-500 text-xs mt-2 text-center">
              {errors.sampleImage}
            </div>
          )}
          {sampleImagePreviews.length > 0 && (
            <div className="flex gap-2 mt-2">
              {sampleImagePreviews.map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt={`Sample Design Preview ${idx + 1}`}
                  className="w-24 h-24 object-cover rounded border"
                />
              ))}
            </div>
          )}
        </div>

        <h2 className="font-bold text-base sm:text-lg md:text-lg mb-1 sm:mb-2">
          Size/ Measurement Options
        </h2>
        <div className="flex flex-col sm:flex-row flex-wrap gap-x-4 md:gap-x-8 gap-y-2 mb-3 sm:mb-4 md:mb-1">
          {sizeOptions.map((size) => (
            <label key={size} className="flex items-center gap-2 font-medium">
              <input
                type="radio"
                name="sizeOption"
                className="accent-black"
                checked={selectedSize === size}
                onChange={() => setSelectedSize(size)}
              />
              {size}
            </label>
          ))}
        </div>
        {errors.selectedSize && (
          <div className="text-red-500 text-xs mb-2">{errors.selectedSize}</div>
        )}
        <div className="flex justify-center mb-6">
          <label
            htmlFor="sizeChart"
            className="block cursor-pointer border border-gray-700 rounded flex flex-col items-center justify-center py-4 px-4 sm:px-8 w-full max-w-xs sm:max-w-sm md:w-80 hover:bg-gray-100 transition"
          >
            <span className="font-bold mb-2">
              Upload Size Charts (at least 3)
            </span>
            <svg
              className="w-6 h-6 md:w-7 md:h-7 text-black"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M12 16V4m0 0l-4 4m4-4l4 4" />
              <rect x="4" y="16" width="16" height="4" rx="2" />
            </svg>
            <input
              id="sizeChart"
              type="file"
              accept="image/*"
              className="hidden"
              multiple
              onChange={(e) => {
                const files = Array.from(e.target.files || []).slice(0, 3);
                setSizeChartFiles(files);
                setSizeChartPreviews(
                  files.map((file) => URL.createObjectURL(file))
                );
              }}
            />
          </label>
          {errors.sizeChart && (
            <div className="text-red-500 text-xs mt-2 text-center">
              {errors.sizeChart}
            </div>
          )}
          {sizeChartPreviews.length > 0 && (
            <div className="flex gap-2 mt-2">
              {sizeChartPreviews.map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt={`Size Chart Preview ${idx + 1}`}
                  className="w-24 h-24 object-cover rounded border"
                />
              ))}
            </div>
          )}
        </div>

        {/* Branding/ Labeling */}
        <h2 className="font-bold text-base sm:text-lg md:text-lg mb-1 sm:mb-2">
          Branding/ Labeling
        </h2>
        <label className="flex items-center gap-2 font-medium mb-3 sm:mb-4 md:mb-6">
          <input type="checkbox" className="accent-black" />
          Add your brand label?
        </label>

        {/* Quantity & Order Details */}
        <h2 className="font-bold text-base sm:text-lg md:text-lg mb-1 sm:mb-2">
          Quantity & Order Details
        </h2>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-1">
          <div className="flex-1">
            <input
              type="number"
              placeholder="Quantity Required"
              className="w-full border border-gray-700 rounded px-3 py-2 bg-transparent cursor-text"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
            {errors.quantity && (
              <div className="text-red-500 text-xs mt-1">{errors.quantity}</div>
            )}
          </div>
          <div className="flex-1">
            <input
              type="text"
              placeholder="MM/DD/YYYY"
              className="w-full border border-gray-700 rounded px-3 py-2 bg-transparent cursor-text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            {errors.date && (
              <div className="text-red-500 text-xs mt-1">{errors.date}</div>
            )}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-3 sm:mb-4 md:mb-4">
          <div className="flex-1 text-xs md:text-sm text-gray-700">
            Minimum order quantity: 100
          </div>
          <label className="flex items-center gap-2 font-medium flex-1">
            <input type="checkbox" className="accent-black" />
            Urgent Order?
          </label>
        </div>

        <h2 className="font-bold text-base sm:text-lg md:text-lg mb-1 sm:mb-2">
          Additional Instructions
        </h2>
        <textarea
          className="w-full border border-gray-700 rounded px-3 py-2 mb-3 sm:mb-4 md:mb-6 bg-transparent resize-none cursor-text"
          rows={4}
          placeholder="Describe any specific requirements or notes"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
        />
        {errors.instructions && (
          <div className="text-red-500 text-xs mb-2">{errors.instructions}</div>
        )}

        <button
          type="submit"
          className="w-full bg-[#06194A] text-white font-bold py-2 rounded mt-2 hover:bg-blue-900 transition text-base md:text-lg"
        >
          Submit
        </button>
      </form>
      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30 px-2">
          <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-10 flex flex-col items-center max-w-lg w-full mx-2 animate-fadeIn">
            <svg
              className="w-12 h-12 md:w-16 md:h-16 mb-4 md:mb-6"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="24" cy="24" r="24" fill="#22C55E" />
              <path
                d="M16 25.5L22 31.5L33 18.5"
                stroke="#fff"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="text-lg md:text-2xl font-bold text-center text-black mb-2">
              Your request has been received.
              <br />
              Our team will get back to you
              <br />
              within 24 hours.
            </div>
          </div>
        </div>
      )}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease;
        }
      `}</style>
    </div>
  );
};

export default CustomizeOrder;

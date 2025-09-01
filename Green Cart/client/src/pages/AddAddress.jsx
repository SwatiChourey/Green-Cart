import React, { useState } from "react";
import { assets } from "../assets/assets";

const InputField = ({
  type = "text",
  placeholder,
  name,
  handleChange,
  value,
}) => (
  <input
    className="w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-indigo-500 transition"
    type={type}
    name={name}
    placeholder={placeholder}
    value={value[name] || ""}
    onChange={handleChange}
    required
  />
);

const AddAddress = () => {
  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
    phone: "",
  });

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    console.log("Form Submitted:", address);
    // API call here
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress((prevAddress) => ({
      ...prevAddress,
      [name]: value,
    }));
  };

  return (
    <div className="mt-16 pb-16">
      <p className="text-2xl md:text-3xl text-gray-500">
        Add Shipping <span className="font-semibold text-primary">Address</span>
      </p>

      <div className="flex flex-col-reverse md:flex-row justify-between mt-10">
        <div className="flex-1 max-w-md">
          <form onSubmit={onSubmitHandler} className="space-y-4 mt-6 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <InputField
                placeholder="First Name"
                name="firstName"
                value={address}
                type="text"
                handleChange={handleChange}
              />
              <InputField
                placeholder="Last Name"
                name="lastName"
                value={address}
                type="text"
                handleChange={handleChange}
              />
            </div>

            <InputField
              placeholder="Email Address"
              name="email"
              type="email"
              value={address}
              handleChange={handleChange}
            />
            <InputField
              placeholder="Street"
              name="street"
              value={address}
              handleChange={handleChange}
              type="text"
            />
            <div className="grid grid-cols-2 gap-4">
              <InputField
                placeholder="City"
                name="city"
                value={address}
                handleChange={handleChange}
                type="text"
              />
              <InputField
                placeholder="State"
                name="state"
                value={address}
                handleChange={handleChange}
                type="text"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <InputField
                type="number"
                placeholder="Zip Code"
                name="pincode"
                value={address}
                handleChange={handleChange}
              />
              <InputField
                placeholder="Country"
                name="country"
                value={address}
                handleChange={handleChange}
                type="text"
              />
            </div>

            <InputField
              type="tel"
              placeholder="Phone Number"
              name="phone"
              value={address}
              handleChange={handleChange}
            />

            <button
              type="submit"
              className="w-full bg-primary text-white py-3 rounded hover:bg-primary-dull transition"
            >
              Save Address
            </button>
          </form>
        </div>

        <div className="md:mr-16 mb-16 md:mt-0">
          <img
            src={assets.add_address_iamge}
            alt="add address"
            className="w-64 mx-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default AddAddress;

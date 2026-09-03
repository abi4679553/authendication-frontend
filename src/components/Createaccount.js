import React, { useState } from "react";
import { User, Mail, Phone, Lock, RotateCcwKey, Sparkles, MoveRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Signup() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        contact: "",
        age: "",
        gender: "",
        address: "",
        city: "",
        state: "",
        role: "",
        password: "",
        confirmPassword: ""
    });

    const [errors, setErrors] = useState({});


    // Input change
    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });

        setErrors({
            ...errors,
            [name]: ""
        });
    };


    // Validation
    const validateForm = () => {

        const newErrors = {};


        // Name
        if (!form.name.trim()) {
            newErrors.name = "Full name is required";
        }
        else if (form.name.trim().length < 3) {
            newErrors.name = "Name must contain at least 3 characters";
        }


        // Email
        if (!form.email.trim()) {
            newErrors.email = "Email is required";
        }
        else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
        ) {
            newErrors.email = "Enter a valid email address";
        }


        // Contact
        if (!form.contact.trim()) {
            newErrors.contact = "Contact number is required";
        }
        else if (!/^[6-9]\d{9}$/.test(form.contact)) {
            newErrors.contact = "Enter a valid 10 digit phone number";
        }


        // Age
        if (!form.age) {
            newErrors.age = "Age is required";
        }
        else if (Number(form.age) < 1 || Number(form.age) > 100) {
            newErrors.age = "Enter a valid age";
        }


        // Gender
        if (!form.gender) {
            newErrors.gender = "Please select gender";
        }


        // Address
        if (!form.address.trim()) {
            newErrors.address = "Address is required";
        }


        // City
        if (!form.city.trim()) {
            newErrors.city = "City is required";
        }


        // State
        if (!form.state.trim()) {
            newErrors.state = "State is required";
        }



        if (!form.role.trim()) {
            newErrors.role = "Role is required";
        } else if (
            form.role !== "Admin" &&
            form.role !== "Staff" &&
            form.role !== "Student"
        ) {
            newErrors.role = "Please select a valid role";
        }


        // Password
        if (!form.password) {
            newErrors.password = "Password is required";
        }
        else if (form.password.length < 8) {
            newErrors.password =
                "Password must contain at least 8 characters";
        }


        // Confirm password
        if (!form.confirmPassword) {
            newErrors.confirmPassword =
                "Confirm password is required";
        }
        else if (form.password !== form.confirmPassword) {
            newErrors.confirmPassword =
                "Passwords do not match";
        }


        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };


    // Submit
    const handleSubmit = (e) => {

        e.preventDefault();

        if (!validateForm()) {
            return;
        }


        // Save all signup data temporarily
        localStorage.setItem(
            "signupData",
            JSON.stringify(form)
        );


        // Go to Send OTP page
        navigate("/send-otp");
    };


    return (

        <div className="min-h-screen flex items-center justify-center bg-blue-50 p-5">

            <form
                onSubmit={handleSubmit}
                className="bg-white w-full max-w-2xl p-8 rounded-2xl shadow-xl space-y-5"
            >

                {/* Logo */}

                <div className="flex justify-center">

                    <div className="flex items-center gap-3 bg-slate-300 px-4 py-3 rounded-lg font-bold">

                        <Sparkles size={22} />

                        <p>AuthPro</p>

                    </div>

                </div>


                {/* Heading */}

                <div className="text-center">

                    <h2 className="text-3xl font-bold text-gray-800">
                        Create Your Account
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Sign up to get started securely
                    </p>

                </div>


                {/* Name */}

                <div>

                    <div className="flex items-center gap-4">

                        <label className="w-40 font-medium">
                            Full Name :
                        </label>

                        <div className="relative flex-1">

                            <User
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="John Doe"
                                className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                    </div>

                    {errors.name && (
                        <p className="text-red-500 text-sm ml-44 mt-1">
                            {errors.name}
                        </p>
                    )}

                </div>


                {/* Email */}

                <div>

                    <div className="flex items-center gap-4">

                        <label className="w-40 font-medium">
                            Email Address :
                        </label>

                        <div className="relative flex-1">

                            <Mail
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="john@gmail.com"
                                className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                    </div>

                    {errors.email && (
                        <p className="text-red-500 text-sm ml-44 mt-1">
                            {errors.email}
                        </p>
                    )}

                </div>


                {/* Contact */}

                <div>

                    <div className="flex items-center gap-4">

                        <label className="w-40 font-medium">
                            Contact :
                        </label>

                        <div className="relative flex-1">

                            <Phone
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="tel"
                                name="contact"
                                value={form.contact}
                                onChange={handleChange}
                                maxLength="10"
                                placeholder="9876543210"
                                className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                    </div>

                    {errors.contact && (
                        <p className="text-red-500 text-sm ml-44 mt-1">
                            {errors.contact}
                        </p>
                    )}

                </div>


                {/* Age */}

                <div>

                    <div className="flex items-center gap-4">

                        <label className="w-40 font-medium">
                            Age :
                        </label>

                        <input
                            type="number"
                            name="age"
                            value={form.age}
                            onChange={handleChange}
                            placeholder="Enter your age"
                            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>

                    {errors.age && (
                        <p className="text-red-500 text-sm ml-44 mt-1">
                            {errors.age}
                        </p>
                    )}

                </div>


                {/* Gender */}

                <div>

                    <div className="flex items-center gap-4">

                        <label className="w-40 font-medium">
                            Gender :
                        </label>

                        <select
                            name="gender"
                            value={form.gender}
                            onChange={handleChange}
                            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                        >

                            <option value="">
                                Select Gender
                            </option>

                            <option value="Male">
                                Male
                            </option>

                            <option value="Female">
                                Female
                            </option>

                            <option value="Other">
                                Other
                            </option>

                        </select>

                    </div>

                    {errors.gender && (
                        <p className="text-red-500 text-sm ml-44 mt-1">
                            {errors.gender}
                        </p>
                    )}

                </div>


                {/* Address */}

                <div>

                    <div className="flex items-start gap-4">

                        <label className="w-40 font-medium pt-2">
                            Address :
                        </label>

                        <textarea
                            name="address"
                            value={form.address}
                            onChange={handleChange}
                            placeholder="Enter your address"
                            rows="3"
                            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>

                    {errors.address && (
                        <p className="text-red-500 text-sm ml-44 mt-1">
                            {errors.address}
                        </p>
                    )}

                </div>


                {/* City */}

                <div>

                    <div className="flex items-center gap-4">

                        <label className="w-40 font-medium">
                            City :
                        </label>

                        <input
                            type="text"
                            name="city"
                            value={form.city}
                            onChange={handleChange}
                            placeholder="Enter your city"
                            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>

                    {errors.city && (
                        <p className="text-red-500 text-sm ml-44 mt-1">
                            {errors.city}
                        </p>
                    )}

                </div>


                {/* State */}

                <div>

                    <div className="flex items-center gap-4">

                        <label className="w-40 font-medium">
                            State :
                        </label>

                        <input
                            type="text"
                            name="state"
                            value={form.state}
                            onChange={handleChange}
                            placeholder="Enter your state"
                            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>

                    {errors.state && (
                        <p className="text-red-500 text-sm ml-44 mt-1">
                            {errors.state}
                        </p>
                    )}

                </div>

                <div className="flex">
                    <label className="block text-gray-700 font-medium mb-2">
                        Role :
                    </label>

                    <Lock
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <select
                        value={form.role}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                role: e.target.value
                            })
                        }
                        className="w-60 ml-36  px-4 py-3 border border-gray-300 rounded-lg
        outline-none "
                    >
                        <option value="">Select Role</option>
                        <option value="Student">Student</option>
                        <option value="Staff">Staff</option>
                        <option value="Admin">Admin</option>
                    </select>

                    {errors.role && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.role}
                        </p>
                    )}
                </div>


                {/* Password */}

                <div>

                    <div className="flex items-center gap-4">

                        <label className="w-40 font-medium">
                            Password :
                        </label>

                        <div className="relative flex-1">

                            <Lock
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="password"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                placeholder="Enter password"
                                className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                    </div>

                    {errors.password && (
                        <p className="text-red-500 text-sm ml-44 mt-1">
                            {errors.password}
                        </p>
                    )}

                </div>


                {/* Confirm Password */}

                <div>

                    <div className="flex items-center gap-4">

                        <label className="w-40 font-medium">
                            Confirm Password :
                        </label>

                        <div className="relative flex-1">

                            <RotateCcwKey
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="password"
                                name="confirmPassword"
                                value={form.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm password"
                                className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                    </div>

                    {errors.confirmPassword && (
                        <p className="text-red-500 text-sm ml-44 mt-1">
                            {errors.confirmPassword}
                        </p>
                    )}

                </div>


                {/* Terms */}

                <div className="flex items-center gap-2">

                    <input
                        type="checkbox"
                        required
                        className="w-4 h-4"
                    />

                    <p className="text-sm text-gray-600">
                        I agree to the{" "}
                        <span className="text-blue-600">
                            terms & conditions
                        </span>{" "}
                        and{" "}
                        <span className="text-blue-600">
                            privacy policy
                        </span>
                    </p>

                </div>


                {/* Create Account */}

                <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl font-semibold transition"
                >
                    Create Account

                    <MoveRight size={20} />

                </button>

            </form>

        </div>
    );
}

export default Signup;
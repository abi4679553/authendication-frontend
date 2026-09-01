import React from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {

    const navigate = useNavigate();
    return (
        <header className="w-full px-10 py-5 flex items-center justify-between shadow ">

            <p className="text-2xl font-bold hover:text-blue-400 text-blue-700">🎀AuthPro</p>

            <div className="flex items-center gap-8">
                <p className="cursor-pointer  hover:text-blue-400 text-blue-600">Home</p>
                <p className="cursor-pointer  hover:text-blue-400 text-blue-600">About</p>
                <p className="cursor-pointer  hover:text-blue-400 text-blue-600">Contact</p>
                <button onClick={() => navigate("/Login")}
                    className="cursor-pointer bg-red-700 text-white px-3 py-2 rounded-lg ">Login</button>
                <button onClick={() => navigate("/create-account")}
                    className="px-5 py-2 bg-blue-500 text-white rounded-lg cursor-pointer">Create Account</button>
            </div>

        </header>
    );
};

export default Header;
// Login.jsx
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Login() {
    const navigate = useNavigate();
    const [showLogin, setShowLogin] = useState(false);
    const [text, setText] = useState("Welcome to Healthbook");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");
    
    useEffect(() => {
        let index = 0;
        const words = ["Welcome to Healthbook", "Your Health, Our Priority"];
        const interval = setInterval(() => {
            setText(words[index]);
            index = (index + 1) % words.length;
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username && password) {
            if (role === 'doctor') {
                navigate('/HospitalDashboard');
            } else {
                navigate('/ChatBot');
            }
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#D6FFEC] to-[#C2F9FF]">
            {!showLogin ? (
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-[#086972] mb-6">
                        {text}
                    </h2>
                    <div className="flex space-x-6">
                        <div 
                            className="bg-[#17b978] hover:bg-[#086972] text-white font-medium py-4 px-6 rounded-lg cursor-pointer" 
                            onClick={() => {
                                setRole('patient');
                                setShowLogin(true);
                            }}
                        >
                            Login as Patient
                        </div>
                        <div 
                            className="bg-[#17b978] hover:bg-[#086972] text-white font-medium py-4 px-6 rounded-lg cursor-pointer" 
                            onClick={() => {
                                setRole('doctor');
                                setShowLogin(true);
                            }}
                        >
                            Login as Doctor/Hospital
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bg-white/60 backdrop-blur-lg p-8 rounded-xl shadow-lg w-full max-w-md">
                    <div className="text-center mb-6">
                        <h3 className="text-xl font-semibold text-[#071a52]">Sign in</h3>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-[#086972]">Username</label>
                            <input 
                                type="text" 
                                id="name" 
                                name="username" 
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#17b978]/50" 
                            />
                        </div>
                        
                        <div>
                            <label htmlFor="password" className="block text-[#086972]">Password</label>
                            <input 
                                type="password" 
                                id="password" 
                                name="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#17b978]/50" 
                            />
                        </div>
                        
                        <button 
                            type="submit" 
                            className="w-full bg-[#17b978] hover:bg-[#086972] text-white font-medium py-2 rounded-lg transition-all"
                        >
                            Log in
                        </button>
                    </form>
                    
                    <div className="text-center mt-4">
                        <button 
                            onClick={() => setShowLogin(false)} 
                            className="text-[#086972] hover:text-[#17b978]"
                        >
                            Back to Home
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Login;
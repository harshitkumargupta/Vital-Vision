
import React, { useState } from 'react';
import { MessageCircle, CheckCircle, XCircle } from 'lucide-react';

const HospitalDashboard = () => {
  const [requests, setRequests] = useState([
    {
      id: 1,
      patientName: "John Doe",
      age: 45,
      condition: "Chest pain and shortness of breath",
      status: "pending",
      timestamp: new Date().toLocaleString(),
    },
    {
      id: 2,
      patientName: "Jane Smith",
      age: 32,
      condition: "Severe headache and dizziness",
      status: "pending",
      timestamp: new Date().toLocaleString(),
    }
  ]);

  const handleRequest = (id, status) => {
    setRequests(requests.map(request => 
      request.id === id ? { ...request, status } : request
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#D6FFEC] to-[#C2F9FF]">
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-[#086972] mb-6">Hospital Dashboard</h1>
        
        <div className="grid gap-4">
          {requests.map((request) => (
            <div 
              key={request.id} 
              className="bg-white/80 backdrop-blur-xl rounded-xl p-4 shadow-lg"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg">{request.patientName}</h3>
                  <p className="text-gray-600">Age: {request.age}</p>
                  <p className="text-gray-700 mt-2">{request.condition}</p>
                  <p className="text-sm text-gray-500 mt-1">Requested at: {request.timestamp}</p>
                </div>
                <div className="flex gap-2">
                  {request.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleRequest(request.id, 'accepted')}
                        className="bg-green-500 text-white p-2 rounded-lg hover:bg-green-600 transition-colors"
                      >
                        <CheckCircle className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleRequest(request.id, 'rejected')}
                        className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition-colors"
                      >
                        <XCircle className="w-5 h-5" />
                      </button>
                    </>
                  )}
                  {request.status === 'accepted' && (
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">
                      Accepted
                    </span>
                  )}
                  {request.status === 'rejected' && (
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full">
                      Rejected
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HospitalDashboard;

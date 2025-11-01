import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

const Register = ({ token }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const editingData = location.state?.editData;
    const editingId = location.state?.editId;

    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
        dateOfBirth: '',   // ✅ fixed dob → dateOfBirth
        description: ''
    });

    const [error, setError] = useState('');

    useEffect(() => {
        if (editingData) {
            setForm(editingData);
        }
    }, [editingData]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        if (error) setError('');
    };

    // calculate age
    const calculateAge = (dob) => {
        const today = new Date();
        const birthDate = new Date(dob);
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const age = calculateAge(form.dateOfBirth);
        if (age < 18 || age > 70) {
            setError('Age must be between 18 and 70 years.');
            return;
        }

        try {
            if (editingId) {
                // update user
                await axios.put(`http://localhost:5000/api/users/${editingId}`, form, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            } else {
                // create new user ✅ fixed endpoint
                await axios.post("http://localhost:5000/api/users", form, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }
            navigate("/post");
        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 flex items-center justify-center px-4">
            <form onSubmit={handleSubmit} className="max-w-xl w-full bg-white p-8 rounded-2xl shadow-lg">
                <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">
                    {editingData ? 'Edit Submission' : 'Register'}
                </h2>

                {['firstName', 'lastName', 'email', 'dateOfBirth', 'description'].map((field) => (
                    <div className="mb-4" key={field}>
                        <label className="block text-gray-700 mb-1 capitalize">
                            {field.replace(/([A-Z])/g, ' $1')}
                        </label>
                        {field === 'description' ? (
                            <textarea
                                name={field}
                                value={form[field]}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                rows="3"
                                required
                            />
                        ) : (
                            <input
                                type={field === 'dateOfBirth' ? 'date' : field === 'email' ? 'email' : 'text'}
                                name={field}
                                value={form[field]}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        )}
                    </div>
                ))}

                {error && <p className="text-red-600 mb-4 text-center font-semibold">{error}</p>}

                <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded hover:from-blue-700 hover:to-purple-700 transition">
                    {editingData ? 'Update' : 'Submit'}
                </button>
            </form>
        </div>
    );
};

export default Register;

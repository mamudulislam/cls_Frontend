import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Post = ({ token }) => {
    const navigate = useNavigate();
    const [submissions, setSubmissions] = useState([]);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        if (!token) return; // prevent request without token
        const res = await axios.get("http://localhost:5000/api/users", {
            headers: { Authorization: `Bearer ${token}` }
        });
        setSubmissions(res.data);
    };


    const handleDelete = async (id) => {
        await axios.delete(`http://localhost:5000/api/users/${id}`, {
            headers: { Authorization: `Bearer ${token}` }  // ✅ send token
        });
        fetchUsers();
    };

    const handleEdit = (id, data) => {
        navigate("/", { state: { editData: data, editId: id } });
    };

    if (submissions.length === 0) {
        return <div className="text-center mt-10 text-red-500 font-semibold">No submissions found. Please fill out the form first.</div>;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 py-10 px-4">
            <h2 className="text-4xl font-extrabold text-center text-purple-700 mb-10">🎉 All Submissions</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {submissions.map((data) => (
                    <div key={data._id} className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-purple-500">
                        <div className="flex justify-between items-center mb-2">
                            <div className="text-lg font-semibold text-blue-800 flex items-center gap-2">
                                👤 {data.firstName} {data.lastName}
                            </div>
                            <div className="text-sm text-gray-600 flex items-center gap-1">
                                📅 {new Date(data.dateOfBirth).toLocaleDateString()} {/* ✅ fixed */}
                            </div>
                        </div>
                        <div className="text-sm text-gray-700 mb-3 flex items-center gap-2">✉️ {data.email}</div>
                        <div className="text-gray-600 whitespace-pre-wrap text-sm">📝 {data.description}</div>

                        <div className="flex justify-end gap-4 mt-4">
                            <button onClick={() => handleEdit(data._id, data)} className="bg-yellow-400 text-white px-4 py-1 rounded hover:bg-yellow-500 transition">✏️ Edit</button>
                            <button onClick={() => handleDelete(data._id)} className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition">🗑️ Delete</button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="text-center mt-12">
                <button onClick={() => navigate("/")} className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all">🔙 Go Back</button>
            </div>
        </div>
    );
};

export default Post;

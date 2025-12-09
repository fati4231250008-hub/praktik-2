import React from 'react';
import './App.css';

function App() {
    // Data student
    const student = {
        name: "Nama Mahasiswa",
        nim: "12345678",
        major: "Teknik Informatika"
    };

    const courses = ["Pemrograman React", "Algoritma", "Basis Data"];

    // Function untuk mendapatkan waktu saat ini
    const getCurrentTime = () => {
        return new Date().toLocaleTimeString();
    };

    return (
        <div className="app">
            {/* Display static data */}
            <h1>Belajar JSX di React</h1>

            {/* Display student info */}
            <div className="student-info">
                <h2>Informasi Mahasiswa</h2>
                <p>Nama: {student.name}</p>
                <p>NIM: {student.nim}</p>
                <p>Jurusan: {student.major}</p>
            </div>

            {/* Display array of courses */}
            <div className="courses">
                <h2>Daftar Mata Kuliah</h2>
                <ul>
                    {courses.map((course, index) => (
                        <li key={index}>{course}</li>
                    ))}
                </ul>
            </div>

            {/* Display function result */}
            <div className="time">
                <p>Waktu saat ini: {getCurrentTime()}</p>
            </div>

            {/* Conditional rendering */}
            <div className="status">
                <p>Status: {courses.length > 2 ? "Aktif" : "Tidak aktif"}</p>
            </div>
        </div>
    );
}

export default App;
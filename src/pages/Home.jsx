// src/pages/Home.jsx
import React, { useState } from 'react';
import { trains } from '../data/trains';
import TrainList from '../components/TrainList';

export default function Home() {
    const [searchTerm, setSearchTerm] = useState('');

    // Логіка фільтрації
    const filteredTrains = trains.filter(train => {
        const search = searchTerm.toLowerCase();
        return (
            train.number.toLowerCase().includes(search) ||
            train.from.toLowerCase().includes(search) ||
            train.to.toLowerCase().includes(search)
        );
    });

    return (
        <div className="container">
            <header className="main-header">
                <h1>Укрзалізниця | Моделювання Бронювання</h1>
            </header>

            <section className="search-section">
                <div className="search-box">
                    <label htmlFor="search">Куди їдемо?</label>
                    <input
                        id="search"
                        type="text"
                        placeholder="Введіть місто відправлення, прибуття або номер потяга..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {searchTerm && (
                        <button className="clear-btn" onClick={() => setSearchTerm('')}>✕</button>
                    )}
                </div>
            </section>

            <main className="results-section">
                <h2>Доступні рейси ({filteredTrains.length})</h2>
                <TrainList trainsList={filteredTrains} />
            </main>
        </div>
    );
}
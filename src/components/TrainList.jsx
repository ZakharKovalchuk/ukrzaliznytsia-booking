// src/components/TrainList.jsx
import React from 'react';
import TrainCard from './TrainCard';

export default function TrainList({ trainsList }) {
    if (trainsList.length === 0) {
        return (
            <div className="no-results">
                <p>На жаль, потягів за вашим запитом не знайдено. Спробуйте змінити місто або номер.</p>
            </div>
        );
    }

    return (
        <div className="train-list">
            {trainsList.map(train => (
                <TrainCard key={train.id} train={train} />
            ))}
        </div>
    );
}
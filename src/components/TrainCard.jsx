// src/components/TrainCard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function TrainCard({ train }) {
    const navigate = useNavigate();

    return (
        <div className="train-card">
            <div className="train-card-header">
                <span className="train-number">Потяг № {train.number}</span>
                <span className="train-type">{train.type}</span>
            </div>

            <div className="train-route-info">
                <div className="route-point">
                    <div className="time">{train.departureTime}</div>
                    <div className="city">{train.from}</div>
                </div>

                <div className="route-duration">
                    <span>{train.duration}</span>
                    <div className="arrow-line"></div>
                </div>

                <div className="route-point text-right">
                    <div className="time">{train.arrivalTime}</div>
                    <div className="city">{train.to}</div>
                </div>
            </div>

            <div className="train-card-footer">
                <div className="train-price">
                    від <span className="price-value">{train.price} ₴</span>
                </div>
                <button
                    className="book-btn"
                    onClick={() => navigate(`/booking/${train.id}`)}
                >
                    Вибрати місця
                </button>
            </div>
        </div>
    );
}
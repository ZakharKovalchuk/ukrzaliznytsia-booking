import React, { useState, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { trains } from '../data/trains';
import { BookingContext } from '../context/BookingContext';
import WagonSelector from '../components/WagonSelector';
import SeatMap from '../components/SeatMap';
import BookingForm from '../components/BookingForm';
import { toast } from 'react-toastify';

export default function Booking() {
    const { trainId } = useParams();
    const navigate = useNavigate();
    const { getSeats, bookSeats } = useContext(BookingContext);

    const [activeWagon, setActiveWagon] = useState(1);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const currentTrain = trains.find(t => t.id === trainId);

    if (!currentTrain) {
        return <div className="container"><h3>Потяг не знайдено</h3><Link to="/">Назад</Link></div>;
    }

    const seats = getSeats(trainId, activeWagon);

    const handleSeatClick = (seatId) => {
        setSelectedSeats(prev =>
            prev.includes(seatId) ? prev.filter(id => id !== seatId) : [...prev, seatId]
        );
    };

    const handleWagonChange = (wagonNum) => {
        setActiveWagon(wagonNum);
        setSelectedSeats([]); // скидаємо вибрані місця при переході в інший вагон
    };

    const handleBookingSubmit = async (passengerData) => {
        setIsSubmitting(true);
        const result = await bookSeats(trainId, activeWagon, selectedSeats, passengerData);
        setIsSubmitting(false);

        if (result.success) {
            toast.success(`🎉 Квитки успішно заброньовано! Місця: ${selectedSeats.join(', ')} (Вагон №${activeWagon})`);
            setSelectedSeats([]);
            // Перенаправляємо на головну сторінку через 3 секунди
            setTimeout(() => navigate('/'), 3500);
        }
    };

    return (
        <div className="container">
            <div className="booking-page-header">
                <Link to="/" className="back-link">← До списку рейсів</Link>
                <h2>Бронювання квитків на потяг №{currentTrain.number}</h2>
                <p className="route-title">{currentTrain.from} → {currentTrain.to} | {currentTrain.departureTime}</p>
            </div>

            <div className="booking-layout">
                <div className="booking-interactive-zone">
                    <WagonSelector activeWagon={activeWagon} setActiveWagon={handleWagonChange} />
                    <SeatMap seats={seats} selectedSeats={selectedSeats} onSeatClick={handleSeatClick} />
                </div>

                <div className="booking-sidebar">
                    <BookingForm selectedSeats={selectedSeats} onSubmit={handleBookingSubmit} isSubmitting={isSubmitting} />
                </div>
            </div>
        </div>
    );
}
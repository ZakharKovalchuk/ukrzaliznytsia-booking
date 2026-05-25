import React from 'react';

export default function SeatMap({ seats, selectedSeats, onSeatClick }) {
    // Припустимо, твоє ім'я, яке ти вводиш. 
    // Або ми можемо вважати "своїми" ті місця, де ім'я пасажира НЕ "Іван Іванов (системне)"

    return (
        <div className="seat-map-container">
            <h4>Схема місць вагона</h4>

            <div className="legend">
                <div className="legend-item"><span className="box free"></span> Вільне (Зелене)</div>
                <div className="legend-item"><span className="box selected"></span> Ваше заброньоване / Обране (Синє)</div>
                <div className="legend-item"><span className="box booked"></span> Зайняте іншими (Червоне)</div>
            </div>

            <div className="grid-wagon">
                <div className="wagon-corridor-top">НЕДІЛИМА ЧАСТИНА ВАГОНУ</div>
                <div className="seats-grid">
                    {seats.map(seat => {
                        const isBooked = seat.booked;
                        const isSelected = selectedSeats.includes(seat.id);

                        // Перевіряємо, чи це місце заброньоване саме нами (наприклад, ім'я не системне)
                        const isMyBooking = isBooked && seat.passengerName && !seat.passengerName.includes('(системне)');

                        let seatClass = 'seat free';

                        if (isSelected || isMyBooking) {
                            // Якщо місце обране зараз АБО вже заброньоване нами раніше — воно буде СИНІМ
                            seatClass = 'seat selected';
                        } else if (isBooked) {
                            // Якщо заброньовано кимось іншим — ЧЕРВОНЕ
                            seatClass = 'seat booked';
                        }

                        const tooltipText = isBooked
                            ? `Місце №${seat.id} (Заброньовано: ${seat.passengerName || 'Невідомо'})`
                            : `Місце №${seat.id} (Вільне)`;

                        return (
                            <button
                                key={seat.id}
                                type="button"
                                className={seatClass}
                                // Вимикаємо кнопку тільки якщо вона зайнята ІНШИМИ пасажирами
                                disabled={isBooked && !isMyBooking}
                                onClick={() => onSeatClick(seat.id)}
                                title={tooltipText}
                            >
                                {seat.id}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
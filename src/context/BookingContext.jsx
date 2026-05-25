import React, { createContext, useState, useEffect } from 'react';
import { trains } from '../data/trains';

export const BookingContext = createContext();

export function BookingProvider({ children }) {
    const [db, setDb] = useState(() => {
        const saved = localStorage.getItem('uz_bookings');
        if (saved) return JSON.parse(saved);

        const initialDb = {};
        trains.forEach(train => {
            // Спочатку всі місця вільні (passenger = null)
            // Для демонстрації заповнимо кілька місць фейковими пасажирами
            const generateSeats = (bookedIds) =>
                Array.from({ length: 32 }, (_, i) => {
                    const id = i + 1;
                    const isBooked = bookedIds.includes(id);
                    return {
                        id,
                        booked: isBooked,
                        passengerName: isBooked ? "Іван Іванов (системне)" : null
                    };
                });

            initialDb[train.id] = {
                1: generateSeats([3, 7, 12, 24]),
                2: generateSeats([5, 6, 18]),
                3: generateSeats([1, 2, 31, 32])
            };
        });
        return initialDb;
    });

    useEffect(() => {
        localStorage.setItem('uz_bookings', JSON.stringify(db));
    }, [db]);

    const getSeats = (trainId, wagonNum) => {
        return db[trainId]?.[wagonNum] || [];
    };

    // Тут ми приймаємо passengerData з форми і записуємо ім'я в місце
    const bookSeats = (trainId, wagonNum, seatIds, passengerData) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                setDb(prev => {
                    const updatedWagon = prev[trainId][wagonNum].map(seat => {
                        if (seatIds.includes(seat.id)) {
                            return {
                                ...seat,
                                booked: true,
                                passengerName: passengerData.name // 👈 ось тут береться ім'я з поля форми
                            };
                        }
                        return seat;
                    });

                    return {
                        ...prev,
                        [trainId]: {
                            ...prev[trainId],
                            [wagonNum]: updatedWagon
                        }
                    };
                });
                resolve({ success: true });
            }, 600);
        });
    };

    return (
        <BookingContext.Provider value={{ getSeats, bookSeats }}>
            {children}
        </BookingContext.Provider>
    );
}
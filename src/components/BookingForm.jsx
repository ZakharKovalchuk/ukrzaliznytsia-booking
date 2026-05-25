import React, { useState } from 'react';

export default function BookingForm({ selectedSeats, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = "Введіть ім'я та прізвище";
        if (!formData.phone.trim() || formData.phone.length < 10) newErrors.phone = "Введіть коректний номер телефону";
        if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = "Некоректний формат Email";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onSubmit(formData);
        }
    };

    return (
        <form className="booking-form" onSubmit={handleSubmit}>
            <h4>Дані пасажира</h4>

            <div className="form-group">
                <label>Прізвище та ім'я</label>
                <input
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Петренко Петро"
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-group">
                <label>Телефон</label>
                <input
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="0971234567"
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>

            <div className="form-group">
                <label>Email</label>
                <input
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="petro@example.com"
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="selected-summary">
                Обрано місць: <strong>{selectedSeats.length}</strong> {selectedSeats.length > 0 && `(${selectedSeats.join(', ')})`}
            </div>

            <button
                type="submit"
                className="submit-booking-btn"
                disabled={selectedSeats.length === 0 || isSubmitting}
            >
                {isSubmitting ? 'Оформлення...' : 'Підтвердити бронювання'}
            </button>
        </form>
    );
}
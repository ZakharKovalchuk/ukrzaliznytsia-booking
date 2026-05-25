import React from 'react';

export default function WagonSelector({ activeWagon, setActiveWagon }) {
    const wagons = [
        { num: 1, type: 'Купе (К)' },
        { num: 2, type: 'Плацкарт (П)' },
        { num: 3, type: 'Люкс (Л)' }
    ];

    return (
        <div className="wagon-selector">
            <h4>Виберіть вагон:</h4>
            <div className="wagon-buttons">
                {wagons.map(wagon => (
                    <button
                        key={wagon.num}
                        type="button"
                        className={`wagon-btn ${activeWagon === wagon.num ? 'active' : ''}`}
                        onClick={() => setActiveWagon(wagon.num)}
                    >
                        Вагон №{wagon.num} <br />
                        <small>{wagon.type}</small>
                    </button>
                ))}
            </div>
        </div>
    );
}
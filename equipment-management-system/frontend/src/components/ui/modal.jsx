import React from 'react';

export function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-4 rounded shadow-lg">
        <button className="float-right" onClick={onClose}>X</button>
        {children}
      </div>
    </div>
  );
}

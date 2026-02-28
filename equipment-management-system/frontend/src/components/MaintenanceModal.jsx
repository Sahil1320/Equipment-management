import React, { useState, useEffect } from 'react';
import { Modal } from "@/components/ui/modal"; // assume shadcn provides modal
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import api from '../services/api';

export default function MaintenanceModal({ isOpen, onClose, history, equipmentId, onUpdate }) {
  const [form, setForm] = useState({ maintenanceDate: '', notes: '', performedBy: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm({ maintenanceDate: '', notes: '', performedBy: '' });
    setErrors({});
  }, [equipmentId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.maintenanceDate) errs.maintenanceDate = 'Date required';
    if (!form.performedBy) errs.performedBy = 'Name required';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    api.post('/maintenance', {
      equipment: { id: equipmentId },
      maintenanceDate: form.maintenanceDate,
      notes: form.notes,
      performedBy: form.performedBy
    }).then(() => {
      onUpdate();
    });
  };

  if (!isOpen) return null;
  return (
    <Modal onClose={onClose}>
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-4">Maintenance History</h2>
        <ul className="mb-6 space-y-2">
          {history.map(h => (
            <li key={h.id} className="text-sm">
              <span className="font-medium">{h.maintenanceDate}</span> - {h.notes} <em className="text-gray-500">(by {h.performedBy})</em>
            </li>
          ))}
        </ul>
        <h3 className="text-lg font-medium mb-2">Add Maintenance</h3>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Date</label>
            <Input
              name="maintenanceDate"
              type="date"
              value={form.maintenanceDate}
              onChange={handleChange}
              className="w-full mt-1"
            />
            {errors.maintenanceDate && <div className="text-red-500 text-sm mt-1">{errors.maintenanceDate}</div>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Performed By</label>
            <Input
              name="performedBy"
              value={form.performedBy}
              onChange={handleChange}
              placeholder="Performed By"
              className="w-full mt-1"
            />
            {errors.performedBy && <div className="text-red-500 text-sm mt-1">{errors.performedBy}</div>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Notes</label>
            <Input
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Notes"
              className="w-full mt-1"
            />
          </div>
          <Button type="submit" className="w-full">Add Record</Button>
        </form>
        <Button variant="ghost" onClick={onClose} className="mt-4 w-full">Close</Button>
      </div>
    </Modal>
  );
}

import React from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";

export default function EquipmentForm({ mode, initialData = {}, onSubmit, types = [] }) {
  const [form, setForm] = React.useState({
    name: initialData.name || '',
    type: initialData.type ? initialData.type.id : '',
    status: initialData.status || 'Inactive',
    lastCleanedDate: initialData.lastCleanedDate || ''
  });
  const [errors, setErrors] = React.useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name) errs.name = 'Name required';
    if (!form.type) errs.type = 'Type required';
    if (!form.status) errs.status = 'Status required';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    onSubmit(form);
  };

  return (
    <form onSubmit={submit} className="space-y-4 bg-white p-6 rounded-lg shadow-md">
      <div>
        <label className="block text-sm font-medium text-gray-700">Name</label>
        <Input name="name" value={form.name} onChange={handleChange} className="w-full mt-1" placeholder="Name" />
        {errors.name && <div className="text-red-500 text-sm mt-1">{errors.name}</div>}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Type</label>
        <Select name="type" value={form.type} onChange={handleChange} className="w-full mt-1">
          <option value="">Select Type</option>
          {types.map(t => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </Select>
        {errors.type && <div className="text-red-500 text-sm mt-1">{errors.type}</div>}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Status</label>
        <Select name="status" value={form.status} onChange={handleChange} className="w-full mt-1">
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
          <option value="Under Maintenance">Under Maintenance</option>
        </Select>
        {errors.status && <div className="text-red-500 text-sm mt-1">{errors.status}</div>}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Last Cleaned</label>
        <Input
          name="lastCleanedDate"
          type="date"
          value={form.lastCleanedDate}
          onChange={handleChange}
          className="w-full mt-1"
        />
      </div>
      <Button type="submit" className="mt-4 w-full">{mode === 'add' ? 'Add Equipment' : 'Update Equipment'}</Button>
    </form>
  );
}

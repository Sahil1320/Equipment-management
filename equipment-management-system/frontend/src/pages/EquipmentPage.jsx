import React, { useEffect, useState } from 'react';
import api from '../services/api';
import EquipmentTable from '../components/EquipmentTable';
import EquipmentForm from '../components/EquipmentForm';
import MaintenanceModal from '../components/MaintenanceModal';

export default function EquipmentPage() {
  const [equipment, setEquipment] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [history, setHistory] = useState([]);
  const [types, setTypes] = useState([]); // ensure array by default
  const [error, setError] = useState(null);
  const [currentEquipId, setCurrentEquipId] = useState(null);

  const load = () => {
    api.get('/equipment')
      .then(res => {
        if (Array.isArray(res.data)) {
          setEquipment(res.data);
        } else {
          console.warn('Unexpected equipment response', res.data);
          setEquipment([]);
        }
      })
      .catch(err => {
        console.error('Failed to load equipment', err);
        setEquipment([]);
      });
  };

  useEffect(() => {
    load();
    api.get('/equipment/types')
      .then(res => {
        if (Array.isArray(res.data)) {
          setTypes(res.data);
        } else {
          console.warn('Unexpected types response', res.data);
          setTypes([]);
        }
      })
      .catch(err => {
        console.error('Failed to load types', err);
        setTypes([]);
      });
  }, []);

  const handleSubmit = (data) => {
    setError(null);
    const payload = {
      ...data,
      type: { id: data.type }
    };
    const req = editing
      ? api.put(`/equipment/${editing.id}`, payload)
      : api.post('/equipment', payload);

    req.then(() => {
      load();
      setEditing(null);
    }).catch(err => {
      if (err.response && err.response.data) {
        setError(err.response.data);
      } else {
        setError('Unknown error');
      }
    });
  };

  const handleDelete = (id) => {
    api.delete(`/equipment/${id}`).then(() => load());
  };

  const handleViewMaintenance = (id) => {
    api.get(`/maintenance/equipment/${id}`).then(res => {
      setHistory(res.data);
      setCurrentEquipId(id);
      setShowModal(true);
    });
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen flex flex-col items-center">
      <div className="w-full max-w-3xl">
        <h1 className="text-4xl font-extrabold text-center mb-8">Equipment Management</h1>
        {error && <div className="text-red-600 mb-4">{error}</div>}
        <EquipmentForm 
          mode={editing ? 'edit' : 'add'} 
          initialData={editing || {}} 
          onSubmit={handleSubmit} 
          types={types}
        />
        <div className="mt-8">
          <EquipmentTable data={equipment} onEdit={setEditing} onDelete={handleDelete} onViewMaintenance={handleViewMaintenance} />
        </div>
      </div>
      <MaintenanceModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
        history={history} 
        equipmentId={currentEquipId}
        onUpdate={() => currentEquipId && handleViewMaintenance(currentEquipId)}
      />
    </div>
  );
}

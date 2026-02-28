import React from 'react';
import { Button } from "@/components/ui/button";

export default function EquipmentTable({ data, onEdit, onDelete, onViewMaintenance }) {
  if (!Array.isArray(data) || data.length === 0) {
    return <div className="text-center py-4 text-gray-500">No equipment available.</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white shadow rounded-lg">
        <thead className="bg-blue-50">
          <tr>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Name</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Type</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Status</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Last Cleaned</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.map(eq => (
            <tr key={eq.id} className="hover:bg-gray-50">
              <td className="px-4 py-2 text-sm text-gray-800">{eq.name}</td>
              <td className="px-4 py-2 text-sm text-gray-800">{eq.type?.name}</td>
              <td className="px-4 py-2 text-sm text-gray-800">{eq.status}</td>
              <td className="px-4 py-2 text-sm text-gray-800">{eq.lastCleanedDate}</td>
              <td className="px-4 py-2 space-x-2">
                <Button onClick={() => onEdit(eq)} variant="ghost" className="text-blue-500">Edit</Button>
                <Button onClick={() => onDelete(eq.id)} variant="ghost" className="text-red-500">Delete</Button>
                <Button onClick={() => onViewMaintenance(eq.id)} variant="ghost" className="text-green-500">Maintenance</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

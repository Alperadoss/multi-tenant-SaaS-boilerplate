import React from 'react';
import { Location } from '../types';

interface LocationListProps {
  locations: Location[];
  loading: boolean;
  deletingLocation: string | null;
  onDeleteLocation: (locationId: string) => void;
  onEditLocation: (location: Location) => void;
}

const LocationList: React.FC<LocationListProps> = ({
  locations,
  loading,
  deletingLocation,
  onDeleteLocation,
  onEditLocation,
}) => {
  if (loading) {
    return <p>Loading locations...</p>;
  }

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
            <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Created At</th>
            <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {locations.length === 0 ? (
            <tr>
              <td colSpan={3} className="px-6 py-4 text-center">No locations found for this company</td>
            </tr>
          ) : (
            locations.map((location) => (
              <tr key={location._id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{location.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-500">
                  {new Date(location.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="flex justify-center space-x-2">
                    <button onClick={() => onEditLocation(location)} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-3 rounded text-xs">Edit</button>
                    <button onClick={() => onDeleteLocation(location._id)} disabled={deletingLocation === location._id} className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded text-xs">
                      {deletingLocation === location._id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LocationList;

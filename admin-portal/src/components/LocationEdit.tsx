import React, { useState, useEffect } from 'react';
import { Location, User } from '../types';

interface LocationEditProps {
  location: Location;
  users: User[];
  onClose: () => void;
  onSave: (locationId: string, updatedData: { name: string; allowedUsers: string[] }) => void;
  isProcessing: boolean;
}

const LocationEdit: React.FC<LocationEditProps> = ({
  location,
  users,
  onClose,
  onSave,
  isProcessing,
}) => {
  const [name, setName] = useState(location.name);
  const [allowedUsers, setAllowedUsers] = useState<string[]>(location.allowedUsers || []);

  useEffect(() => {
    setName(location.name);
    setAllowedUsers(location.allowedUsers || []);
  }, [location]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave(location._id, { name, allowedUsers });
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Edit Location</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 hover:cursor-pointer">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">Location Name*</label>
            <input id="name" name="name" value={name} onChange={(e) => setName(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="text" required placeholder="Location Name" />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="allowedUsers">Allowed Users</label>
            <select id="allowedUsers" multiple
              className="shadow appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-yellow-500 bg-white min-h-[120px]"
              value={allowedUsers}
              onChange={(e) => setAllowedUsers(Array.from(e.target.selectedOptions, option => option.value))}>
              {users.map((user) => (
                <option key={user._id} value={user._id} className="py-2 px-1">{user.name} ({user.email})</option>
              ))}
            </select>
            <p className="mt-2 text-xs text-gray-500">Hold Ctrl/Cmd to select multiple users</p>
            <p className="mt-1 text-xs text-gray-500"><span className="font-semibold">{allowedUsers.length}</span> user{allowedUsers.length !== 1 ? 's' : ''} selected</p>
          </div>
          <div className="flex items-center justify-end space-x-3">
            <button type="button" onClick={onClose} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded" disabled={isProcessing}>Cancel</button>
            <button type="submit" className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded" disabled={isProcessing}>
              {isProcessing ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LocationEdit;

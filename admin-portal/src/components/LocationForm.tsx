import React from 'react';
import { User } from '../types';

interface LocationFormProps {
  locationName: string;
  allowedUsers: string[];
  users: User[];
  onNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAllowedUsersChange: (selectedUsers: string[]) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

const LocationForm: React.FC<LocationFormProps> = ({
  locationName,
  allowedUsers,
  users,
  onNameChange,
  onAllowedUsersChange,
  onSubmit,
}) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-6">
      <h3 className="text-xl font-semibold mb-4">Create New Location</h3>
      <form onSubmit={onSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
            Location Name*
          </label>
          <input
            name="name"
            value={locationName}
            onChange={onNameChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="text"
            required
            placeholder="Location Name"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="allowedUsers">
            Allowed Users
          </label>
          <div className="relative">
            <select
              id="allowedUsers"
              multiple
              className="shadow appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent bg-white min-h-[120px]"
              value={allowedUsers}
              onChange={(e) => {
                const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
                onAllowedUsersChange(selectedOptions);
              }}
            >
              {users.map((user) => (
                <option key={user._id} value={user._id} className="py-2 px-1">
                  {user.name} ({user.email})
                </option>
              ))}
            </select>
            <p className="mt-2 text-xs text-gray-500">Hold Ctrl/Cmd to select multiple users</p>
            <p className="mt-1 text-xs text-gray-500">
              <span className="font-semibold">{allowedUsers.length}</span> user{allowedUsers.length !== 1 ? 's' : ''} selected
            </p>
          </div>
        </div>
        <div className="flex items-center justify-end">
          <button
            className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="submit"
          >
            Create Location
          </button>
        </div>
      </form>
    </div>
  );
};

export default LocationForm;

import React, { useState } from 'react';
import { CompanyFormData } from '../types';

interface CompanyFormProps {
  formData: CompanyFormData;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

const CompanyForm: React.FC<CompanyFormProps> = ({
  formData,
  onInputChange,
  onSubmit,
}) => {
  const [newModule, setNewModule] = useState('');

  const addModule = () => {
    const trimmed = newModule.trim().toLowerCase();
    if (trimmed && !formData.accessedModules.includes(trimmed)) {
      const syntheticEvent = {
        target: {
          name: 'accessedModules',
          type: 'custom-add',
          value: [...formData.accessedModules, trimmed],
        },
      } as unknown as React.ChangeEvent<HTMLInputElement>;
      onInputChange(syntheticEvent);
      setNewModule('');
    }
  };

  const removeModule = (mod: string) => {
    const syntheticEvent = {
      target: {
        name: 'accessedModules',
        type: 'custom-remove',
        value: formData.accessedModules.filter((m) => m !== mod),
      },
    } as unknown as React.ChangeEvent<HTMLInputElement>;
    onInputChange(syntheticEvent);
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-6">
      <h3 className="text-xl font-semibold mb-4">Create New Company</h3>
      <form onSubmit={onSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="name"
            >
              Company Name*
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={onInputChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="text"
              required
              placeholder="Company Name"
            />
          </div>

          <div>
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="companyOfficialName"
            >
              Official Company Name
            </label>
            <input
              name="companyOfficialName"
              value={formData.companyOfficialName}
              onChange={onInputChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="text"
              placeholder="Official Company Name"
            />
          </div>

          <div>
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="companyAddress"
            >
              Company Address
            </label>
            <input
              name="companyAddress"
              value={formData.companyAddress}
              onChange={onInputChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="text"
              placeholder="Company Address"
            />
          </div>

          <div>
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="companyPhoneNumber"
            >
              Phone Number
            </label>
            <input
              name="companyPhoneNumber"
              value={formData.companyPhoneNumber}
              onChange={onInputChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="text"
              placeholder="Phone Number"
            />
          </div>

          <div>
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="companyEmailAddress"
            >
              Email Address
            </label>
            <input
              name="companyEmailAddress"
              value={formData.companyEmailAddress}
              onChange={onInputChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="email"
              placeholder="Email Address"
            />
          </div>

          <div>
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="companyWebsite"
            >
              Website
            </label>
            <input
              name="companyWebsite"
              value={formData.companyWebsite}
              onChange={onInputChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="text"
              placeholder="Website"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Accessed Modules
          </label>
          <div className="flex flex-wrap gap-2 mb-2">
            {formData.accessedModules.map((mod) => (
              <span
                key={mod}
                className="inline-flex items-center bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full"
              >
                {mod}
                <button
                  type="button"
                  onClick={() => removeModule(mod)}
                  className="ml-2 text-blue-600 hover:text-blue-900 font-bold"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newModule}
              onChange={(e) => setNewModule(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addModule();
                }
              }}
              className="shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="e.g. invoicing"
            />
            <button
              type="button"
              onClick={addModule}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded"
            >
              Add
            </button>
          </div>
        </div>

        <div className="flex items-center justify-end">
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="submit"
          >
            Create Company
          </button>
        </div>
      </form>
    </div>
  );
};

export default CompanyForm;

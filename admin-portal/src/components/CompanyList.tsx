import React from 'react';
import { Company } from '../types';

interface CompanyListProps {
  companies: Company[];
  loading: boolean;
  selectedCompanyId: string | null;
  onSelectCompany: (companyId: string) => void;
  onDeleteCompany: (companyId: string) => void;
}

const CompanyList: React.FC<CompanyListProps> = ({
  companies,
  loading,
  selectedCompanyId,
  onSelectCompany,
  onDeleteCompany,
}) => {
  if (loading) {
    return <p>Loading companies...</p>;
  }

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Name
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Users
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Locations
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Created At
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {companies.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-6 py-4 text-center">
                No companies found
              </td>
            </tr>
          ) : (
            companies.map((company) => (
              <tr 
                key={company._id} 
                className={selectedCompanyId === company._id ? "bg-blue-50" : ""}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {company.name}
                  </div>
                  {company.companyOfficialName && (
                    <div className="text-xs text-gray-500">
                      {company.companyOfficialName}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-500">
                  {company.users?.length || 0}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-500">
                  {company.locations?.length || 0}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-500">
                  {company.createdAt
                    ? new Date(company.createdAt).toLocaleDateString()
                    : "N/A"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <button
                    onClick={() => onSelectCompany(company._id)}
                    className={`${
                      selectedCompanyId === company._id
                        ? "bg-blue-600"
                        : "bg-blue-500 hover:bg-blue-700"
                    } text-white font-bold py-1 px-3 rounded text-xs`}
                  >
                    {selectedCompanyId === company._id ? "Selected" : "Select"}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteCompany(company._id);
                    }}
                    className="ml-2 bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded text-xs"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CompanyList;

// src/pages/index.tsx
import { useState, useEffect } from "react";
import axios, { AxiosError } from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Import types
import { Company, User, Location, LocationFormData, UserFormData, CompanyFormData, ModuleType } from "../types";

// Import components
import CompanyForm from "../components/CompanyForm";
import CompanyList from "../components/CompanyList";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";
import LocationForm from "../components/LocationForm";
import LocationList from "../components/LocationList";
import LocationEdit from "../components/LocationEdit";



export default function Home() {
  // State for companies
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingCompany, setDeletingCompany] = useState<string | null>(null);

  // State for company form
  const [showCompanyForm, setShowCompanyForm] = useState(false);
  const [companyFormData, setCompanyFormData] = useState<CompanyFormData>({
    name: "",
    companyOfficialName: "",
    companyAddress: "",
    companyPhoneNumber: "",
    companyEmailAddress: "",
    companyWebsite: "",
    accessedModules: [] as ModuleType[],
  });

  // State for users
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(
    null
  );
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  // State for user form
  const [showUserForm, setShowUserForm] = useState(false);
  const [userFormData, setUserFormData] = useState({
    name: "",
    email: "",
    password: "",
    admin: false,
    companyId: "",
  });

  // State for user deletion
  const [deletingUser, setDeletingUser] = useState<string | null>(null);

  // State for locations
  const [locations, setLocations] = useState<Location[]>([]);
  const [loadingLocations, setLoadingLocations] = useState(false);

  // State for location form
  const [showLocationForm, setShowLocationForm] = useState(false);
  const [locationFormData, setLocationFormData] = useState<LocationFormData>({
    name: "",
    companyId: "",
    allowedUsers: [],
  });

  // State for location deletion
  const [deletingLocation, setDeletingLocation] = useState<string | null>(null);

  // State for location editing
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  const [updatingLocation, setUpdatingLocation] = useState(false);

  // Fetch companies on load
  useEffect(() => {
    fetchCompanies();
  }, []);

  // Fetch users when a company is selected
  useEffect(() => {
    if (selectedCompanyId) {
      fetchUsers(selectedCompanyId);
      fetchLocations(selectedCompanyId);
      fetchCompanyDetails(selectedCompanyId);
    }
  }, [selectedCompanyId]);

  // Fetch all companies
  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/companies");
      setCompanies(data);
      setLoading(false);
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      setError(error.response?.data?.message || "Failed to fetch companies");
      setLoading(false);
      toast.error("Failed to fetch companies");
    }
  };

  // Fetch company details
  const fetchCompanyDetails = async (companyId: string) => {
    try {
      const { data } = await axios.get(`/api/companies/${companyId}`);
      setSelectedCompany(data);
    } catch (err) {
      toast.error("Failed to fetch company details");
    }
  };

  // Fetch users for a company
  const fetchUsers = async (companyId: string) => {
    setLoadingUsers(true);
    try {
      const { data } = await axios.get(`/api/users/company/${companyId}`);
      setUsers(data);
      setLoadingUsers(false);
    } catch (err) {
      toast.error("Failed to fetch users");
      setLoadingUsers(false);
    }
  };

  // Fetch locations for a company
  const fetchLocations = async (companyId: string) => {
    setLoadingLocations(true);
    try {
      const { data } = await axios.get(`/api/locations/company/${companyId}`);
      setLocations(data);
      setLoadingLocations(false);
    } catch (err) {
      toast.error("Failed to fetch locations");
      setLoadingLocations(false);
    }
  };

  // Handle company form input change
  const handleCompanyInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;

    if (name === "accessedModules" && (type === "custom-add" || type === "custom-remove")) {
      // Handle dynamic module add/remove from CompanyForm
      setCompanyFormData({
        ...companyFormData,
        accessedModules: value as unknown as ModuleType[],
      });
    } else {
      setCompanyFormData({
        ...companyFormData,
        [name]: value,
      });
    }
  };

  // Handle user form input change
  const handleUserInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setUserFormData({
      ...userFormData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Handle location form input change
  const handleLocationInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLocationFormData({
      ...locationFormData,
      [name]: value,
    });
  };

  // Handle allowed users selection for location
  const handleAllowedUsersChange = (selectedUsers: string[]) => {
    setLocationFormData({
      ...locationFormData,
      allowedUsers: selectedUsers,
    });
  };

  // Handle company deletion
  const handleDeleteCompany = async (companyId: string) => {
    if (window.confirm("Are you sure you want to delete this company?")) {
      setDeletingCompany(companyId);
      try {
        await axios.delete(`/api/companies/${companyId}`, {
          data: {
            securityCode: "DELETE2025",
          },
          withCredentials: true,
        });
        toast.success("Company deleted successfully");
        fetchCompanies();
        // If the deleted company was selected, deselect it
        if (selectedCompanyId === companyId) {
          setSelectedCompanyId(null);
          setSelectedCompany(null);
        }
      } catch (err) {
        const error = err as AxiosError<{ message: string }>;
        toast.error(error.response?.data?.message || "Failed to delete company");
      } finally {
        setDeletingCompany(null);
      }
    }
  };

  // Handle company form submission
  const handleCompanySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await axios.post("/api/companies", companyFormData);
      toast.success("Company created successfully");
      setShowCompanyForm(false);
      setCompanyFormData({
        name: "",
        companyOfficialName: "",
        companyAddress: "",
        companyPhoneNumber: "",
        companyEmailAddress: "",
        companyWebsite: "",
        accessedModules: [] as ModuleType[],
      });
      fetchCompanies();
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      toast.error(error.response?.data?.message || "Failed to create company");
    }
  };

  // Handle user form submission
  const handleUserSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      // Ensure companyId is set
      const userData = {
        ...userFormData,
        companyId: selectedCompanyId,
      };

      await axios.post("/api/users", userData);
      toast.success("User created successfully");
      setShowUserForm(false);
      setUserFormData({
        name: "",
        email: "",
        password: "",
        admin: false,
        companyId: "",
      });

      if (selectedCompanyId) {
        fetchUsers(selectedCompanyId);
      }
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;

      toast.error(error.response?.data?.message || "Failed to create user");
    }
  };

  // Handle location form submission
  const handleLocationSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      // Ensure companyId is set
      const locationData = {
        ...locationFormData,
        companyId: selectedCompanyId,
      };
      console.log('locationData', locationData)
      await axios.post("/api/locations", locationData);
      toast.success("Location created successfully");
      setShowLocationForm(false);
      setLocationFormData({
        name: "",
        companyId: "",
        allowedUsers: [],
      });

      if (selectedCompanyId) {
        fetchLocations(selectedCompanyId);
        fetchCompanyDetails(selectedCompanyId);
      }
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      toast.error(error.response?.data?.message || "Failed to create location");
    }
  };

  // Select a company to view its users
  const handleSelectCompany = (companyId: string) => {
    setSelectedCompanyId(companyId);
  };

  // Handle user deletion
  const handleDeleteUser = async (userId: string) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setDeletingUser(userId);
      try {
        await axios.delete(`/api/users/${userId}`);
        toast.success("User deleted successfully");
        // Refresh the users list
        if (selectedCompanyId) {
          fetchUsers(selectedCompanyId);
        }
      } catch (err) {
        const error = err as AxiosError<{ message: string }>;
        toast.error(error.response?.data?.message || "Failed to delete user");
      } finally {
        setDeletingUser(null);
      }
    }
  };

  // Handle location deletion
  const handleDeleteLocation = async (locationId: string) => {
    if (window.confirm("Are you sure you want to delete this location?")) {
      setDeletingLocation(locationId);
      try {
        await axios.delete(`/api/locations/${locationId}`);
        toast.success("Location deleted successfully");
        // Refresh the locations list and company details
        if (selectedCompanyId) {
          fetchLocations(selectedCompanyId);
          fetchCompanyDetails(selectedCompanyId);
        }
      } catch (err) {
        const error = err as AxiosError<{ message: string }>;
        toast.error(error.response?.data?.message || "Failed to delete location");
      } finally {
        setDeletingLocation(null);
      }
    }
  };

  // Handle opening location edit modal
  const handleEditLocation = (location: Location) => {
    setEditingLocation(location);
  };

  // Handle closing location edit modal
  const handleCloseEditLocation = () => {
    setEditingLocation(null);
  };

  // Handle saving location edits
  const handleSaveLocationEdit = async (locationId: string, updatedData: { name: string; allowedUsers: string[] }) => {
    setUpdatingLocation(true);
    try {
      await axios.put(`/api/locations/${locationId}`, updatedData);
      toast.success("Location updated successfully");
      // Refresh the locations list
      if (selectedCompanyId) {
        fetchLocations(selectedCompanyId);
      }
      // Close the edit modal
      setEditingLocation(null);
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      toast.error(error.response?.data?.message || "Failed to update location");
    } finally {
      setUpdatingLocation(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <ToastContainer />

      <h1 className="text-3xl font-bold mb-8">SaaS Admin Tool</h1>

      {/* Companies Section */}
      <div className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Companies</h2>
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => setShowCompanyForm(!showCompanyForm)}
          >
            {showCompanyForm ? "Cancel" : "Add New Company"}
          </button>
        </div>

        {/* Company Form Component */}
        {showCompanyForm && (
          <CompanyForm
            formData={companyFormData}
            onInputChange={handleCompanyInputChange}
            onSubmit={handleCompanySubmit}
          />
        )}

        {/* Companies List Component */}
        {error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          <CompanyList
            companies={companies}
            loading={loading}
            selectedCompanyId={selectedCompanyId}
            onSelectCompany={handleSelectCompany}
            onDeleteCompany={handleDeleteCompany}
          />
        )}
      </div>

      {/* Users Section - Only shown when a company is selected */}
      {selectedCompanyId && (
        <div className="mb-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">
              Users for {selectedCompany?.name || "Company"}
            </h2>
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              onClick={() => setShowUserForm(!showUserForm)}
            >
              {showUserForm ? "Cancel" : "Add New User"}
            </button>
          </div>

          {/* User Form Component */}
          {showUserForm && (
            <UserForm
              formData={userFormData}
              onInputChange={handleUserInputChange}
              onSubmit={handleUserSubmit}
            />
          )}

          {/* User List Component */}
          <UserList
            users={users}
            loading={loadingUsers}
            deletingUser={deletingUser}
            onDeleteUser={handleDeleteUser}
          />
        </div>
      )}

      {/* Locations Section - Only shown when a company is selected */}
      {selectedCompanyId && (
        <div className="mb-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">
              Locations for {selectedCompany?.name || "Company"}
            </h2>
            <button
              className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded"
              onClick={() => setShowLocationForm(!showLocationForm)}
            >
              {showLocationForm ? "Cancel" : "Add New Location"}
            </button>
          </div>

          {/* Location Form Component */}
          {showLocationForm && (
            <LocationForm
              locationName={locationFormData.name}
              allowedUsers={locationFormData.allowedUsers}
              users={users}
              onNameChange={handleLocationInputChange}
              onAllowedUsersChange={handleAllowedUsersChange}
              onSubmit={handleLocationSubmit}
            />
          )}

          {/* Location List Component */}
          <LocationList
            locations={locations}
            loading={loadingLocations}
            deletingLocation={deletingLocation}
            onDeleteLocation={handleDeleteLocation}
            onEditLocation={handleEditLocation}
          />

          {/* Location Edit Modal */}
          {editingLocation && (
            <LocationEdit
              location={editingLocation}
              users={users}
              onClose={handleCloseEditLocation}
              onSave={handleSaveLocationEdit}
              isProcessing={updatingLocation}
            />
          )}
        </div>
      )}
    </div>
  );
}

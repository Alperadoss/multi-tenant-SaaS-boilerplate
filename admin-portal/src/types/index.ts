export type ModuleType = string;

export interface Company {
  _id: string;
  name: string;
  companyOfficialName?: string;
  companyAddress?: string;
  companyPhoneNumber?: number;
  companyEmailAddress?: string;
  companyWebsite?: string;
  companyLogo?: {
    public_id?: string;
    url?: string;
  };
  users: string[];
  accessedModules: ModuleType[];
  locations?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  admin: boolean;
  companyId: string;
  accessedLocations?: string[];
  createdAt: string;
  updatedAt?: string;
}

export interface Location {
  _id: string;
  name: string;
  companyId: string;
  allowedUsers?: string[];
  createdAt: string;
  updatedAt?: string;
}

export interface CompanyFormData {
  name: string;
  companyOfficialName: string;
  companyAddress: string;
  companyPhoneNumber: string | number;
  companyEmailAddress: string;
  companyWebsite: string;
  accessedModules: ModuleType[];
}

export interface UserFormData {
  name: string;
  email: string;
  password: string;
  admin: boolean;
  companyId: string;
}

export interface LocationFormData {
  name: string;
  companyId: string;
  allowedUsers: string[];
}

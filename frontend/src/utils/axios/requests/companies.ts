import api from "../api";

export async function getCompanyById(id: string) {
    const response = await api.get(`/companies/${id}`);
    return response.data;
}

export async function updateCompany(id: string, company: any) {
    const response = await api.put(`/companies/${id}`, company);
    return response.data;
}
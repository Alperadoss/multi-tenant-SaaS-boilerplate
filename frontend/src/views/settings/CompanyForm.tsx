import { useState, useEffect } from "react";
import { useTranslation } from "next-i18next";
import {
  getCompanyById,
  updateCompany,
} from "@/utils/axios/requests/companies";

const CompanyForm = ({ companyId }: { companyId: string }) => {
  const [company, setCompany] = useState({
    companyOfficialName: "",
    companyAddress: "",
    companyPhoneNumber: "",
    companyEmailAddress: "",
    companyIntroductionInfo: "",
    companyWebsite: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const { t } = useTranslation(["common"]);
  useEffect(() => {
    // Fetch company data when component mounts
    const fetchCompanyData = async () => {
      try {
        setLoading(true);
        const companyData = await getCompanyById(companyId);
        // Update form state with fetched data
        setCompany({
          companyOfficialName: companyData.companyOfficialName || "",
          companyAddress: companyData.companyAddress || "",
          companyPhoneNumber: companyData.companyPhoneNumber || "",
          companyEmailAddress: companyData.companyEmailAddress || "",
          companyIntroductionInfo: companyData.companyIntroductionInfo || "",
          companyWebsite: companyData.companyWebsite || "",
        });
      } catch (err) {
        setError("Failed to load company data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (companyId) {
      fetchCompanyData();
    }
  }, [companyId]);

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;

    // Special handling for website URL
    if (name === "companyWebsite" && value && !value.match(/^https?:\/\//)) {
      setCompany({
        ...company,
        [name]: "https://" + value,
      });
    } else {
      setCompany({
        ...company,
        [name]: value,
      });
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      await updateCompany(companyId, company);
      setMessage("Company information updated successfully!");
    } catch (err) {
      setError("Failed to update company information");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl w-full mx-auto p-4 bg-white rounded-lg shadow">
      {message && (
        <div className="mb-4 p-2 bg-green-100 text-green-700 rounded">
          {message}
        </div>
      )}
      {error && (
        <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">{error}</div>
      )}

      <form className="w-full" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
<div className="mb-4">
          <label
            className="block text-gray-700 mb-2"
            htmlFor="companyOfficialName"
          >
            {t("common:setting.Official_Company_Name")}
          </label>
          <input
            type="text"
            id="companyOfficialName"
            name="companyOfficialName"
            value={company.companyOfficialName}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
                <div className="mb-4">
          <label
            className="block text-gray-700 mb-2"
            htmlFor="companyPhoneNumber"
          >
            {t("common:setting.Phone_Number")}
          </label>
          <input
            type="text"
            id="companyPhoneNumber"
            name="companyPhoneNumber"
            value={company.companyPhoneNumber}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
                <div className="mb-4">
          <label
            className="block text-gray-700 mb-2"
            htmlFor="companyEmailAddress"
          >
            {t("common:setting.Email_Address")}
          </label>
          <input
            type="email"
            id="companyEmailAddress"
            name="companyEmailAddress"
            value={company.companyEmailAddress}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
                <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="companyWebsite">
            {t("common:setting.Website")}
          </label>
          <input
            type="url"
            id="companyWebsite"
            name="companyWebsite"
            value={company.companyWebsite}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        </div>

        

        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="companyAddress">
            {t("common:setting.Company_Address")}
          </label>
          <textarea
            id="companyAddress"
            name="companyAddress"
            value={company.companyAddress}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
          />
        </div>

        <div className="mb-4">
          <label
            className="block text-gray-700 mb-2"
            htmlFor="companyIntroductionInfo"
          >
            {t("common:setting.Company_Introduction_Info")}
          </label>
          <textarea
            id="companyIntroductionInfo"
            name="companyIntroductionInfo"
            value={company.companyIntroductionInfo}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-blue-300"
        >
          {loading ? "Updating..." : t("common:setting.Update_Company_Information")}
        </button>
      </form>
    </div>
  );
};

export default CompanyForm;

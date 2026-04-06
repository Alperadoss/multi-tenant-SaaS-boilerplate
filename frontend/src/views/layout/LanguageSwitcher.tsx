import { useRouter } from "next/router";
import { useEffect } from "react";

const LanguageSwitcher = () => {
  const router = useRouter();

  // Load saved language preference on mount
  useEffect(() => {
    const savedLocale = localStorage.getItem("preferred-locale");
    if (savedLocale && savedLocale !== router.locale) {
      changeLanguage(savedLocale);
    }
  }, []);

  const changeLanguage = (locale: string) => {
    // Save preference
    localStorage.setItem("preferred-locale", locale);
    // Change language
    router.push(router.pathname, router.asPath, { locale });
  };

  return (
    <div className="flex">
      <button
        onClick={() => changeLanguage("en")}
        className={`px-2 h-9 rounded-l-md text-xs font-medium transition-colors ${
          router.locale === "en"
            ? "bg-blue-400 text-white hover:bg-blue-300"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        }`}
        aria-label="Switch to English"
      >
        En
      </button>
      <button
        onClick={() => changeLanguage("tr")}
        className={`px-2 py-1.5 rounded-r-md text-xs font-medium transition-colors ${
          router.locale === "tr"
            ? "bg-blue-400 text-white hover:bg-blue-300"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        }`}
        aria-label="Türkçe'ye geç"
      >
        Tr
      </button>
    </div>
  );
};

export default LanguageSwitcher;

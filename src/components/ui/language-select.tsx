import { useState, useEffect } from "react";
import { Globe, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";

import { useTranslation } from "react-i18next";

import uz from "../../assets/icon/uz.svg";
import en from "../../assets/icon/en.svg";
import ru from "../../assets/icon/ru.svg";

export function LanguageSelect() {
  const { i18n } = useTranslation();

  const languages = [
    { code: "en", label: "English", img: en },
    { code: "uz", label: "Uzbek", img: uz },
    { code: "ru", label: "Russian", img: ru },
  ];

  // State (load current i18n language)
  const [lang, setLang] = useState(i18n.language || "en");

  // Load saved language on mount
  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved) {
      setLang(saved);
      i18n.changeLanguage(saved);
    }
  }, []);

  const changeLang = (code) => {
    setLang(code);
    i18n.changeLanguage(code);
    localStorage.setItem("lang", code);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          className="
            bg-gradient-to-r from-blue-500 to-blue-600 
            hover:from-blue-600 hover:to-blue-700 
            text-white shadow-md rounded-lg transition-all
            hover:shadow-lg flex items-center gap-2 px-4
          "
        >
          <Globe className="w-4 h-4" />
          <span className="uppercase">{lang.toUpperCase()}</span>
          <ChevronDown className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-44 shadow-md rounded-md">
        {languages.map((item, index) => (
         <DropdownMenuItem
         key={item.code}
         onClick={() => changeLang(item.code)}
         className={`
           flex items-center justify-between gap-2 py-2 cursor-pointer
           ${index !== languages.length - 1 ? "border-b border-gray-200" : ""}
           ${lang === item.code ? "bg-blue-50 font-semibold" : "hover:bg-gray-100"}
         `}
       >
         <div className="flex items-center gap-2">
           <img src={item.img} alt={item.label} className="w-5 h-5" />
           <span>{item.label}</span>
         </div>
       
         {/* Active dot */}
         <span
           className={
             lang === item.code
               ? "w-2 h-2 rounded-full bg-blue-600"
               : "w-2 h-2 rounded-full bg-gray-300 opacity-0"
           }
         />
       </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

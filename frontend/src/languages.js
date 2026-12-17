export const SUPPORTED_LANGUAGES = [
  { code: "en", name: "English", nativeName: "English", speechLang: "en-IN", dir: "ltr", scriptNote: "Latin script" },
  { code: "as", name: "Assamese", nativeName: "অসমীয়া", speechLang: "as-IN", dir: "ltr", scriptNote: "Assamese (Bengali-Assamese) script" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", speechLang: "bn-IN", dir: "ltr", scriptNote: "Bengali script" },
  { code: "brx", name: "Bodo", nativeName: "बड़ो", speechLang: "brx-IN", dir: "ltr", scriptNote: "Devanagari script" },
  { code: "doi", name: "Dogri", nativeName: "डोगरी", speechLang: "doi-IN", dir: "ltr", scriptNote: "Devanagari script" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", speechLang: "gu-IN", dir: "ltr", scriptNote: "Gujarati script" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", speechLang: "hi-IN", dir: "ltr", scriptNote: "Devanagari script" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", speechLang: "kn-IN", dir: "ltr", scriptNote: "Kannada script" },
  { code: "ks", name: "Kashmiri", nativeName: "کٲشُر / कॉशुर", speechLang: "ks-IN", dir: "rtl", scriptNote: "Perso-Arabic Nastaliq (or Devanagari) script" },
  { code: "kok", name: "Konkani", nativeName: "कोंकणी", speechLang: "kok-IN", dir: "ltr", scriptNote: "Devanagari script" },
  { code: "mai", name: "Maithili", nativeName: "मैथिली", speechLang: "mai-IN", dir: "ltr", scriptNote: "Devanagari script" },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം", speechLang: "ml-IN", dir: "ltr", scriptNote: "Malayalam script" },
  { code: "mni", name: "Manipuri", nativeName: "মৈতৈলোন্", speechLang: "mni-IN", dir: "ltr", scriptNote: "Meitei Mayek or Bengali script" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", speechLang: "mr-IN", dir: "ltr", scriptNote: "Devanagari script" },
  { code: "ne", name: "Nepali", nativeName: "नेपाली", speechLang: "ne-IN", dir: "ltr", scriptNote: "Devanagari script" },
  { code: "or", name: "Odia", nativeName: "ଓଡ଼ିଆ", speechLang: "or-IN", dir: "ltr", scriptNote: "Odia script" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", speechLang: "pa-IN", dir: "ltr", scriptNote: "Gurmukhi script" },
  { code: "sa", name: "Sanskrit", nativeName: "संस्कृतम्", speechLang: "sa-IN", dir: "ltr", scriptNote: "Devanagari script" },
  { code: "sat", name: "Santali", nativeName: "ᱥᱟᱱᱛᱟᱲᱤ", speechLang: "sat-IN", dir: "ltr", scriptNote: "Ol Chiki script" },
  { code: "sd", name: "Sindhi", nativeName: "سنڌي", speechLang: "sd-IN", dir: "rtl", scriptNote: "Arabic Sindhi script" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", speechLang: "ta-IN", dir: "ltr", scriptNote: "Tamil script" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు", speechLang: "te-IN", dir: "ltr", scriptNote: "Telugu script" },
  { code: "ur", name: "Urdu", nativeName: "اردو", speechLang: "ur-IN", dir: "rtl", scriptNote: "Urdu Perso-Arabic script" }
];

export function getLanguageMeta(code) {
  return SUPPORTED_LANGUAGES.find((l) => l.code === code) || SUPPORTED_LANGUAGES[0];
}

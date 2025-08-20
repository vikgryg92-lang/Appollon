import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Globe, Smartphone, Settings, Monitor } from "lucide-react";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isLoading, isAuthenticated } = useAuth();
  const { t, changeLanguage, availableLanguages, language } = useLanguage();
  const [step, setStep] = useState("qr"); // "qr" or "phone"
  const [phoneNumber, setPhoneNumber] = useState("");
  const [code, setCode] = useState("");
  const [showCode, setShowCode] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  const handlePhoneLogin = async () => {
    if (!showCode) {
      // First step: validate phone number
      if (phoneNumber.length > 5) {
        setShowCode(true);
      }
    } else {
      // Second step: validate code
      const result = await login(phoneNumber, code);
      if (result.success) {
        navigate("/");
      }
    }
  };

  const languageNames = {
    en: "English",
    ru: "Русский", 
    es: "Español",
    fr: "Français",
    de: "Deutsch"
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="absolute top-4 right-4">
        <Select value={language} onValueChange={changeLanguage}>
          <SelectTrigger className="w-[140px] bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-sm">
            <Globe className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {availableLanguages.map(lang => (
              <SelectItem key={lang} value={lang}>
                {languageNames[lang]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="w-full max-w-md px-6">
        <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-2xl border-0">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                {t("appName")}
              </h1>
            </div>

            {step === "qr" ? (
              <div className="text-center">
                <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-6">
                  {t("loginTitle")}
                </h2>
                
                <div className="w-48 h-48 bg-gray-100 dark:bg-gray-700 rounded-xl mx-auto mb-6 flex items-center justify-center border-4 border-dashed border-gray-300 dark:border-gray-600">
                  <div className="text-center">
                    <Monitor className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-500 dark:text-gray-400">QR Code</p>
                  </div>
                </div>

                <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300 mb-6">
                  <div className="flex items-start">
                    <span className="font-medium mr-2">1.</span>
                    <span>{t("loginInstructions1")}</span>
                  </div>
                  <div className="flex items-start">
                    <span className="font-medium mr-2">2.</span>
                    <div>
                      <span>{t("loginInstructions2")}</span>
                      <div className="flex items-center justify-center mt-1 space-x-1 text-xs">
                        <Settings className="w-3 h-3" />
                        <span>→</span>
                        <Monitor className="w-3 h-3" />
                        <span>→</span>
                        <Smartphone className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="font-medium mr-2">3.</span>
                    <span>{t("loginInstructions3")}</span>
                  </div>
                </div>

                <Button 
                  onClick={() => setStep("phone")}
                  variant="outline"
                  className="w-full text-blue-600 border-blue-200 hover:bg-blue-50 dark:text-blue-400 dark:border-blue-800 dark:hover:bg-blue-900/20"
                >
                  {t("loginByPhone")}
                </Button>
              </div>
            ) : (
              <div>
                <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-6 text-center">
                  {showCode ? t("enterCode") : t("phoneNumber")}
                </h2>

                <div className="space-y-4">
                  {!showCode ? (
                    <Input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="text-center text-lg"
                    />
                  ) : (
                    <div className="text-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        We've sent a code to {phoneNumber}
                      </p>
                      <Input
                        type="text"
                        placeholder="000000"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        className="text-center text-xl tracking-widest font-mono"
                        maxLength={6}
                      />
                    </div>
                  )}

                  <Button
                    onClick={handlePhoneLogin}
                    disabled={isLoading || (!showCode && phoneNumber.length < 6) || (showCode && code.length < 4)}
                    className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white border-0 shadow-lg"
                  >
                    {isLoading ? "Loading..." : t("continue")}
                  </Button>

                  <Button
                    onClick={() => {
                      setStep("qr");
                      setShowCode(false);
                      setPhoneNumber("");
                      setCode("");
                    }}
                    variant="ghost" 
                    className="w-full text-gray-600 dark:text-gray-400"
                  >
                    Back to QR Code
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
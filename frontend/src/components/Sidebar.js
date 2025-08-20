import React, { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useTheme } from "../contexts/ThemeContext";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Switch } from "./ui/switch";
import { Separator } from "./ui/separator";
import { 
  MessageCircle, 
  Users, 
  Phone, 
  Settings, 
  Moon, 
  Sun,
  Globe,
  Bell,
  Shield,
  LogOut,
  Menu
} from "lucide-react";
import "./Sidebar.css";

const Sidebar = () => {
  const { t, changeLanguage, availableLanguages, language } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("chats");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const languageNames = {
    en: "English",
    ru: "Русский",
    es: "Español", 
    fr: "Français",
    de: "Deutsch"
  };

  const menuItems = [
    { id: "chats", icon: MessageCircle, label: t("chats") },
    { id: "contacts", icon: Users, label: t("contacts") },
    { id: "calls", icon: Phone, label: t("calls") },
    { id: "settings", icon: Settings, label: t("settings") }
  ];

  const handleLogout = () => {
    logout();
    setIsSettingsOpen(false);
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <Popover open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
          <PopoverTrigger asChild>
            <Button variant="ghost" className="profile-button">
              <Avatar className="w-8 h-8">
                <AvatarImage src={user?.profilePhoto} alt={user?.firstName} />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
                  {user?.firstName?.[0]}{user?.lastName?.[0]}
                </AvatarFallback>
              </Avatar>
              <Menu className="w-4 h-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-0" side="right" align="start">
            <div className="p-4 border-b">
              <div className="flex items-center space-x-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={user?.profilePhoto} alt={user?.firstName} />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{user?.firstName} {user?.lastName}</p>
                  <p className="text-sm text-muted-foreground">@{user?.username}</p>
                </div>
              </div>
            </div>
            
            <div className="p-2">
              <div className="space-y-1">
                <Button variant="ghost" className="w-full justify-start" size="sm">
                  <Shield className="w-4 h-4 mr-2" />
                  {t("profile")}
                </Button>
                
                <div className="flex items-center justify-between p-2">
                  <div className="flex items-center">
                    {theme === "light" ? <Sun className="w-4 h-4 mr-2" /> : <Moon className="w-4 h-4 mr-2" />}
                    <span className="text-sm">{t("darkMode")}</span>
                  </div>
                  <Switch checked={theme === "dark"} onCheckedChange={toggleTheme} />
                </div>
                
                <div className="flex items-center justify-between p-2">
                  <div className="flex items-center">
                    <Globe className="w-4 h-4 mr-2" />
                    <span className="text-sm">{t("language")}</span>
                  </div>
                  <Select value={language} onValueChange={changeLanguage}>
                    <SelectTrigger className="w-20 h-7 text-xs">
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
                
                <Button variant="ghost" className="w-full justify-start" size="sm">
                  <Bell className="w-4 h-4 mr-2" />
                  {t("notifications")}
                </Button>
                
                <Button variant="ghost" className="w-full justify-start" size="sm">
                  <Shield className="w-4 h-4 mr-2" />
                  {t("privacy")}
                </Button>
                
                <Separator className="my-2" />
                
                <Button 
                  variant="ghost" 
                  className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20" 
                  size="sm"
                  onClick={handleLogout}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  {t("logout")}
                </Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map(item => {
          const Icon = item.icon;
          return (
            <Button
              key={item.id}
              variant={activeTab === item.id ? "default" : "ghost"}
              size="sm"
              className={`nav-item ${activeTab === item.id ? "active" : ""}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon className="w-5 h-5" />
              <span className="nav-label">{item.label}</span>
            </Button>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
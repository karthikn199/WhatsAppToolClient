import { Route, Routes } from "react-router-dom";

import NewCampaign from "./components/layout/campaigns/CampaignBuilder";
import CampaignList from "./components/layout/campaigns/CampaignList";

import Dashboard from "./components/layout/dashboard/Overview";
import DashboardLayout from "./components/layout/DashboardLayout";

import Login from "./components/layout/auth/Login";
import ContactList from "./components/layout/contacts/ContactList";
import WhatsAppSettings from "./components/layout/settings/WhatsAppSettings";
import WhatsAppMessenger from "./components/layout/WhatsAppMessenger/WhatsAppMessenger";
import { AuthProvider } from "./contexts/AuthContext";
import BulkEmailSender from "./components/layout/EmailSender/EmailSender";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="contacts" element={<ContactList />} />
          <Route path="campaigns" element={<CampaignList />} />
          <Route path="campaigns/new" element={<NewCampaign />} />
          <Route path="WhatsAppMessenger" element={<WhatsAppMessenger />} />
          <Route path="EmailSender" element={<BulkEmailSender />} />
          <Route path="settings" element={<WhatsAppSettings />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;

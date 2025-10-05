import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Home, Map, Users, Calendar, Bell, CreditCard, 
  Menu, X, LogOut, User as UserIcon
} from "lucide-react";
import { User } from "@/entities/User";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const navigationItems = [
  { title: "Página Inicial", url: createPageUrl("Home"), icon: Home },
  { title: "Mapa da Cidade", url: createPageUrl("Map"), icon: Map },
  { title: "Médicos Parceiros", url: createPageUrl("Doctors"), icon: Users },
  { title: "Agendamento", url: createPageUrl("Appointments"), icon: Calendar },
  { title: "Lembretes", url: createPageUrl("Reminders"), icon: Bell },
  { title: "Assinaturas", url: createPageUrl("Subscriptions"), icon: CreditCard },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);
    } catch (error) {
      console.log("User not logged in");
    }
  };

  const handleLogout = async () => {
    await User.logout();
    window.location.reload();
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-gray-50 to-green-50">
        <style>{`
          :root {
            --vitalife-primary: #2D5016;
            --vitalife-secondary: #4A7C3D;
            --vitalife-accent: #6FA957;
            --vitalife-light: #E8F5E9;
          }
        `}</style>
        
        <Sidebar className="border-r border-gray-200 bg-white">
          <SidebarHeader className="border-b border-gray-200 p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-white">V</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">VitaLife</h2>
                <p className="text-xs text-gray-500">Sua saúde em primeiro lugar</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-3">
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        className={`rounded-lg mb-1 transition-all duration-200 ${
                          location.pathname === item.url 
                            ? 'bg-green-100 text-green-700 shadow-sm' 
                            : 'hover:bg-gray-100'
                        }`}
                      >
                        <Link to={item.url} className="flex items-center gap-3 px-4 py-3">
                          <item.icon className="w-5 h-5" />
                          <span className="font-medium">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-gray-200 p-4">
            {user ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                    <UserIcon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm truncate">
                      {user.full_name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Sair
                </button>
              </div>
            ) : (
              <button
                onClick={() => User.login()}
                className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                Fazer Login
              </button>
            )}
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col">
          <header className="bg-white border-b border-gray-200 px-6 py-4 md:hidden">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-gray-100 p-2 rounded-lg transition-colors" />
              <h1 className="text-xl font-bold text-green-700">VitaLife</h1>
            </div>
          </header>

          <div className="flex-1 overflow-auto">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}


API DOCTOR 

// JavaScript Example: Reading Entities
// Filterable fields: name, specialty, crm, photo_url
async function fetchDoctorEntities() {
    const response = await fetch(`https://app.base44.com/api/apps/68e2be3b93bbccf5dac77879/entities/Doctor`, {
        headers: {
            'api_key': '7efa358b7ea646b683b1dbfa350736f0', // or use await User.me() to get the API key
            'Content-Type': 'application/json'
        }
    });
    const data = await response.json();
    console.log(data);
}
 
// JavaScript Example: Updating an Entity
// Filterable fields: name, specialty, crm, photo_url
async function updateDoctorEntity(entityId, updateData) {
    const response = await fetch(`https://app.base44.com/api/apps/68e2be3b93bbccf5dac77879/entities/Doctor/${entityId}`, {
        method: 'PUT',
        headers: {
            'api_key': '7efa358b7ea646b683b1dbfa350736f0', // or use await User.me() to get the API key
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updateData)
    });
    const data = await response.json();
    console.log(data);
}

HEALTH FACILITY 

// JavaScript Example: Reading Entities
// Filterable fields: name, type, address, latitude, longitude, phone
async function fetchHealthFacilityEntities() {
    const response = await fetch(`https://app.base44.com/api/apps/68e2be3b93bbccf5dac77879/entities/HealthFacility`, {
        headers: {
            'api_key': '7efa358b7ea646b683b1dbfa350736f0', // or use await User.me() to get the API key
            'Content-Type': 'application/json'
        }
    });
    const data = await response.json();
    console.log(data);
}
 
// JavaScript Example: Updating an Entity
// Filterable fields: name, type, address, latitude, longitude, phone
async function updateHealthFacilityEntity(entityId, updateData) {
    const response = await fetch(`https://app.base44.com/api/apps/68e2be3b93bbccf5dac77879/entities/HealthFacility/${entityId}`, {
        method: 'PUT',
        headers: {
            'api_key': '7efa358b7ea646b683b1dbfa350736f0', // or use await User.me() to get the API key
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updateData)
    });
    const data = await response.json();
    console.log(data);
}

APPOITMENT 

// JavaScript Example: Reading Entities
// Filterable fields: doctor_id, doctor_name, doctor_specialty, appointment_date, appointment_time, status, patient_email
async function fetchAppointmentEntities() {
    const response = await fetch(`https://app.base44.com/api/apps/68e2be3b93bbccf5dac77879/entities/Appointment`, {
        headers: {
            'api_key': '7efa358b7ea646b683b1dbfa350736f0', // or use await User.me() to get the API key
            'Content-Type': 'application/json'
        }
    });
    const data = await response.json();
    console.log(data);
}

// JavaScript Example: Updating an Entity
// Filterable fields: doctor_id, doctor_name, doctor_specialty, appointment_date, appointment_time, status, patient_email
async function updateAppointmentEntity(entityId, updateData) {
    const response = await fetch(`https://app.base44.com/api/apps/68e2be3b93bbccf5dac77879/entities/Appointment/${entityId}`, {
        method: 'PUT',
        headers: {
            'api_key': '7efa358b7ea646b683b1dbfa350736f0', // or use await User.me() to get the API key
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updateData)
    });
    const data = await response.json();
    console.log(data);
}

REMINDER 

// JavaScript Example: Reading Entities
// Filterable fields: title, message, type, date, is_read, user_email
async function fetchReminderEntities() {
    const response = await fetch(`https://app.base44.com/api/apps/68e2be3b93bbccf5dac77879/entities/Reminder`, {
        headers: {
            'api_key': '7efa358b7ea646b683b1dbfa350736f0', // or use await User.me() to get the API key
            'Content-Type': 'application/json'
        }
    });
    const data = await response.json();
    console.log(data);
}

// JavaScript Example: Updating an Entity
// Filterable fields: title, message, type, date, is_read, user_email
async function updateReminderEntity(entityId, updateData) {
    const response = await fetch(`https://app.base44.com/api/apps/68e2be3b93bbccf5dac77879/entities/Reminder/${entityId}`, {
        method: 'PUT',
        headers: {
            'api_key': '7efa358b7ea646b683b1dbfa350736f0', // or use await User.me() to get the API key
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updateData)
    });
    const data = await response.json();
    console.log(data);
}

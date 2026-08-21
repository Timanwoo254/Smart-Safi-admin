import React,{useEffect} from 'react';
import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';
import {useAuthStore} from './store/authStore';
import Layout from './components/layout/Layout';
import LoginPage from './pages/dashboard/LoginPage';
import DashboardPage from './pages/dashboard/DashboardPage';
import LaundromatsPage from './pages/laundromats/LaundromatsPage';
import OrdersPage from './pages/orders/OrdersPage';
import PaymentsPage from './pages/payments/PaymentsPage';
import UsersPage from './pages/users/UsersPage';
import AnalyticsPage from './pages/analytics/AnalyticsPage';
import SettingsPage from './pages/settings/SettingsPage';
function Protected({children}){const{isAuthenticated,isLoading}=useAuthStore();if(isLoading)return<div className="min-h-screen flex items-center justify-center bg-[#E6F4EE]"><div className="text-[#0A6640] font-bold text-xl animate-pulse">Loading Smart-Safi Admin...</div></div>;return isAuthenticated?children:<Navigate to="/login" replace/>;}
export default function App(){const{init}=useAuthStore();useEffect(()=>{init();},[]);return<BrowserRouter><Routes><Route path="/login" element={<LoginPage/>}/><Route path="/" element={<Protected><Layout/></Protected>}><Route index element={<DashboardPage/>}/><Route path="laundromats" element={<LaundromatsPage/>}/><Route path="orders" element={<OrdersPage/>}/><Route path="payments" element={<PaymentsPage/>}/><Route path="users" element={<UsersPage/>}/><Route path="analytics" element={<AnalyticsPage/>}/><Route path="settings" element={<SettingsPage/>}/></Route><Route path="*" element={<Navigate to="/" replace/>}/></Routes></BrowserRouter>;}
import React,{useState} from 'react';
import {Outlet,NavLink,useNavigate} from 'react-router-dom';
import {useAuthStore} from '../../store/authStore';
import {LayoutDashboard,Building2,ShoppingBag,CreditCard,Users,BarChart3,Settings,LogOut,Menu,X} from 'lucide-react';

const NAV=[
  {to:'/',label:'Dashboard',icon:LayoutDashboard,end:true},
  {to:'/laundromats',label:'Laundromats',icon:Building2},
  {to:'/orders',label:'Orders',icon:ShoppingBag},
  {to:'/payments',label:'Payments',icon:CreditCard},
  {to:'/users',label:'Users',icon:Users},
  {to:'/analytics',label:'Analytics',icon:BarChart3},
  {to:'/settings',label:'Settings',icon:Settings},
];

function Sidebar(){
  const{user,logout}=useAuthStore();const navigate=useNavigate();
  return(
    <div className="flex flex-col h-full" style={{background:'linear-gradient(180deg, #11144B 0%, #001955 100%)'}}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
        <img src="/logo192.png" alt="Smart Safi Tech" className="w-10 h-10 object-contain rounded-xl"/>
        <div>
          <div className="font-bold text-white text-sm leading-tight">Smart Safi</div>
          <div className="text-[#357BD3] text-xs font-semibold tracking-widest uppercase">Tech · Admin</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV.map(({to,label,icon:Icon,end})=>(
          <NavLink key={to} to={to} end={end}
            className={({isActive})=>`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              isActive
                ? 'text-white font-semibold'
                : 'text-white/50 hover:text-white/90 hover:bg-white/5'
            }`}
            style={({isActive})=>isActive?{background:'linear-gradient(90deg,rgba(16,134,244,0.3),rgba(53,123,211,0.1))'}:{}}>
            <Icon size={17}/>
            {label}
          </NavLink>
        ))}
      </nav>

      {/* User + logout */}
      <div className="px-3 pb-5 border-t border-white/10 pt-4">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 mb-2">
          <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm text-white"
            style={{background:'linear-gradient(135deg,#1086F4,#357BD3)'}}>
            {user?.name?.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-white truncate">{user?.name}</div>
            <div className="text-xs text-white/40 capitalize">{user?.role}</div>
          </div>
        </div>
        <button onClick={async()=>{await logout();navigate('/login');}}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/50 hover:bg-white/5 hover:text-white/90 transition-all">
          <LogOut size={16}/>Sign Out
        </button>
      </div>
    </div>
  );
}

export default function Layout(){
  const[open,setOpen]=useState(false);
  return(
    <div className="flex h-screen overflow-hidden bg-[#F0F4FF]">
      {/* Desktop sidebar */}
      <div className="hidden lg:block w-56 flex-shrink-0 shadow-xl">
        <Sidebar/>
      </div>

      {/* Mobile overlay */}
      {open&&(
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={()=>setOpen(false)}/>
          <div className="absolute left-0 top-0 bottom-0 w-56 shadow-2xl">
            <Sidebar/>
          </div>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile topbar */}
        <div className="lg:hidden flex items-center gap-3 px-4 py-3 bg-white border-b border-gray-200 shadow-sm">
          <button onClick={()=>setOpen(true)} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
            <Menu size={20} className="text-gray-600"/>
          </button>
          <div className="flex items-center gap-2">
            <img src="/logo192.png" alt="" className="w-7 h-7 object-contain rounded-lg"/>
            <span className="font-bold text-[#11144B] text-sm">Smart Safi Admin</span>
          </div>
        </div>

        <main className="flex-1 overflow-y-auto">
          <Outlet/>
        </main>
      </div>
    </div>
  );
}

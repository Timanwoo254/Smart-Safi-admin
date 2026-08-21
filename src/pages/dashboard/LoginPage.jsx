import React,{useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useAuthStore} from '../../store/authStore';
import {Eye,EyeOff,AlertCircle} from 'lucide-react';

export default function LoginPage(){
  const[email,setEmail]=useState(''),[ password,setPassword]=useState(''),[ showPw,setShowPw]=useState(false),[ loading,setLoading]=useState(false),[ error,setError]=useState('');
  const{login}=useAuthStore();const navigate=useNavigate();

  async function handleLogin(e){
    e.preventDefault();setError('');
    if(!email||!password){setError('Fill in all fields');return;}
    setLoading(true);
    try{await login(email.trim().toLowerCase(),password);navigate('/');}
    catch(err){setError(err.response?.data?.message||err.message||'Login failed');}
    finally{setLoading(false);}
  }

  return(
    <div className="min-h-screen flex" style={{background:'linear-gradient(135deg, #11144B 0%, #001955 50%, #0D1B3E 100%)'}}>
      {/* Left panel — branding */}
      <div className="hidden lg:flex flex-1 flex-col items-center justify-center p-12">
        <img src="/logo192.png" alt="Smart Safi Tech" className="w-48 h-48 object-contain mb-8 drop-shadow-2xl"/>
        <h1 className="text-4xl font-bold text-white text-center leading-tight">Smart Safi</h1>
        <p className="text-[#357BD3] text-lg font-semibold tracking-widest mt-1 uppercase">Tech</p>
        <p className="text-white/50 text-center mt-6 max-w-xs text-sm leading-relaxed">
          The laundry marketplace platform connecting customers with laundromat partners across Kenya
        </p>
        <div className="mt-10 grid grid-cols-3 gap-6 text-center">
          {[['15%','Per-order fee'],['5%','Monthly admin'],['20%','Total take']].map(([v,l])=>(
            <div key={l} className="bg-white/5 rounded-2xl px-4 py-5 border border-white/10">
              <div className="text-2xl font-bold text-[#1086F4]">{v}</div>
              <div className="text-white/50 text-xs mt-1">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="lg:hidden flex flex-col items-center mb-8">
            <img src="/logo192.png" alt="Smart Safi Tech" className="w-24 h-24 object-contain mb-3"/>
            <h1 className="text-2xl font-bold text-white">Smart Safi</h1>
            <p className="text-[#357BD3] text-sm font-semibold tracking-widest uppercase">Tech</p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-[#0D1B3E]">Admin Portal</h2>
              <p className="text-gray-500 text-sm mt-1">Sign in to manage your platform</p>
            </div>

            {error&&(
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-5 text-red-700 text-sm">
                <AlertCircle size={16} className="flex-shrink-0"/>{error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#0D1B3E] mb-1.5">Email address</label>
                <input type="email"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1086F4] bg-gray-50 transition-all"
                  placeholder="admin@smartsafi.co.ke" value={email} onChange={e=>setEmail(e.target.value)}/>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0D1B3E] mb-1.5">Password</label>
                <div className="relative">
                  <input type={showPw?'text':'password'}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1086F4] bg-gray-50 pr-11 transition-all"
                    placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)}/>
                  <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors" onClick={()=>setShowPw(!showPw)}>
                    {showPw?<EyeOff size={18}/>:<Eye size={18}/>}
                  </button>
                </div>
              </div>
              <button type="submit" disabled={loading}
                className="w-full text-white rounded-xl py-3.5 text-sm font-bold transition-all disabled:opacity-60 active:scale-[0.98]"
                style={{background:'linear-gradient(135deg, #1086F4, #357BD3)'}}>
                {loading?'Signing in...':'Sign In to Admin'}
              </button>
            </form>
          </div>
          <p className="text-center text-white/30 text-xs mt-6">Smart Safi Tech · Admin access only · v2.0</p>
        </div>
      </div>
    </div>
  );
}

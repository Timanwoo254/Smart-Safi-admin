import {create} from 'zustand';
import {authAPI} from '../services/api';
export const useAuthStore=create((set)=>({
  user:null,token:null,isLoading:true,isAuthenticated:false,
  init:async()=>{const t=localStorage.getItem('admin_token');const u=localStorage.getItem('admin_user');if(t&&u)set({token:t,user:JSON.parse(u),isAuthenticated:true});set({isLoading:false});},
  login:async(email,password)=>{const r=await authAPI.login({email,password});const{user,token}=r.data.data;if(!['admin','superadmin'].includes(user.role))throw new Error('Admin access required');localStorage.setItem('admin_token',token);localStorage.setItem('admin_user',JSON.stringify(user));set({user,token,isAuthenticated:true});return user;},
  logout:async()=>{try{await authAPI.logout();}catch{}localStorage.removeItem('admin_token');localStorage.removeItem('admin_user');set({user:null,token:null,isAuthenticated:false});},
}));
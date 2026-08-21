import React,{useState,useEffect,useCallback} from 'react';
import {adminAPI} from '../../services/api';
import {Check,Ban,Trash2} from 'lucide-react';

function Badge({status}){const m={active:'bg-green-100 text-green-700',pending:'bg-amber-100 text-amber-700',suspended:'bg-red-100 text-red-700'};return<span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${m[status]||'bg-gray-100 text-gray-600'}`}>{status}</span>;}
function Tbl({headers,rows,loading}){return<div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-gray-200">{headers.map(h=><th key={h} className="text-left py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">{h}</th>)}</tr></thead><tbody>{loading?<tr><td colSpan={headers.length} className="text-center py-12 text-gray-400">Loading...</td></tr>:rows.length===0?<tr><td colSpan={headers.length} className="text-center py-12 text-gray-400">No laundromats yet -- new partners register directly from the Laundromat app.</td></tr>:rows.map((row,i)=><tr key={i} className="border-b border-gray-100 hover:bg-gray-50">{row}</tr>)}</tbody></table></div>;}
const fmt=n=>`KES ${Number(n||0).toLocaleString()}`;

// NOTE: Laundromat onboarding (business details + owner account/password) now
// happens entirely through the Laundromat app's self-service "Register" flow.
// New partners land here as 'pending' automatically. Admin's role is simply
// to review and Approve, Suspend, Reinstate, or (for mistaken/duplicate/test
// entries with no order history) Delete permanently.
export function LaundromatsPage(){
  const[laundromats,setLaundromats]=useState([]);
  const[loading,setLoading]=useState(true);
  const[filter,setFilter]=useState('');
  const[deletingId,setDeletingId]=useState(null);

  const load=useCallback(async()=>{try{const r=await adminAPI.getLaundromats(filter?{status:filter}:{});setLaundromats(r.data.data);}catch{}finally{setLoading(false);}});
  useEffect(()=>{load();},[filter]);

  async function updateStatus(id,status){try{await adminAPI.updateLaundromat(id,{status});load();}catch(e){alert('Failed: '+e.response?.data?.message);}}

  async function handleDelete(lm){
    if(!confirm(`Permanently delete "${lm.name}"? This cannot be undone. This will only succeed if the laundromat has no order history.`))return;
    setDeletingId(lm.id);
    try{
      await adminAPI.deleteLaundromat(lm.id);
      load();
    }catch(e){
      // The backend blocks deletion (409) if orders exist and suggests suspending instead
      alert(e.response?.data?.message||'Failed to delete');
    }finally{
      setDeletingId(null);
    }
  }

  return(
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Laundromats</h1>
        <p className="text-gray-500 text-sm mt-1">Review new partner sign-ups and manage active laundromats. Partners register directly through the Laundromat app.</p>
      </div>

      <div className="flex gap-2 mb-5 flex-wrap">
        {['','pending','active','suspended'].map(st=>
          <button key={st} onClick={()=>setFilter(st)} className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition-all ${filter===st?'bg-[#0A6640] text-white':'bg-white text-gray-600 border border-gray-200 hover:border-[#0A6640]'}`}>{st||'All'}</button>
        )}
      </div>

      {filter===''||filter==='pending'?
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5 text-sm text-amber-800">
          New registrations start as <strong>Pending</strong>. Review the details below, then Approve to let them appear in the customer app, or leave pending if more info is needed.
        </div>
      :null}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <Tbl headers={['Name','Owner','Area','Status','Commission','Admin Fee','GMV','Actions']} loading={loading} rows={laundromats.map(lm=>[
          <td key="n" className="py-3 px-4"><div className="font-semibold text-gray-900">{lm.name}</div><div className="text-xs text-gray-400">{lm.email}</div></td>,
          <td key="o" className="py-3 px-4 text-sm text-gray-700">{lm.owner_name}<div className="text-xs text-gray-400">{lm.phone}</div></td>,
          <td key="a" className="py-3 px-4 text-gray-600 text-sm">{lm.area||'\u2014'}</td>,
          <td key="s" className="py-3 px-4"><Badge status={lm.status}/></td>,
          <td key="c" className="py-3 px-4"><span className="font-bold text-[#0A6640]">{lm.commission_rate}%</span><div className="text-xs text-gray-400">per order</div></td>,
          <td key="af" className="py-3 px-4"><span className="font-bold text-amber-600">{lm.admin_fee_rate}%</span><div className="text-xs text-gray-400">monthly GMV</div></td>,
          <td key="g" className="py-3 px-4 font-semibold text-gray-900">{fmt(lm.total_gmv)}</td>,
          <td key="act" className="py-3 px-4">
            <div className="flex gap-1.5 flex-wrap">
              {lm.status==='pending'&&<button onClick={()=>updateStatus(lm.id,'active')} className="flex items-center gap-1 px-2.5 py-1.5 bg-green-50 text-green-700 rounded-lg text-xs font-semibold hover:bg-green-100"><Check size={12}/>Approve</button>}
              {lm.status==='active'&&<button onClick={()=>updateStatus(lm.id,'suspended')} className="flex items-center gap-1 px-2.5 py-1.5 bg-red-50 text-red-700 rounded-lg text-xs font-semibold hover:bg-red-100"><Ban size={12}/>Suspend</button>}
              {lm.status==='suspended'&&<button onClick={()=>updateStatus(lm.id,'active')} className="flex items-center gap-1 px-2.5 py-1.5 bg-green-50 text-green-700 rounded-lg text-xs font-semibold hover:bg-green-100"><Check size={12}/>Reinstate</button>}
              <button onClick={()=>handleDelete(lm)} disabled={deletingId===lm.id} className="flex items-center gap-1 px-2.5 py-1.5 bg-gray-100 text-gray-600 rounded-lg text-xs font-semibold hover:bg-red-50 hover:text-red-700 disabled:opacity-50">
                <Trash2 size={12}/>{deletingId===lm.id?'Deleting...':'Delete'}
              </button>
            </div>
          </td>
        ])}/>
      </div>
    </div>
  );
}

export default LaundromatsPage;

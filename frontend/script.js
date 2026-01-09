const form = document.getElementById('complaintForm');
const employeeIdEl = document.getElementById('employeeId');
const categoryEl = document.getElementById('category');
const descriptionEl = document.getElementById('description');
const formMsg = document.getElementById('formMsg');
const loadBtn = document.getElementById('loadBtn');
const clearBtn = document.getElementById('clearBtn');
const emptyState = document.getElementById('emptyState');
const tableWrap = document.getElementById('tableWrap');
const complaintsTbody = document.getElementById('complaintsTbody');

function showError(elId, message){
  const errEl = document.getElementById('err-' + elId);
  errEl.textContent = message;
  errEl.classList.add('invalid-show');
}
function clearErrors(){
  ['employeeId','category','description'].forEach(id=>{
    const e = document.getElementById('err-'+id);
    e.textContent = '';
    e.classList.remove('invalid-show');
  });
}

form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  clearErrors();
  formMsg.textContent = '';
  const employeeId = employeeIdEl.value.trim();
  const category = categoryEl.value.trim();
  const description = descriptionEl.value.trim();
  let ok = true;
  if(!employeeId){ showError('employeeId','Employee ID is required'); ok=false }
  if(!category){ showError('category','Please select a category'); ok=false }
  if(!description){ showError('description','Description is required'); ok=false }
  if(!ok) return;

  const payload = { employeeId, category, description };
  try{
    const res = await fetch('/complaints', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(payload)
    });
    if(res.ok){
      const data = await res.json();
      formMsg.textContent = 'Complaint registered ✅';
      formMsg.classList.add('text-success');
      form.reset();
      // cosmetic flash
      setTimeout(()=> formMsg.textContent = '', 2500);
      // optionally reload complaints if visible
      if(tableWrap.style.display !== 'none') loadComplaints();
    } else {
      const err = await res.json();
      formMsg.textContent = err.error || 'Error saving complaint';
      formMsg.classList.add('text-danger');
    }
  }catch(err){
    formMsg.textContent = 'Network error';
    formMsg.classList.add('text-danger');
    console.error('Submit error', err);
  }
});

loadBtn.addEventListener('click', ()=> loadComplaints());
clearBtn.addEventListener('click', ()=>{ complaintsTbody.innerHTML=''; tableWrap.style.display='none'; emptyState.style.display='flex'; });

async function loadComplaints(){
  complaintsTbody.innerHTML='';
  emptyState.style.display='none';
  try{
    const res = await fetch('/complaints');
    if(!res.ok) throw new Error('Failed to fetch');
    const data = await res.json();
    if(!data || data.length===0){
      emptyState.style.display='flex';
      tableWrap.style.display='none';
      return;
    }
    tableWrap.style.display='block';
    data.forEach((c, idx)=>{
      const tr = document.createElement('tr');
      tr.classList.add('hidden-row');
      tr.innerHTML = `
        <td>${c.complaintId}</td>
        <td>${c.employeeId}</td>
        <td>${c.category}</td>
        <td class="text-truncate" style="max-width:220px">${escapeHtml(c.description)}</td>
        <td>${new Date(c.date).toLocaleString()}</td>
        <td><span class="success-badge">${c.status}</span></td>
      `;
      complaintsTbody.appendChild(tr);
      // animate in
      setTimeout(()=>{ tr.classList.remove('hidden-row'); tr.classList.add('show-row'); }, 70*idx);
    });
  }catch(err){
    console.error('Load error', err);
    emptyState.style.display='flex';
    tableWrap.style.display='none';
  }
}

function escapeHtml(str){
  if(!str) return '';
  return str.replace(/[&<>"]/g, tag=> ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[tag]));
}

// Small visual enhancements on load
window.addEventListener('load', ()=>{
  setTimeout(()=> document.querySelectorAll('.card-3d').forEach(c=> c.classList.add('loaded')), 300);
});

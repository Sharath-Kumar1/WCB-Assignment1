const form = document.querySelector('#expenseForm');
const templates = {
  prescriptions: ['text|Drug name','date','date','text|Provider name','number|0.00'],
  otc: ['text|Drug name','date','number|0.00','text|Seller name','text|Reason'],
  supplies: ['text|Item name','date','select|Yes,No','text|Provider name','number|0.00','text|Seller name'],
  parking: ['text|Facility address','date','number|0.00','select|Yes,No','text|Meter number'],
  mileage: ['date','text|Medical facility','text|Workplace address','number|0'],
  fare: ['date','text|Starting point','text|Medical facility','select|Bus,Taxi','number|0.00']
};

function inputCell(spec) {
  const [type, options] = spec.split('|');
  if (type === 'select') return `<td><select>${options.split(',').map((option) => `<option>${option}</option>`).join('')}</select></td>`;
  const placeholder = options || '';
  const step = type === 'number' ? 'step="0.01" min="0"' : '';
  return `<td><input type="${type}" placeholder="${placeholder}" ${step}></td>`;
}

function addRow(section, data = []) {
  const body = document.querySelector(`[data-section="${section}"] tbody`);
  const row = document.createElement('tr');
  row.innerHTML = `${templates[section].map(inputCell).join('')}<td><button type="button" class="remove-row" aria-label="Remove expense">×</button></td>`;
  [...row.querySelectorAll('input,select')].forEach((element, index) => { if (data[index] !== undefined) element.value = data[index]; });
  body.append(row);
  updateTotal();
}

function updateTotal() {
  let total = 0;
  document.querySelectorAll('input[type="number"]').forEach((input) => {
    if (input.closest('[data-section="mileage"]')) return;
    total += Number(input.value) || 0;
  });
  document.querySelector('#totalAmount').textContent = total.toLocaleString('en-CA', { style:'currency', currency:'CAD' });
  const count = document.querySelectorAll('tbody tr').length;
  document.querySelector('#entryCount').textContent = `${count} ${count === 1 ? 'expense' : 'expenses'} added`;
}

document.querySelectorAll('.add-row').forEach((button) => button.addEventListener('click', () => addRow(button.closest('.expense-section').dataset.section)));
form.addEventListener('click', (event) => { if (event.target.closest('.remove-row')) { event.target.closest('tr').remove(); updateTotal(); } });
form.addEventListener('input', updateTotal);
document.querySelector('#loadSample').addEventListener('click', () => {
  document.querySelector('#workerName').value = 'Madeleine Willson';
  addRow('prescriptions',['Naproxen','2024-02-28','2024-02-29','Dr. Best','20']);
  addRow('otc',['Advil','2024-03-28','8','Shoppers Drug Mart','Pain']);
  addRow('supplies',['Tensor','2024-02-28','Yes','Dr. Best','10','Shoppers Drug Mart']);
  addRow('parking',['333 St Mary Ave, Winnipeg','2024-03-28','10','Yes','12245']);
  addRow('mileage',['2024-03-28','HSC, 820 Sherbrook St','WCB, 333 Broadway','20']);
  addRow('fare',['2024-03-28','HSC Winnipeg Women’s Hospital','665 William Ave, Winnipeg','Bus','3']);
});
form.addEventListener('submit', (event) => { event.preventDefault(); const message = document.querySelector('#formMessage'); if (!document.querySelector('#privacy').checked) { message.textContent = 'Please confirm the Privacy Notice first.'; return; } message.textContent = '✓ Expense request submitted successfully.'; });
document.querySelector('#printButton').addEventListener('click', () => window.print());
Object.keys(templates).forEach((section) => addRow(section));

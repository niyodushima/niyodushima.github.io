const form = document.getElementById('transaction-form');
const ctx = document.getElementById('summaryChart').getContext('2d');

let summary = { Jan:{income:0,expense:0}, Feb:{income:0,expense:0}, Mar:{income:0,expense:0} };

form.addEventListener('submit', e => {
  e.preventDefault();
  const type = document.getElementById('type').value;
  const category = document.getElementById('category').value;
  const amount = Number(document.getElementById('amount').value);
  const note = document.getElementById('note').value;

  // For demo, always add to January
  if(type === 'income') summary.Jan.income += amount;
  else summary.Jan.expense += amount;

  chart.update();
  form.reset();
});

const chart = new Chart(ctx, {
  type: 'bar',
  data: {
    labels: Object.keys(summary),
    datasets: [
      { label:'Income', data:Object.values(summary).map(m=>m.income), backgroundColor:'#2c7a7b' },
      { label:'Expense', data:Object.values(summary).map(m=>m.expense), backgroundColor:'#e53e3e' }
    ]
  },
  options: { responsive:true, plugins:{ legend:{ position:'bottom' } } }
});

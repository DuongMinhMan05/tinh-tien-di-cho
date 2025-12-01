const fruitForm = document.getElementById('fruitForm');
const fruitNameInput = document.getElementById('fruitName');
const fruitPriceInput = document.getElementById('fruitPrice');
const fruitTableBody = document.getElementById('fruitTableBody');
const fruitSelect = document.getElementById('fruitSelect');
const weightInput = document.getElementById('weightInput');
const calcBtn = document.getElementById('calcBtn');
const resultDiv = document.getElementById('result');
const toastBox = document.getElementById('toast');
const invoiceSection = document.getElementById('invoiceSection');
const invoiceBody = document.getElementById('invoiceBody');
const invoiceTotal = document.getElementById('invoiceTotal');
const clearInvoiceBtn = document.getElementById('clearInvoiceBtn');
const printInvoiceBtn = document.getElementById('printInvoiceBtn');
const customerPayInput = document.getElementById('customerPay');
const changeAmountSpan = document.getElementById('changeAmount');

const fruits = [];
let invoiceItems = [];

function formatNumber(n) {
  return Math.round(n).toLocaleString('vi-VN');
}

function showToast(message, type = 'info', duration = 3000) {
  const toast = document.createElement('div');
  toast.classList.add('toast-msg', type);
  
  let icon = '';
  let title = '';
  
  switch(type) {
    case 'success':
      icon = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--success)"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>';
      title = 'Thành công';
      break;
    case 'danger':
      icon = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--danger)"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>';
      title = 'Lỗi / Xóa';
      break;
    default:
      icon = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--primary)"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>';
      title = 'Thông báo';
  }

  toast.innerHTML = `
    <div class="toast-icon">${icon}</div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-text">${message}</div>
    </div>
    <div class="toast-close" onclick="this.parentElement.remove()">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </div>
    <div class="toast-progress">
      <div class="toast-progress-bar" style="animation-duration: ${duration}ms"></div>
    </div>
  `;

  toastBox.appendChild(toast);

  // Tự động xóa sau thời gian duration
  setTimeout(() => {
    toast.style.animation = 'fadeOutRight 0.5s forwards';
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }, duration);
}

function saveFruits() {
  try { localStorage.setItem('fruits', JSON.stringify(fruits)); } catch {}
  try { localStorage.setItem('invoice', JSON.stringify(invoiceItems)); } catch {}
}
function loadFruits() {
  try {
    const data = JSON.parse(localStorage.getItem('fruits') || '[]');
    if (Array.isArray(data)) {
      fruits.splice(0, fruits.length, ...data.filter(f => f && f.name && f.price > 0));
    }
  } catch {}
  try {
    const iv = JSON.parse(localStorage.getItem('invoice') || '[]');
    if (Array.isArray(iv)) {
      invoiceItems.splice(0, invoiceItems.length,
        ...iv.filter(x => x && x.name && x.unitPrice > 0 && x.weight > 0));
    }
  } catch {}
}
// Hàm render danh sách trái cây
function renderFruits() {
  fruitTableBody.innerHTML = '';
  fruitSelect.innerHTML = '<option value="">-- Chọn --</option>';
  
  fruits.forEach((f, i) => {
    // Render bảng
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${f.name}</td>
      <td style="text-align: right;">${f.price.toLocaleString('vi-VN')}</td>
      <td style="text-align: center;">
        <button class="delete-fruit-btn btn-delete-fruit" data-index="${i}">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          Xóa
        </button>
      </td>
    `;
    fruitTableBody.appendChild(tr);

    // Render select box
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = `${f.name} (${f.price.toLocaleString('vi-VN')} VND/kg)`;
    fruitSelect.appendChild(opt);
  });
  
  saveFruits();
}

// Thêm sự kiện click cho bảng trái cây (Event Delegation)
fruitTableBody.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-fruit-btn')) {
    const index = e.target.getAttribute('data-index');
    deleteFruit(Number(index));
  }
});

// Hàm xóa trái cây
function deleteFruit(index) {
  if (confirm(`Bạn có chắc muốn xóa "${fruits[index].name}" không?`)) {
    fruits.splice(index, 1);
    renderFruits();
    showToast('Đã xóa trái cây thành công', 'success');
  }
}

function renderInvoice() {
  invoiceBody.innerHTML = '';
  let total = 0;

  invoiceItems.forEach((item, index) => {
    total += item.total;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.name}</td>
      <td style="text-align: right;">${item.weight}</td>
      <td style="text-align: right;">${item.total.toLocaleString('vi-VN')}</td>
      <td style="text-align: center;">
        <button onclick="deleteInvoiceItem(${index})" style="background-color: #fff0f1; color: #ff4757; padding: 4px 8px; width: auto; font-size: 0.8rem;">
          Xóa
        </button>
      </td>
    `;
    invoiceBody.appendChild(tr);
  });

  invoiceTotal.textContent = total.toLocaleString('vi-VN') + ' VND';
  
  // Hiện hóa đơn nếu có món, ẩn nếu rỗng
  invoiceSection.hidden = invoiceItems.length === 0;
  
  // Tính lại tiền thừa nếu đang nhập tiền khách
  calculateChange();
}

function addToInvoice(fruitName, weight, total) {
  invoiceItems.push({ name: fruitName, weight, total });
  renderInvoice();
}

function deleteInvoiceItem(index) {
  invoiceItems.splice(index, 1);
  renderInvoice();
}

function calculateChange() {
  // Lấy tổng tiền từ text content (loại bỏ chữ VND và dấu phẩy/chấm)
  const totalText = invoiceTotal.textContent.replace(/[^\d]/g, '');
  const totalAmount = parseInt(totalText) || 0;
  
  const customerPay = parseInt(customerPayInput.value) || 0;
  const change = customerPay - totalAmount;

  if (customerPay === 0) {
    changeAmountSpan.textContent = '0 VND';
    changeAmountSpan.className = '';
    return;
  }

  if (change >= 0) {
    changeAmountSpan.textContent = change.toLocaleString('vi-VN') + ' VND';
    changeAmountSpan.classList.remove('change-negative');
  } else {
    changeAmountSpan.textContent = 'Thiếu ' + Math.abs(change).toLocaleString('vi-VN') + ' VND';
    changeAmountSpan.classList.add('change-negative');
  }
}

customerPayInput.addEventListener('input', calculateChange);

clearInvoiceBtn.addEventListener('click', () => {
  if(confirm('Bạn có chắc muốn xóa hết hóa đơn không?')) {
    invoiceItems = [];
    renderInvoice();
  }
});

fruitForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = fruitNameInput.value.trim();
  const price = Number(fruitPriceInput.value);
  if (!name || !Number.isFinite(price) || price <= 0) {
    showToast('Giá hoặc tên không hợp lệ', 'danger');
    return;
  }
  const existingIndex = fruits.findIndex(f => f.name.toLowerCase() === name.toLowerCase());
  if (existingIndex >= 0) {
    fruits[existingIndex].price = price;
    showToast(`Cập nhật giá: ${name}`, 'calc');
  } else {
    fruits.push({ name, price });
    showToast(`Đã thêm: ${name}`, 'success');
  }
  saveFruits();
  fruitNameInput.value = '';
  fruitPriceInput.value = '';
  renderFruits();
});

calcBtn.addEventListener('click', () => {
  const index = fruitSelect.value;
  const weight = parseFloat(weightInput.value);

  if (index === "" || isNaN(weight) || weight <= 0) {
    resultDiv.textContent = "Vui lòng nhập đúng thông tin!";
    return;
  }

  // Giả sử biến fruits đã được khai báo ở code cũ
  const fruit = fruits[index]; 
  const totalMoney = fruit.price * weight;
  
  resultDiv.textContent = `Kết quả: ${totalMoney.toLocaleString('vi-VN')} VND`;
  
  // Thêm vào hóa đơn
  addToInvoice(fruit.name, weight, totalMoney);
});

invoiceBody.addEventListener('click', e => {
  if (e.target.classList.contains('del-line')) {
    deleteInvoiceItem(Number(e.target.dataset.line));
  }
});
clearInvoiceBtn?.addEventListener('click', () => {
  if (!invoiceItems.length) return;
  invoiceItems.splice(0, invoiceItems.length);
  renderInvoice();
  saveFruits();
  showToast('Đã xóa toàn bộ hóa đơn', 'danger');
});

// Thêm sự kiện cho nút in hóa đơn
if (printInvoiceBtn) {
  printInvoiceBtn.addEventListener('click', () => {
    window.print();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadFruits();
  renderFruits();
  renderInvoice();
});

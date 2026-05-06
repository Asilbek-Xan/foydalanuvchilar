import users from './data.js';
const tbodyEl = document.querySelector('#userList');
const formEl = document.getElementById('c-user');

const modal = document.getElementById('editModal');
const closeBtn = document.querySelector('.close-btn');
const cancelBtn = document.querySelector('.btn-cancel');
const editForm = document.getElementById('editForm');
const editId = document.getElementById('editId');
const editName = document.getElementById('editName');
const editEmail = document.getElementById('editEmail');
const editStatus = document.getElementById('editStatus');

function updateUi(users) {
  tbodyEl.innerHTML = '';
  users.forEach((user) => {
    const statusText = user.status === 'active' ? 'active' : 'onactive';
    const statusClass = user.status === 'active' ? 'status-badge active' : 'status-badge inactive';
    
    tbodyEl.innerHTML += `
    <tr>
      <td>${user.id}</td>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td><span class="${statusClass}">${statusText}</span></td>
      <td class="actions">
        <button onclick="handleEdit(${user.id})" class="btn-edit">Tahrirlash</button>
        <button onclick="handleDelete(${user.id})" class="btn-delete">O'chirish</button>
      </td>
    </tr>
    `;
  });
}

updateUi(users);

window.handleDelete = function (id) {
  const index = users.findIndex((user) => user.id === id);
  users.splice(index, 1);
  updateUi(users);
}

window.handleEdit = function (id) {
  const user = users.find((user) => user.id === id);
  if (user) {
    editId.value = user.id;
    editName.value = user.name;
    editEmail.value = user.email;
    editStatus.checked = user.status === 'active';
    modal.style.display = 'block';
  }
}

function closeModal() {
  modal.style.display = 'none';
}

closeBtn.onclick = closeModal;
cancelBtn.onclick = closeModal;

window.onclick = function (event) {
  if (event.target === modal) {
    closeModal();
  }
}

editForm.addEventListener('submit', function (e) {
  e.preventDefault();
  
  const id = parseInt(editId.value);
  const index = users.findIndex((user) => user.id === id);
  
  users[index] = {
    id: id,
    name: editName.value,
    email: editEmail.value,
    status: editStatus.checked ? 'active' : 'inactive',
  };
  
  updateUi(users);
  closeModal();
});

formEl.addEventListener('submit', function (e) {
  e.preventDefault();
  
  const formData = new FormData(formEl);
  const newUser = {
    id: users.length ? users.at(-1).id + 1 : 1,
    name: formData.get('name'),
    email: formData.get('email'),
    status: formData.get('status') === 'on' ? 'active' : 'inactive',
  };
  
  users.push(newUser);
  updateUi(users);
  formEl.reset();
})
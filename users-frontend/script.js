const API_URL = 'http://localhost:3000/users';

function showMessage(text, type) {
  const msg = document.getElementById('message');
  msg.textContent = text;
  msg.className = `message ${type}`;

  setTimeout(() => {
    msg.className = 'message';
    msg.textContent = '';
  }, 3000);
}

async function loadUsers() {
  try {
    const response = await axios.get(API_URL);
    const users = response.data;
    renderUsers(users);
  } catch (error) {
    showMessage('Failed to load users.', 'error');
  }
}

function renderUsers(users) {
  const tbody = document.getElementById('users-body');
  tbody.innerHTML = ''; 

  if (users.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4">No users found.</td></tr>';
    return;
  }

  users.forEach(user => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${user.id}</td>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>
        <button class="edit-btn" onclick="editUser(${user.id}, '${user.name}', '${user.email}')">Edit</button>
        <button class="delete-btn" onclick="deleteUser(${user.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

async function submitForm() {
  const id    = document.getElementById('user-id').value;
  const name  = document.getElementById('user-name').value.trim();
  const email = document.getElementById('user-email').value.trim();

  if (!name || !email) {
    showMessage('Please fill in both name and email.', 'error');
    return;
  }

  try {
    if (id) {
      await axios.put(`${API_URL}/${id}`, { name, email });
      showMessage('User updated successfully!', 'success');
    } else {
      await axios.post(API_URL, { name, email });
      showMessage('User added successfully!', 'success');
    }

    clearForm();
    loadUsers();
  } catch (error) {
    showMessage('Something went wrong.', 'error');
  }
}

function editUser(id, name, email) {
  document.getElementById('user-id').value    = id;
  document.getElementById('user-name').value  = name;
  document.getElementById('user-email').value = email;
  document.getElementById('form-title').textContent  = 'Edit User';
  document.getElementById('submit-btn').textContent  = 'Update User';
  document.getElementById('cancel-btn').style.display = 'inline-block';
}

async function deleteUser(id) {
  if (!confirm('Are you sure you want to delete this user?')) return;

  try {
    await axios.delete(`${API_URL}/${id}`);
    showMessage('User deleted successfully!', 'success');
    loadUsers(); 
  } catch (error) {
    showMessage('Failed to delete user.', 'error');
  }
}

function cancelEdit() {
  clearForm();
}

function clearForm() {
  document.getElementById('user-id').value    = '';
  document.getElementById('user-name').value  = '';
  document.getElementById('user-email').value = '';
  document.getElementById('form-title').textContent  = 'Add New User';
  document.getElementById('submit-btn').textContent  = 'Add User';
  document.getElementById('cancel-btn').style.display = 'none';
}
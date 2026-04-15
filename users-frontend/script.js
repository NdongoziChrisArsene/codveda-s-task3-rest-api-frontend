// ___ Base URL of your REST API ___
const API_URL = 'http://localhost:3000/users';

// ___ Show a feedback message ___
function showMessage(text, type) {
  const msg = document.getElementById('message');
  msg.textContent = text;
  msg.className = `message ${type}`;
  // Hide message after 3 seconds
  setTimeout(() => {
    msg.className = 'message';
    msg.textContent = '';
  }, 3000);
}

// ___ READ ALL: Load and display all users __
async function loadUsers() {
  try {
    const response = await axios.get(API_URL);
    const users = response.data;
    renderUsers(users);
  } catch (error) {
    showMessage('Failed to load users.', 'error');
  }
}

// ___ Render users into the table ___
function renderUsers(users) {
  const tbody = document.getElementById('users-body');
  tbody.innerHTML = ''; // Clear existing rows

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

// ___ CREATE / UPDATE: Handle form submission ___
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
      // UPDATE — PUT request
      await axios.put(`${API_URL}/${id}`, { name, email });
      showMessage('User updated successfully!', 'success');
    } else {
      // CREATE — POST request
      await axios.post(API_URL, { name, email });
      showMessage('User added successfully!', 'success');
    }

    clearForm();
    loadUsers(); // Reload the table
  } catch (error) {
    showMessage('Something went wrong.', 'error');
  }
}

// ___ Fill form for editing ___
function editUser(id, name, email) {
  document.getElementById('user-id').value    = id;
  document.getElementById('user-name').value  = name;
  document.getElementById('user-email').value = email;
  document.getElementById('form-title').textContent  = 'Edit User';
  document.getElementById('submit-btn').textContent  = 'Update User';
  document.getElementById('cancel-btn').style.display = 'inline-block';
}

// ___ DELETE: Remove a user ___
async function deleteUser(id) {
  if (!confirm('Are you sure you want to delete this user?')) return;

  try {
    await axios.delete(`${API_URL}/${id}`);
    showMessage('User deleted successfully!', 'success');
    loadUsers(); // Reload the table
  } catch (error) {
    showMessage('Failed to delete user.', 'error');
  }
}

// ___ Cancel edit and reset form ___
function cancelEdit() {
  clearForm();
}

// ___ Clear / Reset the form ___
function clearForm() {
  document.getElementById('user-id').value    = '';
  document.getElementById('user-name').value  = '';
  document.getElementById('user-email').value = '';
  document.getElementById('form-title').textContent  = 'Add New User';
  document.getElementById('submit-btn').textContent  = 'Add User';
  document.getElementById('cancel-btn').style.display = 'none';
}
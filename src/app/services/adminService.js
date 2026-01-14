// src/services/adminService.js

// const API_URL = "http://localhost:8080/admin";
const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/admin`;

// 1. Get Admin Profile Details
export const getAdminProfile = async (token) => {
  try {
    const response = await fetch(`${API_URL}/profile/details`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching admin profile:', error);
    throw error;
  }
};

// 2. Update Admin Profile
export const updateAdminProfile = async (token, data) => {
  try {
    const response = await fetch(`${API_URL}/profile/update`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error updating admin profile:', error);
    throw error;
  }
};

// 3. Upload Profile Picture
export const uploadProfilePicture = async (token, file) => {
  try {
    const formData = new FormData();
    formData.append('profile_picture', file);
    
    const response = await fetch(`${API_URL}/profile/picture`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
        // Content-Type automatically set by browser for FormData
      },
      body: formData
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error uploading profile picture:', error);
    throw error;
  }
};

// 4. Remove Profile Picture
export const removeProfilePicture = async (token) => {
  try {
    const response = await fetch(`${API_URL}/profile/picture`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error removing profile picture:', error);
    throw error;
  }
};

// 5. Change Password
export const changeAdminPassword = async (token, currentPassword, newPassword) => {
  try {
    const response = await fetch(`${API_URL}/profile/password`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        currentPassword,
        newPassword
      })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error changing password:', error);
    throw error;
  }
};

// 6. Logout (Optional)
export const logoutAdmin = () => {
  localStorage.removeItem('adminToken');
  window.location.href = '/admin/login';
};
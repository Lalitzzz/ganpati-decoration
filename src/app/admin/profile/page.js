// src/app/admin/profile/page.js
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  getAdminProfile, 
  updateAdminProfile, 
  uploadProfilePicture, 
  removeProfilePicture, 
  changeAdminPassword 
} from '../../services/adminService';
import ProfileForm from './ProfileForm';
import PasswordForm from './PasswordForm';
import ProfileImage from './ProfileImage';

export default function AdminProfilePage() {
  const router = useRouter();
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Get token from localStorage
  const getToken = () => {
    return localStorage.getItem('adminToken');
  };

  // Fetch admin profile
  useEffect(() => {
    const fetchProfile = async () => {
      const token = getToken();
      if (!token) {
        router.push('/admin/login');
        return;
      }

      try {
        const result = await getAdminProfile(token);
        if (result.success) {
          setAdmin(result.admin);
        } else {
          setError(result.message || 'Failed to load profile');
        }
      } catch (error) {
        console.error('Error:', error);
        setError('Failed to load profile. Please try again.');
        
        // If unauthorized, redirect to login
        if (error.message.includes('401') || error.message.includes('403')) {
          localStorage.removeItem('adminToken');
          router.push('/admin/login');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  // Handle profile update
  const handleUpdateProfile = async (data) => {
    const token = getToken();
    if (!token) {
      router.push('/admin/login');
      return;
    }

    const result = await updateAdminProfile(token, data);
    if (result.success) {
      // Update local state
      setAdmin(prev => ({
        ...prev,
        ...data
      }));
    }
    return result;
  };

  // Handle image upload
  const handleUploadImage = async (file) => {
    const token = getToken();
    if (!token) {
      router.push('/admin/login');
      return;
    }

    const result = await uploadProfilePicture(token, file);
    if (result.success) {
      // Refresh profile to get new image URL
      const profileResult = await getAdminProfile(token);
      if (profileResult.success) {
        setAdmin(profileResult.admin);
      }
    }
    return result;
  };

  // Handle image removal
  const handleRemoveImage = async () => {
    const token = getToken();
    if (!token) {
      router.push('/admin/login');
      return;
    }

    const result = await removeProfilePicture(token);
    if (result.success) {
      setAdmin(prev => ({
        ...prev,
        profile_picture: ''
      }));
    }
    return result;
  };

  // Handle password change
  const handleChangePassword = async (currentPassword, newPassword) => {
    const token = getToken();
    if (!token) {
      router.push('/admin/login');
      return;
    }

    const result = await changeAdminPassword(token, currentPassword, newPassword);
    return result;
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    router.push('/admin/login');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p className="font-bold">Error</p>
          <p>{error}</p>
          <button
            onClick={() => router.push('/admin/dashboard')}
            className="mt-3 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Admin Profile</h1>
          <p className="text-gray-600">Manage your account details</p>
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={() => router.push('/admin/dashboard')}
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            Back to Dashboard
          </button>
          
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column - Profile Info & Image */}
        <div className="space-y-8">
          
          {/* Profile Info Card */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Profile Information</h2>
            
            <div className="space-y-3">
              <div className="flex">
                <span className="w-32 font-medium">Name:</span>
                <span>{admin?.name}</span>
              </div>
              
              <div className="flex">
                <span className="w-32 font-medium">Email:</span>
                <span>{admin?.email}</span>
              </div>
              
              <div className="flex">
                <span className="w-32 font-medium">Phone:</span>
                <span>{admin?.phone}</span>
              </div>
              
              <div className="flex">
                <span className="w-32 font-medium">Role:</span>
                <span className="capitalize">{admin?.role}</span>
              </div>
              
              <div className="flex">
                <span className="w-32 font-medium">Employee ID:</span>
                <span>{admin?.employee_id || 'Not set'}</span>
              </div>
              
              <div className="flex">
                <span className="w-32 font-medium">Member Since:</span>
                <span>{new Date(admin?.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Profile Image Section */}
          <div className="bg-white rounded-lg shadow p-6">
            <ProfileImage
              profilePicture={admin?.profile_picture}
              onUpload={handleUploadImage}
              onRemove={handleRemoveImage}
            />
          </div>

        </div>

        {/* Right Column - Forms */}
        <div className="space-y-8">
          
          {/* Edit Profile Form */}
          <div className="bg-white rounded-lg shadow p-6">
            <ProfileForm
              admin={admin}
              onUpdate={handleUpdateProfile}
            />
          </div>

          {/* Change Password Form */}
          <div className="bg-white rounded-lg shadow p-6">
            <PasswordForm
              onChangePassword={handleChangePassword}
            />
          </div>

        </div>

      </div>

      {/* Footer Note */}
      <div className="mt-8 text-center text-gray-500 text-sm">
        <p>Last updated: {admin?.updated_at ? new Date(admin.updated_at).toLocaleString() : 'Never'}</p>
      </div>
    </div>
  );
}
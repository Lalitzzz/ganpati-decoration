// src/app/admin/profile/ProfileImage.js
"use client";

import { useState, useRef } from 'react';
import Image from 'next/image';

export default function ProfileImage({ 
  profilePicture, 
  onUpload, 
  onRemove 
}) {
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);
  const [message, setMessage] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    if (!validTypes.includes(file.type)) {
      setMessage('Only JPG, PNG, GIF images are allowed');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setMessage('Image size should be less than 5MB');
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    if (!fileInputRef.current?.files[0]) {
      setMessage('Please select an image first');
      return;
    }

    setLoading(true);
    setMessage('');
    
    try {
      await onUpload(fileInputRef.current.files[0]);
      setPreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      setMessage('Profile picture uploaded successfully!');
    } catch (error) {
      setMessage(error.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async () => {
    if (!window.confirm('Are you sure you want to remove profile picture?')) {
      return;
    }

    setLoading(true);
    try {
      await onRemove();
      setMessage('Profile picture removed successfully!');
    } catch (error) {
      setMessage(error.message || 'Remove failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Profile Picture</h3>
      
      {message && (
        <div className={`p-3 rounded ${message.includes('success') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message}
        </div>
      )}

      {/* Current/Preview Image */}
      <div className="flex items-center space-x-6">
        <div className="relative w-32 h-32 border rounded-full overflow-hidden bg-gray-200">
          {preview ? (
            <Image
              src={preview}
              alt="Preview"
              fill
              className="object-cover"
            />
          ) : profilePicture ? (
            <Image
              src={profilePicture}
              alt="Profile"
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex items-center justify-center w-full h-full text-4xl text-gray-500">
              {admin?.name?.charAt(0) || 'A'}
            </div>
          )}
        </div>

        {/* Upload Controls */}
        <div className="space-y-3">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/jpeg,image/jpg,image/png,image/gif"
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          
          <div className="flex space-x-2">
            <button
              type="button"
              onClick={handleUpload}
              disabled={loading || !fileInputRef.current?.files?.[0]}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Uploading...' : 'Upload'}
            </button>
            
            {profilePicture && (
              <button
                type="button"
                onClick={handleRemove}
                disabled={loading}
                className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400 disabled:opacity-50"
              >
                Remove
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
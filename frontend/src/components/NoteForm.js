import React, { useState } from 'react';
import axios from 'axios';
import { FaPaperPlane, FaSpinner, FaCheck } from 'react-icons/fa';

const NoteForm = ({ onNoteAdded }) => {
  const [formData, setFormData] = useState({
    department: '',
    subject: '',
    topic: '',
    description: '',
    file: null
  });
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      file: e.target.files[0]
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.department || !formData.subject || !formData.topic || !formData.description || !formData.file) {
      alert('Please fill all fields and select a file');
      return;
    }

    setIsUploading(true);

    try {
      const data = new FormData();
      data.append('department', formData.department);
      data.append('subject', formData.subject);
      data.append('topic', formData.topic);
      data.append('description', formData.description);
      data.append('file', formData.file);

      const response = await axios.post('http://localhost:5000/api/notes', data);
      onNoteAdded(response.data);
      
      setUploadSuccess(true);
      setFormData({
        department: '',
        subject: '',
        topic: '',
        description: '',
        file: null
      });
    } catch (error) {
      console.error('Error uploading note:', error);
      alert('Error uploading note. Please try again.');
    } finally {
      setTimeout(() => {
        setIsUploading(false);
        setUploadSuccess(false);
      }, 2000);
    }
  };

  return (
    <form id="noteForm" onSubmit={handleSubmit}>
      <h2><i className="fa-solid fa-upload"></i> Upload Notes</h2>
      
      <div className="form-group">
        <label htmlFor="department">Department</label>
        <select
          id="department"
          name="department"
          value={formData.department}
          onChange={handleChange}
          required
        >
          <option value="">Select Department</option>
          <option value="CSE">Computer Science (CSE)</option>
          <option value="Electrical">Electrical Engineering</option>
          <option value="Mechanical">Mechanical Engineering</option>
          <option value="Civil">Civil Engineering</option>
          <option value="ECE">Electronics & Communication (ECE)</option>
          <option value="Chemical">Chemical Engineering</option>
        </select>
      </div>

      {/* Other form fields similar to above */}

      <button type="submit" disabled={isUploading}>
        {isUploading ? (
          uploadSuccess ? (
            <>
              <FaCheck /> Uploaded!
            </>
          ) : (
            <>
              <FaSpinner className="fa-spin" /> Uploading...
            </>
          )
        ) : (
          <>
            <FaPaperPlane /> Submit
          </>
        )}
      </button>
    </form>
  );
};

export default NoteForm;
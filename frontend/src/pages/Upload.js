import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from './db';
import '../styles/Upload.css';

const Upload = () => {
  const [formData, setFormData] = useState({
    institute: '',
    department: '',
    subject: '',
    topic: '',
    description: '',
    author: '',
    file: null
  });
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 500 * 1024 * 1024) { // 500MB limit
      alert('File size exceeds 500MB. Please choose a smaller file.');
      e.target.value = '';
      return;
    }
    setFormData({ ...formData, file });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.file) {
      alert('Please select a file');
      return;
    }

    setIsLoading(true);
    setUploadProgress(0);

    try {
      // For very large files, process in chunks
      const chunkSize = 10 * 1024 * 1024; // 10MB chunks
      const fileReader = new FileReader();
      const file = formData.file;
      const totalChunks = Math.ceil(file.size / chunkSize);
      let currentChunk = 0;
      let chunks = [];

      const readNextChunk = () => {
        const start = currentChunk * chunkSize;
        const end = Math.min(start + chunkSize, file.size);
        const chunk = file.slice(start, end);
        fileReader.readAsArrayBuffer(chunk);
      };

      fileReader.onload = async (e) => {
        chunks.push(e.target.result);
        currentChunk++;
        setUploadProgress(Math.min(100, Math.round((currentChunk / totalChunks) * 100)));

        if (currentChunk < totalChunks) {
          readNextChunk();
        } else {
          // Combine chunks and convert to base64
          const combined = new Blob(chunks, { type: file.type });
          const base64String = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result.split(',')[1]);
            reader.readAsDataURL(combined);
          });

          const newNote = {
            id: Date.now().toString(),
            institute: formData.institute,
            department: formData.department,
            subject: formData.subject,
            topic: formData.topic,
            description: formData.description,
            author: formData.author,
            fileName: file.name,
            fileType: file.type,
            fileContent: base64String,
            uploadedAt: new Date().toISOString(),
            fileSize: (file.size / (1024 * 1024)).toFixed(2) + ' MB'
          };

          await addNote(newNote);
          alert('Upload successful!');
          navigate('/browse');
        }
      };

      fileReader.onerror = () => {
        alert('Error reading file');
        setIsLoading(false);
      };

      readNextChunk();
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="upload-container">
      <h2 className="upload-title">Upload Notes (Max 500MB)</h2>
      <form onSubmit={handleSubmit} className="upload-form">
        <div className="form-group">
          <label htmlFor="institute">Institute Name</label>
          <input
            type="text"
            id="institute"
            name="institute"
            value={formData.institute}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="department">Department</label>
          <input
            type="text"
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="subject">Subject</label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="topic">Topic</label>
          <input
            type="text"
            id="topic"
            name="topic"
            value={formData.topic}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">Your Name</label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="file">Upload Notes (PDF/DOCX, max 500MB)</label>
          <input
            type="file"
            id="file"
            name="file"
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx"
            required
          />
        </div>

        {uploadProgress > 0 && (
          <div className="progress-bar">
            <div 
              className="progress" 
              style={{ width: `${uploadProgress}%` }}
            >
              {uploadProgress}%
            </div>
          </div>
        )}

        <button
          type="submit"
          className="submit-btn"
          disabled={isLoading}
        >
          {isLoading ? 'Uploading...' : 'Upload Notes'}
        </button>
      </form>
    </div>
  );
};

export default Upload;
import React from 'react';
import axios from 'axios';
import { FaDownload, FaBook } from 'react-icons/fa';

const NoteCard = ({ note }) => {
  const handleDownload = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/notes/${note._id}/download`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', note.file);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error downloading file:', error);
      alert('Error downloading file. Please try again.');
    }
  };

  return (
    <div className="note-card">
      <div className="department-tag">{note.department}</div>
      <h3><FaBook /> {note.topic}</h3>
      <p><strong>Subject:</strong> {note.subject}</p>
      <p><strong>Date Added:</strong> {new Date(note.createdAt).toLocaleDateString()}</p>
      <p><strong>Description:</strong> {note.description}</p>
      <button onClick={handleDownload} className="download-btn">
        <FaDownload /> Download {note.file}
      </button>
    </div>
  );
};

export default NoteCard;
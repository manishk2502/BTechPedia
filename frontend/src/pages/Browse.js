import React, { useState, useEffect } from 'react';
import { getAllNotes, deleteNote } from './db';
import '../styles/Browse.css';

const Browse = () => {
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    department: '',
    subject: '',
    topic: ''
  });
  const [isLoading, setIsLoading] = useState(true);

  const engineeringDepartments = [
    "CSE (Computer Science)",
    "ECE (Electronics and Communication)",
    "EEE (Electrical and Electronics)",
    "ME (Mechanical Engineering)",
    "CE (Civil Engineering)",
    "IT (Information Technology)",
    "ICE (Instrumentation and Control)",
    "AE (Aerospace Engineering)",
    "CHE (Chemical Engineering)",
    "BT (Biotechnology)",
    "Other"
  ];

  useEffect(() => {
    const loadNotes = async () => {
      try {
        const storedNotes = await getAllNotes();
        setNotes(storedNotes);
      } catch (error) {
        console.error('Error loading notes:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadNotes();
  }, []);

  const filteredNotes = notes.filter(note => {
    const searchMatch = 
      note.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.description.toLowerCase().includes(searchTerm.toLowerCase());

    const filterMatch = 
      (!filters.department || note.department === filters.department) &&
      (!filters.subject || note.subject === filters.subject) &&
      (!filters.topic || note.topic === filters.topic);

    return searchMatch && filterMatch;
  });

  const handleDownload = (note) => {
    try {
      const link = document.createElement('a');
      link.href = `data:${note.fileType};base64,${note.fileContent}`;
      link.download = note.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Download error:', error);
      alert('Failed to download file');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await deleteNote(id);
        setNotes(notes.filter(note => note.id !== id));
      } catch (error) {
        console.error('Delete error:', error);
        alert('Failed to delete note');
      }
    }
  };

  const allDepartments = [
    ...new Set([
      ...engineeringDepartments,
      ...notes.map(note => note.department).filter(Boolean)
    ])
  ];

  const subjects = [...new Set(notes.map(note => note.subject))];
  const topics = [...new Set(notes.map(note => note.topic))];

  return (
    <div className="browse-container">
      <h1 className="browse-title">Browse Notes</h1>
      
      <div className="filters-container">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search by subject, topic or description..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-group">
          <label>Department</label>
          <select
            className="filter-select"
            value={filters.department}
            onChange={(e) => setFilters({...filters, department: e.target.value})}
          >
            <option value="">All Departments</option>
            {allDepartments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Subject</label>
          <select
            className="filter-select"
            value={filters.subject}
            onChange={(e) => setFilters({...filters, subject: e.target.value})}
          >
            <option value="">All Subjects</option>
            {subjects.map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Topic</label>
          <select
            className="filter-select"
            value={filters.topic}
            onChange={(e) => setFilters({...filters, topic: e.target.value})}
          >
            <option value="">All Topics</option>
            {topics.map(topic => (
              <option key={topic} value={topic}>{topic}</option>
            ))}
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className="loading-spinner">
          <div className="spinner"></div>
        </div>
      ) : filteredNotes.length === 0 ? (
        <div className="no-results">
          <p>No notes found matching your criteria</p>
        </div>
      ) : (
        <div className="notes-grid">
          {filteredNotes.map(note => (
            <div key={note.id} className="note-card">
              <div className="note-content">
                <div className="note-header">
                  <span className="department-badge">
                    {note.department}
                  </span>
                  <span className="upload-date">
                    {new Date(note.uploadedAt).toLocaleDateString()}
                  </span>
                  <span className="file-size">{note.fileSize}</span>
                </div>
                
                <h3 className="note-subject">{note.subject}</h3>
                <h4 className="note-topic">{note.topic}</h4>
                
                <p className="note-description">{note.description}</p>
                
                <div className="note-footer">
                  <span className="note-author">By: {note.author}</span>
                  <span className="note-institute">{note.institute}</span>
                  <div className="note-actions">
                    <button
                      onClick={() => handleDownload(note)}
                      className="download-btn"
                    >
                      Download
                    </button>
                    <button
                      onClick={() => handleDelete(note.id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Browse;
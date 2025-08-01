import React, { useState, useEffect } from 'react';
import axios from 'axios';
import NoteCard from '../components/NoteCard';
import '../styles/Notes.css';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/notes', {
          params: { search: searchTerm }
        });
        setNotes(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching notes:', error);
        setLoading(false);
      }
    };

    fetchNotes();
  }, [searchTerm]);

  return (
    <div className="notes-container">
      <div className="notes-header">
        <h1>Browse Notes</h1>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search notes by department, subject or topic..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <i className="fas fa-search"></i>
        </div>
      </div>

      {loading ? (
        <div className="loading-spinner">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading notes...</p>
        </div>
      ) : notes.length > 0 ? (
        <div className="notes-grid">
          {notes.map((note) => (
            <NoteCard key={note._id} note={note} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <i className="fas fa-book-open"></i>
          <p>No notes found. {searchTerm ? 'Try a different search.' : 'Be the first to upload notes!'}</p>
        </div>
      )}
    </div>
  );
};

export default Notes;
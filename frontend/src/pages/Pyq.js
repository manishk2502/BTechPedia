import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Pyq.css';

const Pyq = () => {
  const [papers, setPapers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [semesterFilter, setSemesterFilter] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Predefined lists for filters
  const departments = [
    "CSE (Computer Science)",
    "ECE (Electronics and Communication)",
    "EEE (Electrical and Electronics)",
    "ME (Mechanical Engineering)",
    "CE (Civil Engineering)",
    "IT (Information Technology)",
    "ICE (Instrumentation and Control)",
    "Other"
  ];

  const semesters = [
    "Semester 1",
    "Semester 2",
    "Semester 3",
    "Semester 4",
    "Semester 5",
    "Semester 6",
    "Semester 7",
    "Semester 8"
  ];

  const years = Array.from({length: 10}, (_, i) => new Date().getFullYear() - i);

  useEffect(() => {
    const fetchPapers = async () => {
      try {
        const response = await axios.get('/api/pyq');
        setPapers(response.data);
      } catch (error) {
        console.error('Error fetching papers:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPapers();
  }, []);

  const filteredPapers = papers.filter(paper => {
    const matchesSearch = 
      paper.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paper.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paper.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = 
      departmentFilter === '' || paper.department === departmentFilter;
    
    const matchesSubject = 
      subjectFilter === '' || paper.subject === subjectFilter;
    
    const matchesYear = 
      yearFilter === '' || paper.year.toString() === yearFilter;
    
    const matchesSemester = 
      semesterFilter === '' || paper.semester === semesterFilter;
    
    return matchesSearch && matchesDepartment && matchesSubject && matchesYear && matchesSemester;
  });

  const downloadFile = async (filePath, fileName) => {
    try {
      const response = await axios.get(`/api/pyq/download/${filePath}`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error downloading file:', error);
    }
  };

  const subjects = [...new Set(papers.map(paper => paper.subject))];

  return (
    <div className="pyq-container">
      <h1 className="pyq-title">Previous Year Question Papers</h1>
      
      <div className="filters-container">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search by subject, code or description..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-row">
          <div className="filter-group">
            <label>Department</label>
            <select
              className="filter-select"
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
            >
              <option value="">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Subject</label>
            <select
              className="filter-select"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
            >
              <option value="">All Subjects</option>
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Year</label>
            <select
              className="filter-select"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
            >
              <option value="">All Years</option>
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Semester</label>
            <select
              className="filter-select"
              value={semesterFilter}
              onChange={(e) => setSemesterFilter(e.target.value)}
            >
              <option value="">All Semesters</option>
              {semesters.map(sem => (
                <option key={sem} value={sem}>{sem}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="loading-spinner">
          <div className="spinner"></div>
        </div>
      ) : filteredPapers.length === 0 ? (
        <div className="no-results">
          <p>No papers found matching your criteria</p>
        </div>
      ) : (
        <div className="papers-grid">
          {filteredPapers.map(paper => (
            <div key={paper._id} className="paper-card">
              <div className="paper-content">
                <div className="paper-header">
                  <span className="department-badge">
                    {paper.department}
                  </span>
                  <span className="year-badge">
                    {paper.year}
                  </span>
                </div>
                
                <h3 className="paper-subject">{paper.subject}</h3>
                <div className="paper-meta">
                  <span className="paper-code">{paper.code}</span>
                  <span className="paper-semester">{paper.semester}</span>
                </div>
                
                <p className="paper-description">{paper.description}</p>
                
                <div className="paper-footer">
                  <button
                    onClick={() => downloadFile(paper.filePath, paper.fileName)}
                    className="download-btn"
                  >
                    Download Paper
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Pyq;
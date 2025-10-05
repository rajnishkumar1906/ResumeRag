import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/Appcontext';
import { useNavigate } from 'react-router-dom';

const Jobs = () => {
  const navigate = useNavigate();
  // Destructure isLoggedIn and backendUrl (which is "") from context
  const { isLoggedIn, backendUrl } = useContext(AppContext);

  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    salary: '', // Added salary field as per your model
    last_date: '', // Added last_date field as per your model
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  // 🔒 Authorization check — redirect to login if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login', { replace: true });
    }
  }, [isLoggedIn, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const token = localStorage.getItem("authToken");

    if (!token) {
        setError("User not authenticated. Please log in.");
        return;
    }
    
    // Convert applyUrl to salary and add a placeholder last_date for the API
    const apiData = {
        ...formData,
        // Assuming you might use the applyUrl input field to capture the salary or simply update the schema
        // based on your Django model fields (title, description, location, company, salary, last_date).
        // I've added input fields for salary and last_date below, so we'll use those.
        
        // Ensure required fields for the Django model are present
        // Since the Django model requires 'last_date', let's ensure it's not empty.
        // If the user doesn't enter one, we'll default to a date far in the future for dev
        last_date: formData.last_date || '2099-12-31', 
    };
    
    // Remove the old 'applyUrl' property if you use 'last_date' and 'salary' instead
    delete apiData.applyUrl; 

    try {
      // Use relative path: /jobs/post/ (as defined in core/urls.py)
      const response = await fetch(`${backendUrl}/jobs/post/`, { 
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Token ${token}`, // Pass token for DRF Token Authentication
        },
        body: JSON.stringify(apiData),
      });

      if (!response.ok) {
        // Parse error message from Django response if available
        const errorData = await response.json();
        // Django serializer errors will be complex objects; display a generic error
        const message = errorData.detail || JSON.stringify(errorData);
        throw new Error(`Failed to post job: ${message}`);
      }
      
      // Clear form and show success message
      setFormData({
        title: '',
        company: '',
        location: '',
        description: '',
        salary: '',
        last_date: '',
      });
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000); // Clear success message after 5 seconds

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto bg-white shadow-xl rounded-xl mt-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Post a New Job</h1>
      <p className="text-gray-600 mb-6">Fill out the form below to add a new job listing to your platform.</p>

      {isSubmitted ? (
        <div className="mt-6 p-4 bg-green-100 text-green-800 border border-green-300 rounded-lg shadow-md">
          <p className="font-semibold">Job posted successfully! Thank you for the contribution.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
              Job Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="mt-1 p-3 w-full border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div className='flex gap-4'>
            <div className='w-1/2'>
                <label htmlFor="company" className="block text-sm font-medium text-gray-700">
                  Company Name
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  className="mt-1 p-3 w-full border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                />
            </div>
            <div className='w-1/2'>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                  Location
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="mt-1 p-3 w-full border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                />
            </div>
          </div>
          
          <div className='flex gap-4'>
            <div className='w-1/2'>
                <label htmlFor="salary" className="block text-sm font-medium text-gray-700">
                  Salary (e.g., $80k - $120k)
                </label>
                <input
                  type="text"
                  id="salary"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  className="mt-1 p-3 w-full border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                />
            </div>
            <div className='w-1/2'>
                <label htmlFor="last_date" className="block text-sm font-medium text-gray-700">
                  Application Deadline
                </label>
                <input
                  type="date"
                  id="last_date"
                  name="last_date"
                  value={formData.last_date}
                  onChange={handleChange}
                  required
                  className="mt-1 p-3 w-full border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                />
            </div>
          </div>


          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
              Job Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="6"
              className="mt-1 p-3 w-full border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>


          {error && (
            <div className="mt-4 p-4 bg-red-100 text-red-800 border border-red-300 rounded-lg shadow-md">
              <p className="font-medium">Error: {error}</p>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 px-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition duration-150 focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50"
          >
            Post Job
          </button>
        </form>
      )}
    </div>
  );
};

export default Jobs;
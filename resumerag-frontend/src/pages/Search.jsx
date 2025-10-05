import React, { useState, useMemo } from 'react';

const demoResumes = [
  {
    id: 1,
    name: 'Alice Johnson',
    role: 'Frontend Developer',
    skills: [
      { name: 'React', level: 4 },
      { name: 'CSS', level: 3 },
      { name: 'JavaScript', level: 4 },
    ],
  },
  {
    id: 2,
    name: 'Bob Smith',
    role: 'Backend Developer',
    skills: [
      { name: 'Node.js', level: 5 },
      { name: 'Express', level: 4 },
      { name: 'MongoDB', level: 4 },
    ],
  },
  {
    id: 3,
    name: 'Carol Lee',
    role: 'Full Stack Developer',
    skills: [
      { name: 'React', level: 4 },
      { name: 'Node.js', level: 4 },
      { name: 'GraphQL', level: 3 },
    ],
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'UI/UX Designer',
    skills: [
      { name: 'Figma', level: 5 },
      { name: 'Sketch', level: 4 },
      { name: 'Adobe XD', level: 4 },
    ],
  },
  {
    id: 5,
    name: 'Eve Davis',
    role: 'Data Scientist',
    skills: [
      { name: 'Python', level: 5 },
      { name: 'Pandas', level: 4 },
      { name: 'Machine Learning', level: 5 },
    ],
  },
  {
    id: 6,
    name: 'Frank Moore',
    role: 'Frontend Developer',
    skills: [
      { name: 'Vue.js', level: 4 },
      { name: 'CSS', level: 4 },
      { name: 'JavaScript', level: 4 },
    ],
  },
  {
    id: 7,
    name: 'Grace Lee',
    role: 'Backend Developer',
    skills: [
      { name: 'Node.js', level: 5 },
      { name: 'Express', level: 4 },
      { name: 'MongoDB', level: 4 },
    ],
  },
  {
    id: 8,
    name: 'Hannah White',
    role: 'Full Stack Developer',
    skills: [
      { name: 'React', level: 4 },
      { name: 'Node.js', level: 4 },
      { name: 'GraphQL', level: 3 },
    ],
  },
  {
    id: 9,
    name: 'Ivy Brown',
    role: 'UI/UX Designer',
    skills: [
      { name: 'Figma', level: 5 },
      { name: 'Sketch', level: 4 },
      { name: 'Adobe XD', level: 4 },
    ],
  },
  {
    id: 10,
    name: 'Jack Black',
    role: 'Data Scientist',
    skills: [
      { name: 'Python', level: 5 },
      { name: 'Pandas', level: 4 },
      { name: 'Machine Learning', level: 5 },
    ],
  },
];

const Search = () => {
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const resumesPerPage = 5;

  const filteredResumes = useMemo(() => {
    const lowercasedQuery = query.toLowerCase();
    const filtered = demoResumes.filter(resume => {
      const matchesQuery =
        resume.name.toLowerCase().includes(lowercasedQuery) ||
        resume.role.toLowerCase().includes(lowercasedQuery) ||
        resume.skills.some(skill =>
          skill.name.toLowerCase().includes(lowercasedQuery)
        );
      const matchesRole = roleFilter
        ? resume.role.toLowerCase() === roleFilter.toLowerCase()
        : true;
      return matchesQuery && matchesRole;
    });

    const sorted = filtered.sort((a, b) => {
      const skillCountA = a.skills.length;
      const skillCountB = b.skills.length;
      return sortOrder === 'asc'
        ? skillCountA - skillCountB
        : skillCountB - skillCountA;
    });

    return sorted;
  }, [query, roleFilter, sortOrder]);

  const paginatedResumes = useMemo(() => {
    const startIndex = (currentPage - 1) * resumesPerPage;
    return filteredResumes.slice(startIndex, startIndex + resumesPerPage);
  }, [filteredResumes, currentPage]);

  const totalPages = Math.ceil(filteredResumes.length / resumesPerPage);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-semibold text-gray-800 mb-4">AI Resume Search</h1>
      <p className="text-gray-600 mb-6">Find resumes by name, role, or skill.</p>

      <div className="mb-4">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search resumes..."
          className="w-full p-3 pl-10 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="mb-4">
        <select
          value={roleFilter}
          onChange={e => setRoleFilter(e.target.value)}
          className="w-full p-3 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All Roles</option>
          <option value="Frontend Developer">Frontend Developer</option>
          <option value="Backend Developer">Backend Developer</option>
          <option value="Full Stack Developer">Full Stack Developer</option>
          <option value="UI/UX Designer">UI/UX Designer</option>
          <option value="Data Scientist">Data Scientist</option>
        </select>
      </div>

      <div className="mb-4">
        <select
          value={sortOrder}
          onChange={e => setSortOrder(e.target.value)}
          className="w-full p-3 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="asc">Sort by Skill Count (Ascending)</option>
          <option value="desc">Sort by Skill Count (Descending)</option>
        </select>
      </div>

      <div className="space-y-4">
        {paginatedResumes.map(resume => (
          <div
            key={resume.id}
            className="p-4 border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300"
          >
            <h2 className="text-xl font-semibold text-gray-800">{resume.name}</h2>
            <p className="text-gray-600">{resume.role}</p>
            <p className="mt-2 text-sm text-gray-500">
              Skills:{' '}
              {resume.skills
                .map(skill => `${skill.name} (Level ${skill.level})`)
                .join(', ')}
            </p>
          </div>
        ))}
      </div>

      {filteredResumes.length > resumesPerPage && (
        <div className="mt-6 flex justify-between items-center">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Search;

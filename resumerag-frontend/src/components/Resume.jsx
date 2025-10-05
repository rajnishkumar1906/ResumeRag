import React from "react";

const Resume = ({ candidate }) => {
  if (!candidate) return null;

  const {
    name = "Name not available",
    email = "Email not available",
    phone = "Phone not available",
    location = "Location not available",
    linkedin,
    github,
    experience_text,
    experience_years,
    skills = [],
    projects = [],
    achievements = [],
    summary = "No summary available",
  } = candidate;

  return (
    <div className="max-w-3xl mx-auto mt-4 p-6 bg-white shadow-2xl rounded-2xl border border-gray-100">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b pb-4 mb-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">{name}</h2>
          <p className="text-gray-600">{location}</p>
        </div>
        <div className="text-left md:text-right mt-2 md:mt-0">
          <p className="text-gray-700">{email}</p>
          <p className="text-gray-700">{phone}</p>
        </div>
      </div>

      {/* Links */}
      <div className="flex flex-wrap gap-4 mb-6 text-sm text-blue-600">
        {linkedin && (
          <a href={linkedin} target="_blank" rel="noreferrer" className="hover:underline">
            🔗 LinkedIn
          </a>
        )}
        {github && (
          <a href={github} target="_blank" rel="noreferrer" className="hover:underline">
            💻 GitHub
          </a>
        )}
      </div>

      {/* Summary */}
      <section className="mb-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Profile Summary</h3>
        <p className="text-gray-700 leading-relaxed">{summary}</p>
      </section>

      {/* Experience */}
      <section className="mb-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Experience</h3>
        <p className="text-gray-700">
          {experience_text || "No experience"} ({experience_years || 0} yrs)
        </p>
      </section>

      {/* Skills */}
      {skills && skills.length > 0 && (
        <section className="mb-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {(Array.isArray(skills)
              ? skills
              : typeof skills === "string"
              ? skills.split(",")
              : Object.values(skills).flat()
            ).map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-full border border-blue-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <section className="mb-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Projects</h3>
          <div className="space-y-3">
            {projects.map((proj, idx) => (
              <div key={idx} className="p-3 bg-gray-50 border rounded-lg">
                <h4 className="font-semibold text-gray-800">{proj.name}</h4>
                <p className="text-gray-700 text-sm">{proj.description}</p>
                {proj.tech && <p className="text-gray-500 text-xs italic mt-1">Tech: {proj.tech}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Achievements */}
      {achievements && achievements.length > 0 && (
        <section className="mb-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Achievements</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            {achievements.map((ach, idx) => (
              <li key={idx}>{ach}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default Resume;

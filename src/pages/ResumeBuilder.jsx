
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

const defaultPersonalInfo = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  jobTitle: '',
  summary: '',
  skills: ''
}

const defaultEducation = [
  {
    id: 1,
    degree: '',
    institution: '',
    graduationYear: ''
  }
]

const defaultProjects = [
  {
    id: 1,
    projectName: '',
    projectTech: '',
    projectDescription: '',
    projectLink: ''
  }
]

const defaultExperience = [
  {
    id: 1,
    experienceRole: '',
    experienceCompany: '',
    experienceDuration: '',
    experienceDescription: ''
  }
]

function getSavedData(key, defaultValue) {
  try {
    const savedData = localStorage.getItem(key)
    return savedData ? JSON.parse(savedData) : defaultValue
  } catch {
    return defaultValue
  }
}

function ResumeBuilder() {
  const { user, isLoggedIn } = useAuth()

  // Each account gets its own LocalStorage keys.
  // Guest Mode uses separate guest keys.
  const accountKey =
    isLoggedIn && user?.email
      ? encodeURIComponent(user.email.toLowerCase())
      : 'guest'

  const storageKeys = {
    personalInfo: `careerOS_resume_${accountKey}_personalInfo`,
    education: `careerOS_resume_${accountKey}_education`,
    projects: `careerOS_resume_${accountKey}_projects`,
    experience: `careerOS_resume_${accountKey}_experience`
  }

  const [personalInfo, setPersonalInfo] = useState(() =>
    getSavedData(storageKeys.personalInfo, defaultPersonalInfo)
  )

  const [educationList, setEducationList] = useState(() =>
    getSavedData(storageKeys.education, defaultEducation)
  )

  const [projectList, setProjectList] = useState(() =>
    getSavedData(storageKeys.projects, defaultProjects)
  )

  const [experienceList, setExperienceList] = useState(() =>
    getSavedData(storageKeys.experience, defaultExperience)
  )

  // Tracks which account's data is currently loaded.
  const [loadedAccountKey, setLoadedAccountKey] = useState(accountKey)

  // Load the correct resume whenever the account changes.
  useEffect(() => {
    setPersonalInfo(
      getSavedData(storageKeys.personalInfo, defaultPersonalInfo)
    )

    setEducationList(
      getSavedData(storageKeys.education, defaultEducation)
    )

    setProjectList(
      getSavedData(storageKeys.projects, defaultProjects)
    )

    setExperienceList(
      getSavedData(storageKeys.experience, defaultExperience)
    )

    setLoadedAccountKey(accountKey)
  }, [accountKey])

  // Save only after the correct account's data has loaded.
  useEffect(() => {
    if (loadedAccountKey !== accountKey) return

    localStorage.setItem(
      storageKeys.personalInfo,
      JSON.stringify(personalInfo)
    )
  }, [personalInfo, accountKey, loadedAccountKey])

  useEffect(() => {
    if (loadedAccountKey !== accountKey) return

    localStorage.setItem(
      storageKeys.education,
      JSON.stringify(educationList)
    )
  }, [educationList, accountKey, loadedAccountKey])

  useEffect(() => {
    if (loadedAccountKey !== accountKey) return

    localStorage.setItem(
      storageKeys.projects,
      JSON.stringify(projectList)
    )
  }, [projectList, accountKey, loadedAccountKey])

  useEffect(() => {
    if (loadedAccountKey !== accountKey) return

    localStorage.setItem(
      storageKeys.experience,
      JSON.stringify(experienceList)
    )
  }, [experienceList, accountKey, loadedAccountKey])

  const handleDownloadPDF = () => {
    window.print()
  }

  // Update personal information
  const handleChange = (e) => {
    const { name, value } = e.target

    setPersonalInfo((prevInfo) => ({
      ...prevInfo,
      [name]: value
    }))
  }

  // Education functions
  const addEducation = () => {
    setEducationList((prevList) => [
      ...prevList,
      {
        id: Date.now(),
        degree: '',
        institution: '',
        graduationYear: ''
      }
    ])
  }

  const handleEducationChange = (id, e) => {
    const { name, value } = e.target

    setEducationList((prevList) =>
      prevList.map((education) =>
        education.id === id
          ? { ...education, [name]: value }
          : education
      )
    )
  }

  const removeEducation = (id) => {
    setEducationList((prevList) =>
      prevList.filter((education) => education.id !== id)
    )
  }

  // Project functions
  const addProject = () => {
    setProjectList((prevList) => [
      ...prevList,
      {
        id: Date.now(),
        projectName: '',
        projectTech: '',
        projectDescription: '',
        projectLink: ''
      }
    ])
  }

  const handleProjectChange = (id, e) => {
    const { name, value } = e.target

    setProjectList((prevList) =>
      prevList.map((project) =>
        project.id === id
          ? { ...project, [name]: value }
          : project
      )
    )
  }

  const removeProject = (id) => {
    setProjectList((prevList) =>
      prevList.filter((project) => project.id !== id)
    )
  }

  // Experience functions
  const addExperience = () => {
    setExperienceList((prevList) => [
      ...prevList,
      {
        id: Date.now(),
        experienceRole: '',
        experienceCompany: '',
        experienceDuration: '',
        experienceDescription: ''
      }
    ])
  }

  const handleExperienceChange = (id, e) => {
    const { name, value } = e.target

    setExperienceList((prevList) =>
      prevList.map((experience) =>
        experience.id === id
          ? { ...experience, [name]: value }
          : experience
      )
    )
  }

  const removeExperience = (id) => {
    setExperienceList((prevList) =>
      prevList.filter((experience) => experience.id !== id)
    )
  }

  return (
    <div>
      {/* Page Heading */}
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-gray-900">
          Resume Builder
        </h1>

        <p className="text-sm text-gray-500 mt-2">
          Create a professional resume and preview it in real time.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Resume Form */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">

          {/* Personal Information */}
          <h2 className="text-lg font-semibold text-gray-800 mb-5">
            Personal Information
          </h2>

          <div className="space-y-4">

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="fullName"
                value={personalInfo.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Job Title
              </label>

              <input
                type="text"
                name="jobTitle"
                value={personalInfo.jobTitle}
                onChange={handleChange}
                placeholder="e.g. Frontend Developer"
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={personalInfo.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={personalInfo.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>

              <input
                type="text"
                name="location"
                value={personalInfo.location}
                onChange={handleChange}
                placeholder="e.g. Hyderabad, India"
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Professional Summary
              </label>

              <textarea
                name="summary"
                value={personalInfo.summary}
                onChange={handleChange}
                placeholder="Write a short professional summary..."
                rows="4"
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              />
            </div>

            {/* Education */}
            <div className="border-t border-gray-100 pt-5 mt-5">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Education
              </h2>

              {educationList.map((education, index) => (
                <div
                  key={education.id}
                  className="border border-gray-200 rounded-lg p-4 mb-4"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-semibold text-gray-800">
                      Education {index + 1}
                    </h3>

                    {educationList.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeEducation(education.id)}
                        className="text-sm text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="space-y-4">
                    <input
                      type="text"
                      name="degree"
                      value={education.degree}
                      onChange={(e) => handleEducationChange(education.id, e)}
                      placeholder="Degree"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <input
                      type="text"
                      name="institution"
                      value={education.institution}
                      onChange={(e) => handleEducationChange(education.id, e)}
                      placeholder="Institution"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <input
                      type="text"
                      name="graduationYear"
                      value={education.graduationYear}
                      onChange={(e) => handleEducationChange(education.id, e)}
                      placeholder="Graduation Year"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addEducation}
                className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
              >
                + Add Education
              </button>
            </div>

            {/* Skills */}
            <div className="border-t border-gray-100 pt-5 mt-5">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Skills
              </h2>

              <textarea
                name="skills"
                value={personalInfo.skills}
                onChange={handleChange}
                placeholder="HTML, CSS, JavaScript, React..."
                rows="3"
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              />

              <p className="text-xs text-gray-400 mt-2">
                Separate each skill with a comma.
              </p>
            </div>

            {/* Projects */}
            <div className="border-t border-gray-100 pt-5 mt-5">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Projects
              </h2>

              {projectList.map((project, index) => (
                <div
                  key={project.id}
                  className="border border-gray-200 rounded-lg p-4 mb-4"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-semibold text-gray-800">
                      Project {index + 1}
                    </h3>

                    {projectList.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeProject(project.id)}
                        className="text-sm text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="space-y-4">
                    <input
                      type="text"
                      name="projectName"
                      value={project.projectName}
                      onChange={(e) => handleProjectChange(project.id, e)}
                      placeholder="Project Name"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <input
                      type="text"
                      name="projectTech"
                      value={project.projectTech}
                      onChange={(e) => handleProjectChange(project.id, e)}
                      placeholder="Technologies Used"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <textarea
                      name="projectDescription"
                      value={project.projectDescription}
                      onChange={(e) => handleProjectChange(project.id, e)}
                      placeholder="Project Description"
                      rows="4"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                    />

                    <input
                      type="url"
                      name="projectLink"
                      value={project.projectLink}
                      onChange={(e) => handleProjectChange(project.id, e)}
                      placeholder="Project Link"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addProject}
                className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
              >
                + Add Project
              </button>
            </div>

            {/* Experience */}
            <div className="border-t border-gray-100 pt-5 mt-5">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Experience
              </h2>

              {experienceList.map((experience, index) => (
                <div
                  key={experience.id}
                  className="border border-gray-200 rounded-lg p-4 mb-4"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-semibold text-gray-800">
                      Experience {index + 1}
                    </h3>

                    {experienceList.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeExperience(experience.id)}
                        className="text-sm text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="space-y-4">
                    <input
                      type="text"
                      name="experienceRole"
                      value={experience.experienceRole}
                      onChange={(e) => handleExperienceChange(experience.id, e)}
                      placeholder="Job Title"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <input
                      type="text"
                      name="experienceCompany"
                      value={experience.experienceCompany}
                      onChange={(e) => handleExperienceChange(experience.id, e)}
                      placeholder="Company Name"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <input
                      type="text"
                      name="experienceDuration"
                      value={experience.experienceDuration}
                      onChange={(e) => handleExperienceChange(experience.id, e)}
                      placeholder="Duration (e.g. Aug 2026 - Oct 2026)"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <textarea
                      name="experienceDescription"
                      value={experience.experienceDescription}
                      onChange={(e) => handleExperienceChange(experience.id, e)}
                      placeholder="Responsibilities / Description"
                      rows="4"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                    />
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addExperience}
                className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
              >
                + Add Experience
              </button>
            </div>
          </div>
        </div>

        {/* Live Preview */}
        <div className="min-w-0">

          {/* Preview Heading and Download Button */}
          <div className="flex items-center justify-between gap-3 mb-5 w-full">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                Live Preview
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Your resume updates as you type.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDownloadPDF}
              className="shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              Download PDF
            </button>
          </div>

          {/* Resume Document */}
          <div className="bg-gray-100 border border-gray-200 rounded-xl p-3 sm:p-5 overflow-x-auto">
            <div className="resume-print-area bg-white w-full max-w-[794px] min-h-[1050px] mx-auto px-6 py-8 sm:px-10 sm:py-10 shadow-md text-gray-800">

              {/* Resume Header */}
              <header className="text-center border-b-2 border-gray-800 pb-5 mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-wide uppercase text-gray-900 break-words">
                  {personalInfo.fullName || 'Your Name'}
                </h1>

                {personalInfo.jobTitle && (
                  <p className="text-sm font-semibold uppercase tracking-wider text-gray-600 mt-2">
                    {personalInfo.jobTitle}
                  </p>
                )}

                <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs text-gray-600 mt-3">
                  {personalInfo.email && <span>{personalInfo.email}</span>}
                  {personalInfo.phone && <span>{personalInfo.phone}</span>}
                  {personalInfo.location && <span>{personalInfo.location}</span>}
                </div>
              </header>

              {/* Professional Summary */}
              {personalInfo.summary && (
                <section className="mb-6">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900 border-b border-gray-300 pb-1.5 mb-2">
                    Professional Summary
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-700 leading-6 whitespace-pre-wrap">
                    {personalInfo.summary}
                  </p>
                </section>
              )}

              {/* Experience */}
              {experienceList.some((experience) =>
                experience.experienceRole ||
                experience.experienceCompany ||
                experience.experienceDuration ||
                experience.experienceDescription
              ) && (
                <section className="mb-6">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900 border-b border-gray-300 pb-1.5 mb-3">
                    Experience
                  </h3>

                  {experienceList.map((experience) => (
                    (experience.experienceRole ||
                      experience.experienceCompany ||
                      experience.experienceDuration ||
                      experience.experienceDescription) && (
                      <div key={experience.id} className="mb-4 last:mb-0">
                        <div className="flex flex-wrap justify-between items-baseline gap-x-3 gap-y-1">
                          {experience.experienceRole && (
                            <h4 className="text-[13px] font-bold text-gray-900">
                              {experience.experienceRole}
                            </h4>
                          )}

                          {experience.experienceDuration && (
                            <span className="text-xs text-gray-600">
                              {experience.experienceDuration}
                            </span>
                          )}
                        </div>

                        {experience.experienceCompany && (
                          <p className="text-xs font-medium text-gray-700 mt-1">
                            {experience.experienceCompany}
                          </p>
                        )}

                        {experience.experienceDescription && (
                          <p className="text-xs text-gray-700 leading-5 mt-1.5 whitespace-pre-wrap">
                            {experience.experienceDescription}
                          </p>
                        )}
                      </div>
                    )
                  ))}
                </section>
              )}

              {/* Projects */}
              {projectList.some((project) =>
                project.projectName ||
                project.projectTech ||
                project.projectDescription ||
                project.projectLink
              ) && (
                <section className="mb-6">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900 border-b border-gray-300 pb-1.5 mb-3">
                    Projects
                  </h3>

                  {projectList.map((project) => (
                    (project.projectName ||
                      project.projectTech ||
                      project.projectDescription ||
                      project.projectLink) && (
                      <div key={project.id} className="mb-4 last:mb-0">
                        {project.projectName && (
                          <h4 className="text-[13px] font-bold text-gray-900">
                            {project.projectName}
                          </h4>
                        )}

                        {project.projectTech && (
                          <p className="text-xs text-gray-600 italic mt-1">
                            Technologies: {project.projectTech}
                          </p>
                        )}

                        {project.projectDescription && (
                          <p className="text-xs text-gray-700 leading-5 mt-1.5 whitespace-pre-wrap">
                            {project.projectDescription}
                          </p>
                        )}

                        {project.projectLink && (
                          <p className="text-xs text-gray-700 mt-1 break-all">
                            Project: {project.projectLink}
                          </p>
                        )}
                      </div>
                    )
                  ))}
                </section>
              )}

              {/* Education */}
              {educationList.some((education) =>
                education.degree ||
                education.institution ||
                education.graduationYear
              ) && (
                <section className="mb-6">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900 border-b border-gray-300 pb-1.5 mb-3">
                    Education
                  </h3>

                  {educationList.map((education) => (
                    (education.degree ||
                      education.institution ||
                      education.graduationYear) && (
                      <div key={education.id} className="mb-3 last:mb-0">
                        <div className="flex flex-wrap justify-between items-baseline gap-x-3 gap-y-1">
                          {education.degree && (
                            <h4 className="text-[13px] font-bold text-gray-900">
                              {education.degree}
                            </h4>
                          )}

                          {education.graduationYear && (
                            <span className="text-xs text-gray-600">
                              {education.graduationYear}
                            </span>
                          )}
                        </div>

                        {education.institution && (
                          <p className="text-xs text-gray-700 mt-1">
                            {education.institution}
                          </p>
                        )}
                      </div>
                    )
                  ))}
                </section>
              )}

              {/* Skills */}
              {personalInfo.skills && (
                <section className="mb-2">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900 border-b border-gray-300 pb-1.5 mb-2">
                    Skills
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-700 leading-5">
                    {personalInfo.skills
                      .split(',')
                      .map((skill) => skill.trim())
                      .filter(Boolean)
                      .join(' • ')}
                  </p>
                </section>
              )}

            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default ResumeBuilder
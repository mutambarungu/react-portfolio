import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { useProjects } from '../useProjects'
import { useProfile } from '../useProfile'
import ProjectCard from '../components/ProjectCard'
import ProjectForm from '../components/ProjectForm'
import defaultAvatar from '../assets/WhatsApp Image 2026-01-08 at 6.34.15 PM.jpeg'

export default function Home() {
  const { profile, updateProfile } = useProfile()
  const { projects, addProject, updateProject, deleteProject } = useProjects()

  const [showProjectForm, setShowProjectForm] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [profileDraft, setProfileDraft] = useState(profile)
  const [projectQuery, setProjectQuery] = useState('')
  const [selectedType, setSelectedType] = useState('All')

  const projectTypes = useMemo(() => {
    const types = projects.map((project) => project.type).filter(Boolean)
    return ['All', ...new Set(types)]
  }, [projects])

  const filteredProjects = useMemo(() => {
    const normalizedQuery = projectQuery.trim().toLowerCase()

    return projects.filter((project) => {
      const matchesType = selectedType === 'All' || project.type === selectedType
      const matchesQuery =
        normalizedQuery.length === 0 ||
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.detail.toLowerCase().includes(normalizedQuery) ||
        project.technologies.join(' ').toLowerCase().includes(normalizedQuery)

      return matchesType && matchesQuery
    })
  }, [projectQuery, projects, selectedType])

  const featuredProjects = useMemo(() => filteredProjects.slice(0, 6), [filteredProjects])

  const highlights = useMemo(() => {
    const technologyCount = new Set(projects.flatMap((project) => project.technologies || [])).size

    return [
      { label: 'Projects Built', value: projects.length },
      { label: 'Tech Used', value: technologyCount },
      { label: 'Location', value: profile.location },
    ]
  }, [profile.location, projects])

  const handleSaveProject = (projectData) => {
    if (editingProject) {
      updateProject(editingProject.id, projectData)
    } else {
      addProject(projectData)
    }

    setEditingProject(null)
    setShowProjectForm(false)
  }

  const handleEditProject = (project) => {
    setEditingProject(project)
    setShowProjectForm(true)
  }

  const handleCancelProjectForm = () => {
    setEditingProject(null)
    setShowProjectForm(false)
  }

  const openProfileEditor = () => {
    setProfileDraft(profile)
    setIsEditingProfile(true)
  }

  const handleAvatarUpload = (event) => {
    const [file] = event.target.files || []
    if (!file) {
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      setProfileDraft((current) => ({ ...current, avatar: String(reader.result || '') }))
    }
    reader.readAsDataURL(file)
  }

  const saveProfile = (event) => {
    event.preventDefault()
    updateProfile(profileDraft)
    setIsEditingProfile(false)
  }

  return (
    <>
      <section className="hero hero-layout">
        <div className="hero-photo-block">
          <img src={profile.avatar || defaultAvatar} alt={profile.name} className="hero-avatar" />
        </div>

        <div className="hero-content">
          <p className="hero-kicker">{profile.role}</p>
          <h1>Hi, I&apos;m {profile.name}.</h1>
          <p>{profile.bio}</p>

          <div className="hero-meta">
            <span>{profile.location}</span>
            <span>{profile.availability}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>

          <div className="hero-actions">
            <button className="btn btn-solid" onClick={openProfileEditor}>
              Edit Profile
            </button>
            <button className="btn btn-outline" onClick={() => setShowProjectForm(true)}>
              Add Project
            </button>
            <Link className="btn btn-outline" to="/contact">
              Contact Me
            </Link>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p>Quick Highlights</p>
          <h2>Portfolio Snapshot</h2>
        </div>
        <div className="stats-grid">
          {highlights.map((item) => (
            <article className="about-card" key={item.label}>
              <h3>{item.value}</h3>
              <p>{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="heading-with-toggle">
          <div className="section-heading">
            <p>Portfolio</p>
            <h2>Projects I Built</h2>
          </div>
          <button className="btn btn-solid" onClick={() => setShowProjectForm(true)}>
            Add Project
          </button>
        </div>

        <div className="project-tools">
          <input
            type="text"
            className="project-search"
            placeholder="Search project title, stack, or description"
            value={projectQuery}
            onChange={(event) => setProjectQuery(event.target.value)}
          />
          <select
            value={selectedType}
            onChange={(event) => setSelectedType(event.target.value)}
            className="project-filter"
          >
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {showProjectForm && (
          <div className="form-overlay">
            <ProjectForm
              project={editingProject}
              onSave={handleSaveProject}
              onCancel={handleCancelProjectForm}
            />
          </div>
        )}

        <div className="cards-grid">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={handleEditProject}
              onDelete={deleteProject}
            />
          ))}
        </div>

        {filteredProjects.length > 6 && <p className="project-note">Showing first 6 matching projects.</p>}

        {filteredProjects.length === 0 && (
          <p className="empty-state">
            No projects match your current search or filter.
          </p>
        )}
      </section>

      {isEditingProfile && (
        <div className="form-overlay">
          <form className="project-form" onSubmit={saveProfile}>
            <h3>Edit Portfolio Profile</h3>

            <label>
              Profile Photo
              <input type="file" accept="image/*" onChange={handleAvatarUpload} />
            </label>

            <label>
              Name
              <input
                type="text"
                value={profileDraft.name}
                onChange={(event) => setProfileDraft({ ...profileDraft, name: event.target.value })}
                required
              />
            </label>
            <label>
              Role
              <input
                type="text"
                value={profileDraft.role}
                onChange={(event) => setProfileDraft({ ...profileDraft, role: event.target.value })}
                required
              />
            </label>
            <label>
              Short Bio
              <textarea
                rows="4"
                value={profileDraft.bio}
                onChange={(event) => setProfileDraft({ ...profileDraft, bio: event.target.value })}
                required
              />
            </label>
            <label>
              Location
              <input
                type="text"
                value={profileDraft.location}
                onChange={(event) => setProfileDraft({ ...profileDraft, location: event.target.value })}
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={profileDraft.email}
                onChange={(event) => setProfileDraft({ ...profileDraft, email: event.target.value })}
                required
              />
            </label>
            <label>
              Availability
              <input
                type="text"
                value={profileDraft.availability}
                onChange={(event) => setProfileDraft({ ...profileDraft, availability: event.target.value })}
              />
            </label>
            <label>
              GitHub URL
              <input
                type="url"
                value={profileDraft.github}
                onChange={(event) => setProfileDraft({ ...profileDraft, github: event.target.value })}
              />
            </label>
            <label>
              LinkedIn URL
              <input
                type="url"
                value={profileDraft.linkedin}
                onChange={(event) => setProfileDraft({ ...profileDraft, linkedin: event.target.value })}
              />
            </label>
            <label>
              Website URL
              <input
                type="url"
                value={profileDraft.website}
                onChange={(event) => setProfileDraft({ ...profileDraft, website: event.target.value })}
              />
            </label>

            <div className="form-actions">
              <button type="submit" className="btn btn-solid">
                Save Profile
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setIsEditingProfile(false)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}

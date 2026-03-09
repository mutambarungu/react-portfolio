import { useState, useEffect } from 'react'

export default function ProjectForm({ project, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    type: '',
    detail: '',
    technologies: '',
    link: '',
  })

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || '',
        type: project.type || '',
        detail: project.detail || '',
        technologies: project.technologies?.join(', ') || '',
        link: project.link || '',
      })
    }
  }, [project])

  const handleSubmit = (e) => {
    e.preventDefault()
    const projectData = {
      ...formData,
      technologies: formData.technologies.split(',').map((t) => t.trim()).filter(Boolean),
    }
    onSave(projectData)
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h3>{project ? 'Edit Project' : 'Add New Project'}</h3>
      <label>
        Title
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
      </label>
      <label>
        Type
        <input
          type="text"
          value={formData.type}
          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          placeholder="e.g., Full Stack, Frontend, API Integration"
          required
        />
      </label>
      <label>
        Description
        <textarea
          value={formData.detail}
          onChange={(e) => setFormData({ ...formData, detail: e.target.value })}
          rows="3"
          required
        />
      </label>
      <label>
        Technologies (comma-separated)
        <input
          type="text"
          value={formData.technologies}
          onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
          placeholder="React, Node.js, MongoDB"
        />
      </label>
      <label>
        Project Link
        <input
          type="url"
          value={formData.link}
          onChange={(e) => setFormData({ ...formData, link: e.target.value })}
          placeholder="https://mutambarungu.com/..."
        />
      </label>
      <div className="form-actions">
        <button type="submit" className="btn btn-solid">
          {project ? 'Update' : 'Add'} Project
        </button>
        <button type="button" onClick={onCancel} className="btn btn-outline">
          Cancel
        </button>
      </div>
    </form>
  )
}

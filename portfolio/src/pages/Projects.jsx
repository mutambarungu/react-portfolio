import { useMemo, useRef, useState } from 'react'
import { useProjects } from '../useProjects'
import ProjectCard from '../components/ProjectCard'
import ProjectForm from '../components/ProjectForm'

export default function Projects() {
  const { projects, addProject, updateProject, deleteProject, replaceProjects } = useProjects()
  const [showForm, setShowForm] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [projectQuery, setProjectQuery] = useState('')
  const [selectedType, setSelectedType] = useState('All')

  const importInputRef = useRef(null)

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

  const handleSave = (projectData) => {
    if (editingProject) {
      updateProject(editingProject.id, projectData)
    } else {
      addProject(projectData)
    }

    setShowForm(false)
    setEditingProject(null)
  }

  const handleEdit = (project) => {
    setEditingProject(project)
    setShowForm(true)
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingProject(null)
  }

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(projects, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const date = new Date().toISOString().slice(0, 10)

    link.href = url
    link.download = `portfolio-projects-${date}.json`
    link.click()

    URL.revokeObjectURL(url)
  }

  const handleImportClick = () => {
    importInputRef.current?.click()
  }

  const handleImport = async (event) => {
    const [file] = event.target.files || []
    if (!file) {
      return
    }

    try {
      const text = await file.text()
      const parsed = JSON.parse(text)

      if (!Array.isArray(parsed)) {
        throw new Error('Imported file must contain a project array.')
      }

      replaceProjects(parsed)
      alert(`Imported ${parsed.length} project(s).`)
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to import projects.')
    } finally {
      event.target.value = ''
    }
  }

  return (
    <section className="section-block">
      <div className="section-heading">
        <div className="heading-with-toggle">
          <div>
            <p>My Work</p>
            <h2>Projects Portfolio</h2>
          </div>
          <button onClick={() => setShowForm(true)} className="btn btn-solid">
            + Add New Project
          </button>
        </div>
      </div>

      <div className="project-tools">
        <input
          type="text"
          className="project-search"
          placeholder="Search by title, technology, or description"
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

      <div className="project-actions-row">
        <button type="button" className="btn btn-outline" onClick={handleExport}>
          Export JSON
        </button>
        <button type="button" className="btn btn-outline" onClick={handleImportClick}>
          Import JSON
        </button>
        <input ref={importInputRef} type="file" accept="application/json" hidden onChange={handleImport} />
      </div>

      {showForm && (
        <div className="form-overlay">
          <ProjectForm project={editingProject} onSave={handleSave} onCancel={handleCancel} />
        </div>
      )}

      <div className="cards-grid">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onEdit={handleEdit}
            onDelete={deleteProject}
          />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <p className="empty-state">No projects match your current search or filter.</p>
      )}
    </section>
  )
}

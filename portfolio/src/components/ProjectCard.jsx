export default function ProjectCard({ project, onEdit, onDelete, isAdmin = true }) {
  const handleDelete = () => {
    if (window.confirm(`Delete "${project.title}"?`)) {
      onDelete(project.id)
    }
  }

  return (
    <article className="project-card">
      <p className="project-type">{project.type}</p>
      <h3>{project.title}</h3>
      <p className="project-detail">{project.detail}</p>
      {project.technologies && (
        <div className="tech-tags">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      )}
      {project.link && (
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
          View Project →
        </a>
      )}
      {isAdmin && (
        <div className="card-actions">
          <button onClick={() => onEdit(project)} className="btn-edit">
            Edit
          </button>
          <button onClick={handleDelete} className="btn-delete">
            Delete
          </button>
        </div>
      )}
    </article>
  )
}

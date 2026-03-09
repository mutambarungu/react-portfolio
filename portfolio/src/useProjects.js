import { useEffect, useState } from 'react'

const STORAGE_KEY = 'portfolio_projects'

const defaultProjects = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    type: 'Full Stack',
    detail: 'Built with React, Node.js, and MongoDB. Features include user authentication, shopping cart, and payment integration.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    link: 'https://github.com/yourusername/ecommerce',
  },
  {
    id: '2',
    title: 'Task Management App',
    type: 'Frontend',
    detail: 'Drag-and-drop task board with real-time updates. Clean UI with dark mode support.',
    technologies: ['React', 'Redux', 'Firebase'],
    link: 'https://github.com/yourusername/taskapp',
  },
  {
    id: '3',
    title: 'Weather Dashboard',
    type: 'API Integration',
    detail: 'Real-time weather data visualization with charts and forecasts for multiple cities.',
    technologies: ['React', 'Chart.js', 'OpenWeather API'],
    link: 'https://github.com/yourusername/weather',
  },
]

const normalizeProject = (project, index = 0) => ({
  id: String(project.id || Date.now() + index),
  title: project.title || 'Untitled Project',
  type: project.type || 'General',
  detail: project.detail || '',
  technologies: Array.isArray(project.technologies) ? project.technologies.filter(Boolean) : [],
  link: project.link || '',
})

export function useProjects() {
  const [projects, setProjects] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (!stored) {
        return defaultProjects
      }

      const parsed = JSON.parse(stored)
      return Array.isArray(parsed) ? parsed.map((project, index) => normalizeProject(project, index)) : defaultProjects
    } catch {
      return defaultProjects
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
  }, [projects])

  const addProject = (project) => {
    const newProject = normalizeProject({ ...project, id: Date.now().toString() })
    setProjects((current) => [...current, newProject])
  }

  const updateProject = (id, updatedProject) => {
    setProjects((current) =>
      current.map((project) => (project.id === id ? normalizeProject({ ...project, ...updatedProject, id }) : project)),
    )
  }

  const deleteProject = (id) => {
    setProjects((current) => current.filter((project) => project.id !== id))
  }

  const replaceProjects = (nextProjects) => {
    setProjects(nextProjects.map((project, index) => normalizeProject(project, index)))
  }

  return { projects, addProject, updateProject, deleteProject, replaceProjects }
}

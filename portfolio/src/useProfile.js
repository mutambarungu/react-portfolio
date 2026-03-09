import { useEffect, useState } from 'react'

const PROFILE_KEY = 'portfolio_profile'

const defaultProfile = {
  name: 'Blaise',
  role: 'Full Stack Developer',
  bio: 'I build practical, user-focused web applications with React, Node.js, and modern tools. I enjoy solving real problems with clean code and good design.',
  location: 'Kigali, Rwanda',
  email: 'darisblaise@gmail.com',
  availability: 'Open to freelance and junior full-time roles',
  avatar: '',
  github: 'https://github.com/mutambarungu',
  linkedin: 'https://www.linkedin.com/in/mutambarungu-blaise-daris-28114a275/',
  website: 'http://localhost:5173/',
}

export function useProfile() {
  const [profile, setProfile] = useState(() => {
    try {
      const stored = localStorage.getItem(PROFILE_KEY)
      if (!stored) {
        return defaultProfile
      }

      const mergedProfile = { ...defaultProfile, ...JSON.parse(stored) }
      if (!mergedProfile.name || mergedProfile.name === 'Your Name') {
        mergedProfile.name = defaultProfile.name
      }
      if (!mergedProfile.github || mergedProfile.github.includes('yourusername')) {
        mergedProfile.github = defaultProfile.github
      }
      if (!mergedProfile.linkedin || mergedProfile.linkedin.includes('yourusername')) {
        mergedProfile.linkedin = defaultProfile.linkedin
      }
      if (!mergedProfile.website || mergedProfile.website.includes('yourportfolio.com')) {
        mergedProfile.website = defaultProfile.website
      }
      return mergedProfile
    } catch {
      return defaultProfile
    }
  })

  useEffect(() => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
  }, [profile])

  const updateProfile = (updates) => {
    setProfile((current) => ({ ...current, ...updates }))
  }

  return { profile, updateProfile }
}

import { useCallback, useEffect, useState } from 'react'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ResumeModal from './components/ResumeModal'
import Work from './components/Work'
import Projects from './components/Projects'
import ProjectDetail from './components/ProjectDetail'
import Services from './components/Services'
import CtaSection from './components/CtaSection'
import Footer from './components/Footer'
import { PROJECTS } from './data/projects'
import './App.css'

function readProjectIdFromHash() {
  if (typeof window === 'undefined') return null
  const match = window.location.hash.match(/^#project\/([a-z0-9-]+)$/i)
  if (!match) return null
  const slug = match[1]
  return PROJECTS.some((p) => p.id === slug) ? slug : null
}

function App() {
  const [activeProjectId, setActiveProjectId] = useState(readProjectIdFromHash)
  const [resumeOpen, setResumeOpen] = useState(false)

  useEffect(() => {
    const syncFromHash = () => setActiveProjectId(readProjectIdFromHash())
    window.addEventListener('popstate', syncFromHash)
    window.addEventListener('hashchange', syncFromHash)
    return () => {
      window.removeEventListener('popstate', syncFromHash)
      window.removeEventListener('hashchange', syncFromHash)
    }
  }, [])

  const scrollToSection = useCallback((id, instant = false) => {
    requestAnimationFrame(() => {
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: instant || id === 'home' ? 'instant' : 'smooth',
        })
      }, 30)
    })
  }, [])

  const openProject = useCallback((id) => {
    setActiveProjectId(id)
    const nextHash = `#project/${id}`
    if (window.location.hash !== nextHash) {
      window.history.pushState({ projectId: id }, '', nextHash)
    }
  }, [])

  const closeProject = useCallback(
    (sectionId = 'projects', instant = false) => {
      setActiveProjectId(null)
      if (window.location.hash) {
        window.history.pushState(null, '', window.location.pathname + window.location.search)
      }
      if (sectionId) {
        scrollToSection(sectionId, instant)
      }
    },
    [scrollToSection]
  )

  const handleNavbarNavigate = useCallback(
    (sectionId) => {
      if (activeProjectId) {
        closeProject(sectionId, sectionId === 'home')
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      }
    },
    [activeProjectId, closeProject]
  )

  return (
    <>
      <div className="screen-frame" aria-hidden="true" />
      <Cursor />
      <Navbar onNavigate={handleNavbarNavigate} />
      <main>
        {activeProjectId ? (
          <ProjectDetail
            projectId={activeProjectId}
            onBack={() => closeProject('projects', true)}
            onSelectProject={openProject}
          />
        ) : (
          <>
            <Hero onOpenResume={() => setResumeOpen(true)} />
            <Work />
            <Projects onOpenProject={openProject} />
            <Services />
            <CtaSection />
          </>
        )}
      </main>
      <Footer />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  )
}

export default App

/**
 * Technology Sphere - Interactive 3D Technology Visualization
 * Built with CSS 3D transforms and SVG - no external dependencies
 * Respects prefers-reduced-motion and provides accessible fallbacks
 */

import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { useReducedMotion } from 'framer-motion'
import { motion } from 'framer-motion'
import { skillGroups } from '../../data/skills'
import { getProjectsForSkill } from '../../lib/skillProjectMap'

// Technology data derived from canonical skills
interface TechnologyNode {
  id: string
  name: string
  category: string
  color: string
  bgColor: string
  projectCount: number
  position: { x: number; y: number; z: number }
  rotation: { x: number; y: number; z: number }
}

// Category colors matching the design system
const categoryStyles: Record<string, { color: string; bgColor: string; borderColor: string }> = {
  'Languages': { color: '#4f46e5', bgColor: '#eef2ff', borderColor: '#c7d2fe' },
  'Web Development': { color: '#0891b2', bgColor: '#e0f2fe', borderColor: '#bae6fd' },
  'Backend & APIs': { color: '#059669', bgColor: '#d1fae5', borderColor: '#a7f3d0' },
  'Databases': { color: '#dc2626', bgColor: '#fee2e2', borderColor: '#fecaca' },
  'Data & Machine Learning': { color: '#9333ea', bgColor: '#f3e8ff', borderColor: '#e9d5ff' },
  'AI & Tools': { color: '#ea580c', bgColor: '#ffedd5', borderColor: '#fed7aa' },
}

// Create technology nodes from skill data
function createTechnologyNodes(): TechnologyNode[] {
  const nodes: TechnologyNode[] = []

  skillGroups.forEach((group) => {
    const style = categoryStyles[group.category] || { color: '#4f46e5', bgColor: '#eef2ff', borderColor: '#c7d2fe' }

    group.items.forEach((skill) => {
      const projectCount = getProjectsForSkill(skill.id).length

      // Distribute nodes on a sphere using Fibonacci sphere algorithm
      const index = nodes.length
      const totalSkills = skillGroups.reduce((n, g) => n + g.items.length, 0)
      const phi = Math.acos(1 - 2 * (index + 0.5) / totalSkills)
      const theta = Math.PI * (1 + Math.sqrt(5)) * index

      const radius = 120
      const x = radius * Math.sin(phi) * Math.cos(theta)
      const y = radius * Math.sin(phi) * Math.sin(theta)
      const z = radius * Math.cos(phi)

      nodes.push({
        id: skill.id,
        name: skill.name,
        category: group.category,
        color: style.color,
        bgColor: style.bgColor,
        borderColor: style.borderColor,
        projectCount,
        position: { x, y, z },
        rotation: { x: 0, y: 0, z: 0 },
      })
    })
  })

  return nodes
}

interface TechnologySphereProps {
  className?: string
  size?: number // diameter in pixels
}

export function TechnologySphere({ className = '', size = 320 }: TechnologySphereProps) {
  const reduce = useReducedMotion()
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [isAutoRotating, setIsAutoRotating] = useState(true)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [paused, setPaused] = useState(false)
  const [showControls, setShowControls] = useState(false)
  const [isDesktop, setIsDesktop] = useState(() => typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true)
  const sphereRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const nodes = useMemo(() => createTechnologyNodes(), [])

  const reduceMotion = reduce

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Auto-rotation animation
  useEffect(() => {
    if (reduceMotion || paused || !isAutoRotating || !isDesktop) return

    const animate = () => {
      setRotation(prev => ({
        x: prev.x + 0.0005,
        y: prev.y + 0.001,
      }))
      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animationFrameRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrameRef.current!)
  }, [paused, isAutoRotating, reduceMotion, isDesktop])

  // Pause auto-rotation on hover/focus
  useEffect(() => {
    const sphere = sphereRef.current
    if (!sphere) return

    const handleEnter = () => setIsAutoRotating(false)
    const handleLeave = () => setIsAutoRotating(true)

    sphere.addEventListener('mouseenter', handleEnter)
    sphere.addEventListener('mouseleave', handleLeave)
    sphere.addEventListener('focusin', handleEnter)
    sphere.addEventListener('focusout', handleLeave)

    return () => {
      sphere.removeEventListener('mouseenter', handleEnter)
      sphere.removeEventListener('mouseleave', handleLeave)
      sphere.removeEventListener('focusin', handleEnter)
      sphere.removeEventListener('focusout', handleLeave)
    }
  }, [])

  // Mouse drag handling
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (reduceMotion) return
    setIsDragging(true)
    setIsAutoRotating(false)
    setDragStart({ x: e.clientX, y: e.clientY })
    e.preventDefault()
  }, [reduceMotion])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging || reduceMotion) return

    const deltaX = e.clientX - dragStart.x
    const deltaY = e.clientY - dragStart.y

    setRotation(prev => ({
      x: prev.x - deltaY * 0.005,
      y: prev.y + deltaX * 0.005,
    }))

    setDragStart({ x: e.clientX, y: e.clientY })
  }, [isDragging, dragStart, reduceMotion])

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
    setIsAutoRotating(true)
  }, [])

  // Touch handling for mobile
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (reduceMotion) return
    const touch = e.touches[0]
    setIsDragging(true)
    setIsAutoRotating(false)
    setDragStart({ x: touch.clientX, y: touch.clientY })
  }, [reduceMotion])

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging || reduceMotion) return
    e.preventDefault()

    const touch = e.touches[0]
    const deltaX = touch.clientX - dragStart.x
    const deltaY = touch.clientY - dragStart.y

    setRotation(prev => ({
      x: prev.x - deltaY * 0.005,
      y: prev.y + deltaX * 0.005,
    }))

    setDragStart({ x: touch.clientX, y: touch.clientY })
  }, [isDragging, dragStart, reduceMotion])

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false)
    setIsAutoRotating(true)
  }, [])

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (reduceMotion) return

      const step = 0.2
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault()
          setRotation(prev => ({ ...prev, y: prev.y - step }))
          setIsAutoRotating(false)
          break
        case 'ArrowRight':
          e.preventDefault()
          setRotation(prev => ({ ...prev, y: prev.y + step }))
          setIsAutoRotating(false)
          break
        case 'ArrowUp':
          e.preventDefault()
          setRotation(prev => ({ ...prev, x: prev.x - step }))
          setIsAutoRotating(false)
          break
        case 'ArrowDown':
          e.preventDefault()
          setRotation(prev => ({ ...prev, x: prev.x + step }))
          setIsAutoRotating(false)
          break
        case ' ':
          e.preventDefault()
          setPaused(prev => !prev)
          break
        case 'r':
        case 'R':
          e.preventDefault()
          setRotation({ x: 0, y: 0 })
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [reduceMotion])

  // Suspend animation when offscreen or hidden
  useEffect(() => {
    const sphere = sphereRef.current
    if (!sphere) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setPaused(!entry.isIntersecting)
      },
      { rootMargin: '100px' }
    )

    observer.observe(sphere)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleVisibilityChange = () => {
      setPaused(document.hidden)
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  // Generate CSS transform for each node
  const nodeStyles = useMemo(() => {
    return nodes.map(node => {
      // Apply sphere rotation to node position
      const { x, z } = node.position
      const cosY = Math.cos(rotation.y)
      const sinY = Math.sin(rotation.y)
      const cosX = Math.cos(rotation.x)
      const sinX = Math.sin(rotation.x)

      // Rotate around Y axis
      const rotatedX = x * cosY - z * sinY
      const rotatedZ = x * sinY + z * cosY

      // Rotate around X axis
      const rotatedY = node.position.y * cosX - rotatedZ * sinX
      const finalZ = node.position.y * sinX + rotatedZ * cosX

      // Scale based on Z position for depth perception
      const scale = 0.8 + (finalZ + 120) / 240 * 0.4
      const opacity = 0.6 + (finalZ + 120) / 240 * 0.4

      return {
        ...node,
        transform: `translate3d(${rotatedX}px, ${rotatedY}px, ${finalZ}px) scale(${scale})`,
        opacity,
        zIndex: Math.round(finalZ + 200),
      }
    })
  }, [nodes, rotation])

  if (reduceMotion) {
    // Static fallback for reduced motion
    return (
      <div
        ref={sphereRef}
        className={`relative w-[${size}px] h-[${size}px] mx-auto ${className}`}
        role="img"
        aria-label="Technology skills visualization - static view"
      >
        <div className="aspect-square relative rounded-[2rem] bg-gradient-to-br from-brand-50 via-white to-accent-50 flex items-center justify-center p-8">
          <div className="grid grid-cols-3 gap-3 max-w-[280px] mx-auto">
            {nodes.slice(0, 12).map(node => (
              <a
                key={node.id}
                href={`/?skill=${node.id}#projects`}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
                  node.projectCount > 0
                    ? `border-${node.category.replace(/\s+/g, '-').toLowerCase()}-300 bg-${node.category.replace(/\s+/g, '-').toLowerCase()}-50 text-${node.category.replace(/\s+/g, '-').toLowerCase()}-700`
                    : 'border-slate-200 bg-slate-50 text-ink-500'
                }`}
                aria-label={`${node.name}: ${node.projectCount} project${node.projectCount !== 1 ? 's' : ''}`}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: node.color }} />
                <span className="text-xs font-medium truncate max-w-[80px]">{node.name}</span>
                {node.projectCount > 0 && (
                  <span className="text-[10px] font-medium" style={{ color: node.color }}>
                    ({node.projectCount})
                  </span>
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
      onFocus={() => setShowControls(true)}
      onBlur={() => setShowControls(false)}
    >
      {/* Mobile/tablet fallback: static accessible grid (better touch targets + lower perf cost) */}
      <div className="md:hidden" aria-label="Technology skills - tap to view related projects">
        <div className="flex flex-wrap justify-center gap-2 max-w-md mx-auto">
          {nodes.map((node) => (
            <a
              key={`m-${node.id}`}
              href={`/?skill=${node.id}#projects`}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2.5 min-h-[44px] text-sm font-medium transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              style={{ borderColor: node.borderColor, backgroundColor: node.bgColor, color: '#334155', textDecoration: 'none' }}
              aria-label={`${node.name}: ${node.projectCount} project${node.projectCount !== 1 ? 's' : ''}`}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: node.color }} aria-hidden="true" />
              {node.name}
              {node.projectCount > 0 && <span className="text-[11px] text-slate-600">({node.projectCount})</span>}
            </a>
          ))}
        </div>
      </div>

      {/* Desktop: interactive sphere */}
      {isDesktop && <div className="hidden md:block">
      {/* Pause/Resume and Reset Controls */}
      <div className={`absolute top-3 right-3 z-20 flex items-center gap-2 opacity-0 transition-opacity duration-300 pointer-events-none ${showControls ? 'opacity-100 pointer-events-auto' : ''}`}>
        <button
          onClick={() => setPaused(prev => !prev)}
          className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white backdrop-blur-sm border border-slate-300 text-ink-800 shadow-sm hover:bg-white hover:border-brand-300 hover:text-brand-600 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          aria-label={paused ? 'Resume animation' : 'Pause animation'}
          aria-pressed={paused}
        >
          {paused ? (
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
        </button>
        <button
          onClick={() => setRotation({ x: 0, y: 0 })}
          className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white backdrop-blur-sm border border-slate-300 text-ink-800 shadow-sm hover:bg-white hover:border-brand-300 hover:text-brand-600 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          aria-label="Reset orientation"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      {/* Technology Sphere */}
      <div
        ref={sphereRef}
        className="relative mx-auto"
        style={{ width: size, height: size, perspective: '800px' }}
        role="region"
        aria-label="Interactive technology skills sphere - drag to rotate, use arrow keys to navigate, space to pause, R to reset"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        tabIndex={0}
      >
        {/* Orbital Rings */}
        <div className="absolute inset-0" aria-hidden="true" role="presentation">
          {[0, 1, 2].map((i, idx) => (
            <motion.div
              key={`ring-${idx}`}
              className="absolute inset-0 border border-brand-200/30 rounded-full"
              style={{
                transform: `rotateX(${idx * 60}deg) rotateY(${idx * 30}deg)`,
              }}
              animate={{
                rotateZ: reduceMotion ? 0 : 360,
              }}
              transition={{
                duration: 20 + idx * 5,
                repeat: Infinity,
                ease: 'linear',
              }}
              role="presentation"
            />
          ))}
        </div>

        {/* Technology Nodes */}
        <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', transform: `rotateX(${rotation.x}rad) rotateY(${rotation.y}rad)` }}>
          {nodeStyles.map((node) => (
            <a
              key={node.id}
              href={`/?skill=${node.id}#projects`}
              aria-hidden="true"
              tabIndex={-1}
              className={`absolute flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 min-h-[44px] text-xs font-medium transition-[box-shadow,background-color,border-color] duration-200 hover:shadow-lg ${
                node.projectCount > 0
                  ? 'border-slate-200'
                  : 'border-slate-200 bg-slate-50 text-ink-500'
              }`}
              style={{
                left: '50%',
                top: '50%',
                transform: node.transform,
                transformOrigin: 'center center',
                opacity: node.opacity,
                zIndex: node.zIndex,
                borderColor: node.borderColor,
                backgroundColor: node.bgColor,
                color: '#334155',
                textDecoration: 'none',
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: node.color }} />
              <span className="text-xs font-medium truncate max-w-[80px]">{node.name}</span>
              {node.projectCount > 0 && (
                <span className="text-[10px] font-medium text-slate-600">
                  ({node.projectCount})
                </span>
              )}
            </a>
          ))}
        </div>
      </div>

      {/* Keyboard Shortcuts Hint */}
      <div className={`absolute bottom-3 left-1/2 -translate-x-1/2 z-10 text-center opacity-0 transition-opacity duration-300 pointer-events-none ${showControls ? 'opacity-100 pointer-events-auto' : ''}`}>
        <div className="inline-flex items-center gap-4 px-4 py-2 rounded-lg bg-white backdrop-blur-sm border border-slate-300 text-xs text-ink-700 shadow-lg">
          <kbd className="px-2 py-1 rounded bg-slate-200 border border-slate-300 font-mono text-[10px] text-ink-700">←</kbd>
          <kbd className="px-2 py-1 rounded bg-slate-200 border border-slate-300 font-mono text-[10px] text-ink-700">→</kbd>
          <kbd className="px-2 py-1 rounded bg-slate-200 border border-slate-300 font-mono text-[10px] text-ink-700">↑</kbd>
          <kbd className="px-2 py-1 rounded bg-slate-200 border border-slate-300 font-mono text-[10px] text-ink-700">↓</kbd>
          <span className="px-2 text-ink-700">rotate</span>
          <kbd className="px-2 py-1 rounded bg-slate-200 border border-slate-300 font-mono text-[10px] text-ink-700">Space</kbd>
          <span className="px-2 text-ink-700">pause</span>
          <kbd className="px-2 py-1 rounded bg-slate-200 border border-slate-300 font-mono text-[10px] text-ink-700">R</kbd>
          <span className="px-2 text-ink-700">reset</span>
        </div>
      </div>

      {/* Accessible skill navigation (keyboard/screen reader) */}
      <div className="mt-6" aria-label="Technology skills - accessible list">
        <p className="mb-3 text-center text-xs font-medium uppercase tracking-[0.16em] text-ink-500">Explore skills</p>
        <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
          {nodes.map((node) => (
            <a
              key={`a11y-${node.id}`}
              href={`/?skill=${node.id}#projects`}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 min-h-[44px] min-w-[44px] text-sm font-medium transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              style={{ borderColor: node.borderColor, backgroundColor: node.bgColor, color: '#334155', textDecoration: 'none' }}
              aria-label={`${node.name}: ${node.projectCount} project${node.projectCount !== 1 ? 's' : ''}`}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: node.color }} aria-hidden="true" />
              {node.name}
              {node.projectCount > 0 && <span className="text-xs text-slate-600">({node.projectCount})</span>}
            </a>
          ))}
        </div>
      </div>
      </div>}
    </div>
  )
}

export default TechnologySphere
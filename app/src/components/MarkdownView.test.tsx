import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { MarkdownView, markdownHrefToRoute } from './MarkdownView'

describe('markdownHrefToRoute', () => {
  it('convierte un enlace a un capítulo .md en una ruta interna', () => {
    expect(markdownHrefToRoute('16-salud-emergencias-y-vacunas.md')).toBe(
      '/capitulo/16-salud-emergencias-y-vacunas',
    )
  })

  it('mapea README.md al inicio', () => {
    expect(markdownHrefToRoute('README.md')).toBe('/')
  })

  it('devuelve null para enlaces externos o anclas', () => {
    expect(markdownHrefToRoute('https://www.who.int')).toBeNull()
    expect(markdownHrefToRoute('#seccion')).toBeNull()
  })
})

describe('MarkdownView', () => {
  it('renderiza los enlaces internos a capítulos como rutas de la app', () => {
    render(
      <MemoryRouter>
        <MarkdownView markdown="Ver [Salud](16-salud-emergencias-y-vacunas.md)." />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: 'Salud' })).toHaveAttribute(
      'href',
      '/capitulo/16-salud-emergencias-y-vacunas',
    )
  })

  it('abre los enlaces externos en una pestaña nueva', () => {
    render(
      <MemoryRouter>
        <MarkdownView markdown="Fuente: [OMS](https://www.who.int)." />
      </MemoryRouter>,
    )

    const link = screen.getByRole('link', { name: 'OMS' })
    expect(link).toHaveAttribute('href', 'https://www.who.int')
    expect(link).toHaveAttribute('target', '_blank')
  })
})

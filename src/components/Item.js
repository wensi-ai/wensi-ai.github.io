import React, { useEffect, useState } from 'react'
import '../styles/research.css'
import '../styles/projects.css'

function ResourceLinks({ links, compact = false }) {
    return <div className={`resource-links${compact ? " resource-links-compact" : ""}`}>{links.map(link => {
        const [label, url] = Object.entries(link)[0]
        return <a href={url} key={label}>{label === 'Github' ? 'Code' : label}{!compact && <> <span aria-hidden="true">↗</span></>}</a>
    })}</div>
}

function Authors({ text }) {
    return text.split(/(Wensi Ai|[*†])/g).map((part, index) => {
        if (part === 'Wensi Ai') return <strong key={index}>{part}</strong>
        if (part === '*' || part === '†') return <sup key={index}>{part}</sup>
        return part
    })
}

export function AuthorLegend() {
    return <p className="author-legend"><span>* Equal contribution</span><span>† Equal advising</span></p>
}

function PublicationVideo({ item }) {
    const [motionAllowed, setMotionAllowed] = useState(false)
    const [failed, setFailed] = useState(false)
    useEffect(() => {
        const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
        const update = () => setMotionAllowed(!preference.matches)
        update()
        preference.addEventListener('change', update)
        return () => preference.removeEventListener('change', update)
    }, [])
    return <div className="publication-image publication-video" style={{ aspectRatio: item.VideoAspectRatio || '16 / 9' }}>
        {motionAllowed && !failed ? item.VideoEmbed ? <iframe src={item.VideoEmbed} title={`${item.Name} video preview`} allow="autoplay; fullscreen" /> : <video src={item.Video} poster={item.Img} autoPlay muted loop playsInline preload="metadata" aria-label={`${item.Name} video preview`} onError={() => setFailed(true)} /> : <img src={item.Img} alt={`${item.Name} video preview`} loading="lazy" />}
    </div>
}

export function ResearchItem({ props: item }) {
    const primaryLink = Object.values(item.Links.find(link => link.Website) || item.Links[0])[0]
    return <article className="publication">
        {(item.Video || item.VideoEmbed) ? <PublicationVideo item={item} /> : <a href={primaryLink} className="publication-image" aria-label={`${item.Name} ${item.Links.some(link => link.Website) ? 'project website' : 'paper'}`}><img src={item.Img} alt={`${item.Name} overview`} loading="lazy" /></a>}
        <div className="publication-copy">
            <h2><a href={primaryLink}>{item.Name}</a></h2>
            <p className="authors"><Authors text={item.Authors} /></p>
            <p className="venue">{item.Info}</p>
            <ResourceLinks links={item.Links.filter(link => link.Paper || link.Website)} compact />
        </div>
    </article>
}

export function ProjectItem({ props: item }) {
    const primaryLink = Object.values(item.Links.find(link => link.Website) || item.Links[0])[0]
    return <article className="project">
        <a href={primaryLink} className={`project-image${item.ImageFit === 'contain' ? ' project-image-contain' : ''}`} aria-label={`${item.Name} project`}><img src={item.Img} alt={`${item.Name} preview`} loading="lazy" /></a>
        <div className="project-copy"><h2><a href={primaryLink}>{item.Name}</a></h2><p>{item.Info}</p><ResourceLinks links={item.Links} /></div>
    </article>
}

import React, { useState } from 'react'
import Layout from '../../components/Layout'
import { ResearchItem, AuthorLegend } from '../../components/Item'
import { research_en } from '../../data/Data'

export default function Research() {
    const [selected, setSelected] = useState(false)
    const items = research_en.filter(item => !selected || item.Selected)
    return <Layout>
        <div className="listing-header">
        <div className="page-heading"><h1>Research</h1></div>
        <div className="research-toolbar"><div className="filter-buttons" aria-label="Filter publications"><button type="button" aria-pressed={!selected} onClick={() => setSelected(false)}>All work</button><button type="button" aria-pressed={selected} onClick={() => setSelected(true)}>Selected</button></div><AuthorLegend /></div>
        </div>
        <div className="publication-list" aria-live="polite">{items.map(item => <ResearchItem props={item} key={item.Name} />)}</div>
    </Layout>
}
export const Head = () => <><title>Research — Wensi Ai</title><meta name="description" content="Publications by Wensi Ai on robot learning, simulation, mobile manipulation, and human-robot interaction." /></>

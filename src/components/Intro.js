import React from 'react'
import { contacts, research_topic, research_interest } from '../data/Info'
import '../styles/Home.css'

export default function Intro() {
    return <section className="intro" aria-labelledby="intro-title">
        <div className="intro-copy">
            <h1 id="intro-title">Wensi <span className="nickname">(Vince)</span> Ai</h1>
            <div className="intro-bio">
                <p>I am a CS PhD student at <span className="stanford-accent">Stanford University</span> advised by Prof. <a href="https://profiles.stanford.edu/fei-fei-li">Fei-Fei Li</a> in the <a href="https://svl.stanford.edu">Stanford Vision and Learning Lab (SVL)</a>. My research is in {research_topic}, with a focus on {research_interest}.</p>
                <p>Previously, I received my M.S. in Computer Science from Stanford and B.S. in Computer Science and Applied Math from <span className="ucla-accent">UCLA</span>. I was fortunate to work with Prof. <a href="https://jiajunwu.com">Jiajun Wu</a> and Prof. <a href="http://www.stat.ucla.edu/~ywu/">Ying-Nian Wu</a>.</p>
            </div>
            <div className="social-links" aria-label="Contact and profiles">
                <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
                    <defs>
                        <filter id="social-icon-gold" colorInterpolationFilters="sRGB">
                            <feColorMatrix type="matrix" values="0 0 0 0 1  0 0.180392 0 0 0.819608  0 0 1 0 0  0 0 0 1 0" />
                        </filter>
                    </defs>
                </svg>
                {contacts.map(contact => <a className="social-icon" key={contact.name} href={contact.url} aria-label={contact.name === 'Github' ? 'GitHub' : contact.name === 'Linkedin' ? 'LinkedIn' : contact.name}>
                    <img src={contact.img} alt="" width="34" height="34" />
                </a>)}
                <a className="social-icon" href="mailto:wsai@stanford.edu" aria-label="Email" title="wsai@stanford.edu">
                    <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true" focusable="false">
                        <circle cx="17" cy="17" r="17" fill="#000" />
                        <rect x="7" y="10" width="20" height="14" rx="1.5" fill="none" stroke="#fff" strokeWidth="1.8" />
                        <path d="m8 11 9 7 9-7" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
                    </svg>
                </a>
            </div>
        </div>
        <figure className="portrait"><img src="/selfie.jpg" alt="Wensi (Vince) Ai" width="1280" height="1707" /></figure>
    </section>
}

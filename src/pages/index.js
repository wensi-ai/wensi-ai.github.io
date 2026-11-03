import React from 'react'
import Layout from '../components/Layout'
import Intro from '../components/Intro'

export default function Home() {
    return <Layout>
        <Intro />
    </Layout>
}
export const Head = () => <><title>Wensi Ai</title><meta name="description" content="Wensi (Vince) Ai is a Computer Science PhD student at Stanford researching robot learning, simulation, imitation learning, and human data." /></>

import Head from 'next/head'
import Assistant from '../components/Assistant'
import PPTGenerator from '../components/PPTGenerator'
import ThreeMath from '../components/ThreeMath'
import HTMLGenerator from '../components/HTMLGenerator'

export default function Home() {
  return (
    <div className="min-h-screen p-6">
      <Head>
        <title>zk ai</title>
      </Head>

      <header className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">zk ai — Hackathon MVP</h1>
        <div className="text-sm text-neutral-400">Assistant: zk</div>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="p-4 bg-neutral-800 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">Assistant zk</h2>
          <Assistant />
        </section>

        <section className="p-4 bg-neutral-800 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">Prompt → PPT</h2>
          <PPTGenerator />
        </section>

        <section className="p-4 bg-neutral-800 rounded-lg md:col-span-1">
          <h2 className="text-xl font-semibold mb-2">3D Math Lab</h2>
          <ThreeMath />
        </section>

        <section className="p-4 bg-neutral-800 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">Prompt → HTML</h2>
          <HTMLGenerator />
        </section>
      </main>
    </div>
  )
}
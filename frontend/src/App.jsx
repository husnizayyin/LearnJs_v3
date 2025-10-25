import React from 'react'
import InfoForm from './components/InfoForm'

export default function App(){
  return (
    <div className="min-h-screen bg-base-200 py-10">
      <div className="container mx-auto px-4">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">LearnJs — Update Info</h1>
            <p className="text-sm opacity-70">Modern UI • Tailwind + DaisyUI</p>
          </div>
        </header>

        <main>
          <InfoForm />
        </main>

        <footer className="mt-10 text-center text-sm opacity-70">
          Built with ❤️ using Tailwind and DaisyUI
        </footer>
      </div>
    </div>
  )
}

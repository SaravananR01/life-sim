import React from 'react'

function Footer() {
  return (
    <footer className="bg-[#DD0303] text-[#FAB12F] py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

        <h3 className="happy-monkey-regular text-2xl">
          LifeSim
        </h3>

        <p className="text-lg text-center happy-monkey-regular">
          Anonymous. Fast. Thought-provoking.
        </p>

        <p className="text-md">
          © {new Date().getFullYear()} LifeSim
        </p>
      </div>
    </footer>
  )
}

export default Footer

export default function Navbar(){
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img src="/ai/logo.svg" alt="logo" className="h-10 w-10" />
          <span className="font-semibold text-lg">AI Brand</span>
        </div>
        <nav className="hidden md:flex gap-6 text-sm text-slate-700">
          <a href="#features">Features</a>
          <a href="#branding">Branding</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}

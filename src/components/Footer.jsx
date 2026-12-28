import { navLinks } from '../links'

const Footer = () => (
  <footer className="border-t border-neutral-800 py-8 text-neutral-400">
    <div className="container-page flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} Narayan Dura</p>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2">
        {navLinks.map(({ label, href }) => (
          <a key={label} href={href} className="transition-colors hover:text-neutral-100">{label}</a>
        ))}
      </nav>
    </div>
  </footer>
)

export default Footer

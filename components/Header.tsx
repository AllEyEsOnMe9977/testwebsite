export default function Header() {
  return (
    <header className="border-b border-neutral-900">
      <div className="container flex items-center justify-between h-16">
        <a className="font-semibold" href="/">YourName<span className="text-brand">.dev</span></a>
        <nav className="flex gap-3 text-sm text-neutral-300">
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
      </div>
    </header>
  );
}

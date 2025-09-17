import Header from '@/components/Header';
import ProjectCard from '@/components/ProjectCard';

const projects = [
  {
    title: 'AI Telegram Bot',
    description: 'Conversational bot serving 1200+ monthly users with Node.js and OpenAI API.',
    href: 'https://t.me/your_bot',
    stack: ['Node.js', 'Telegraf', 'Vercel', 'OpenAI'],
  },
  {
    title: 'VPN Sales Bot',
    description: 'Automated subscription management and payments integrated with Telegram.',
    href: '#',
    stack: ['Node.js', 'Stripe', 'Prisma'],
  },
  {
    title: 'Portfolio Starter',
    description: 'This very site—Next.js app router + Tailwind + blazing-fast deploys on Vercel.',
    href: '#',
    stack: ['Next.js', 'TailwindCSS', 'Vercel'],
  },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="container py-10 space-y-16">
        <section className="text-center space-y-5">
          <p className="text-sm uppercase tracking-widest text-brand">Hello, I&apos;m</p>
          <h1 className="text-4xl md:text-6xl font-extrabold">MrLoosePants</h1>
          <p className="text-neutral-300 max-w-2xl mx-auto">
            I build clever bots and automation in Node.js. Here are some things I&apos;ve shipped.
          </p>
          <div className="flex justify-center gap-3">
            <a href="#projects" className="btn">View Projects</a>
            <a href="mailto:hello@example.com" className="btn">Get In Touch</a>
          </div>
        </section>

        <section id="projects" className="space-y-6">
          <h2 className="text-2xl font-semibold">Projects</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {projects.map((p) => <ProjectCard key={p.title} project={p} />)}
          </div>
        </section>

        <section id="about" className="space-y-3">
          <h2 className="text-2xl font-semibold">About</h2>
          <p className="text-neutral-300">
            I&apos;m an AI-assisted developer focused on practical tools that scale. Node.js ESM is my home turf.
          </p>
        </section>

        <section id="contact" className="space-y-3">
          <h2 className="text-2xl font-semibold">Contact</h2>
          <p className="text-neutral-300">
            Email: <a className="underline" href="mailto:hello@example.com">hello@example.com</a>
          </p>
        </section>
      </main>
      <footer className="border-t border-neutral-900 py-8 text-center text-sm text-neutral-500">
        <div className="container">© {new Date().getFullYear()} Your Name — Built with Next.js & Vercel</div>
      </footer>
    </>
  );
}

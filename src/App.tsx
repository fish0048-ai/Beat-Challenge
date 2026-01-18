import { memo, useCallback, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

type LogoLinkProps = {
  href: string
  src: string
  alt: string
  className: string
}

const LOGOS: LogoLinkProps[] = [
  { href: 'https://vite.dev', src: viteLogo, alt: 'Vite logo', className: 'logo' },
  { href: 'https://react.dev', src: reactLogo, alt: 'React logo', className: 'logo react' },
]

const LogoLink = memo(function LogoLink({ href, src, alt, className }: LogoLinkProps) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      <img src={src} className={className} alt={alt} loading="lazy" />
    </a>
  )
})

function App() {
  const [count, setCount] = useState(0)
  const handleIncrement = useCallback(() => {
    setCount((value) => value + 1)
  }, [])

  return (
    <>
      <div>
        {LOGOS.map((logo) => (
          <LogoLink key={logo.href} {...logo} />
        ))}
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button type="button" onClick={handleIncrement}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App

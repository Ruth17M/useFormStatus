import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import ContactForm from './components/ContactForm'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ 'display': 'flex', 'alignItems': 'center', 'justifyContent': 'center', 'minHeight': '100vh' }}>
      <ContactForm />
    </div>
  )
}

export default App

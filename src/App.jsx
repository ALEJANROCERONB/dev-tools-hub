import { useState } from 'react'
import Sidebar from './components/Sidebar'
import JsonFormatter from './tools/JsonFormatter'
import Base64Tool from './tools/Base64Tool'
import ColorPicker from './tools/ColorPicker'
import RegexTester from './tools/RegexTester'
import UuidGenerator from './tools/UuidGenerator'
import LoremGenerator from './tools/LoremGenerator'
import './App.css'

const TOOLS = [
  { id: 'json',    label: 'JSON Formatter',    icon: '{}',  component: JsonFormatter },
  { id: 'base64',  label: 'Base64 Encoder',    icon: '64',  component: Base64Tool },
  { id: 'color',   label: 'Color Picker',       icon: '🎨',  component: ColorPicker },
  { id: 'regex',   label: 'Regex Tester',       icon: '.*',  component: RegexTester },
  { id: 'uuid',    label: 'UUID Generator',     icon: '#',   component: UuidGenerator },
  { id: 'lorem',   label: 'Lorem Generator',    icon: 'Aa',  component: LoremGenerator },
]

export default function App() {
  const [active, setActive] = useState('json')
  const ActiveTool = TOOLS.find(t => t.id === active)?.component

  return (
    <div className="app">
      <Sidebar tools={TOOLS} active={active} onSelect={setActive} />
      <main className="main">
        <div className="tool-wrapper">
          {ActiveTool && <ActiveTool />}
        </div>
      </main>
    </div>
  )
}

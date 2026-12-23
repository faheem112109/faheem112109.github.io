import {
  Lightbulb, BookOpen, MonitorSmartphone, Code2, Layers, LayoutTemplate, Server, Database, Wrench,
  Palette, Atom, Rocket, PenTool,
} from 'lucide-react'

// Only the icons named in portfolio.js are imported, so the bundle stays small.
const map = { Lightbulb, BookOpen, MonitorSmartphone, Code2, Layers, LayoutTemplate, Server, Database, Wrench, Palette, Atom, Rocket, PenTool }

export default function Icon({ name, ...props }) {
  const C = map[name] ?? Code2
  return <C aria-hidden="true" {...props} />
}

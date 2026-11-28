import { createFileRoute } from '@tanstack/react-router'
import './styled.css'

export const Route = createFileRoute('/styled')({
  component: () => <p className="repro-marker">styled by styled.css</p>,
})

import { createFileRoute } from '@tanstack/solid-router'
import './styled.css'

export const Route = createFileRoute('/styled')({
  component: () => <p class="repro-marker">styled by styled.css</p>,
})

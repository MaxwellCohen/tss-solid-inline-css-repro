import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: () => (
    <div>
      <p>
        Open <a href="/styled" target="_blank">/styled</a> in a new tab and view its page source.
      </p>
      <p>
        In the head, look for <code>&lt;style data-tsr-inline-css&gt;</code> followed by a{' '}
        <code>&lt;link rel="stylesheet" href="/assets/styled-….css"&gt;</code> for the same CSS.
      </p>
    </div>
  ),
})

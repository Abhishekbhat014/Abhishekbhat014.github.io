import React, { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import RecruiterPortfolio from './RecruiterPortfolio'

const WritingPage = lazy(() => import('./WritingPage'))
const isWriting = new URLSearchParams(window.location.search).get('view') === 'writing'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isWriting ? (
      <Suspense fallback={<p className="page-loading" role="status">Loading article…</p>}>
        <WritingPage />
      </Suspense>
    ) : <RecruiterPortfolio />}
  </StrictMode>,
)

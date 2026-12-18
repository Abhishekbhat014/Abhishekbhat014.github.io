import React from 'react'
import { BlogPostDetail } from './components/BlogPostDetail'
import './index.css'

export default function WritingPage() {
  return <BlogPostDetail onBack={() => window.location.assign('./#blogs')} />
}

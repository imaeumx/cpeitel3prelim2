import { useState } from 'react'
import { skillList } from './data'
import './App.css'

function App() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goBack = () => {
    setCurrentIndex((prev) => (prev === 0 ? skillList.length - 1 : prev - 1))
  }

  const goNext = () => {
    setCurrentIndex((prev) => (prev === skillList.length - 1 ? 0 : prev + 1))
  }

  const skill = skillList[currentIndex]

  return (
    <div className="container">
      <div className="content">
        <h1 className="title">10 Things that Require Zero Talent</h1>
        <p className="author">by Patricia Alizah Henson</p>
        
        <div className="skill-card">
          <img src={skill.url} alt={skill.alt} className="skill-image" />
          <h2 className="skill-title">{skill.thing}</h2>
          <p className="skill-detail">{skill.detail}</p>
        </div>

        <div className="button-group">
          <button className="btn btn-back" onClick={goBack}>
            BACK
          </button>
          <button className="btn btn-next" onClick={goNext}>
            NEXT
          </button>
        </div>

        <p className="counter">{currentIndex + 1} / {skillList.length}</p>
      </div>
    </div>
  )
}

export default App

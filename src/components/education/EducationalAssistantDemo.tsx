import { useState } from 'react'
import { educationalTopics } from '../../config/educationalTopics'

export function EducationalAssistantDemo() {
  const [topic, setTopic] = useState<(typeof educationalTopics)[number]>(educationalTopics[0])

  return (
    <div className="assistant-demo">
      <fieldset className="profile-switch assistant-topics" aria-controls="assistant-conversation">
        <legend className="sr-only">Elegí un tema para explorar</legend>
        {educationalTopics.map((item) => (
          <label key={item.id}>
            <input
              type="radio"
              name="assistant-topic"
              checked={topic.id === item.id}
              onChange={() => setTopic(item)}
            />
            <span>{item.label}</span>
          </label>
        ))}
      </fieldset>
      <div id="assistant-conversation" className="assistant-conversation" role="status" aria-atomic="true">
        <div key={topic.id + '-question'} className="assistant-message assistant-question">
          <p className="assistant-speaker">Pregunta</p>
          <p>{topic.question}</p>
        </div>
        <div key={topic.id + '-answer'} className="assistant-message assistant-answer">
          <p className="assistant-speaker">Respuesta de ejemplo</p>
          <p>{topic.answer}</p>
        </div>
      </div>
      <p className="assistant-note">Conversación ilustrativa. No es una consulta a una IA en tiempo real.</p>
    </div>
  )
}

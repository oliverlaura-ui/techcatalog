import { useState } from 'react'

const faqItems = [
  {
    question: '¿Qué es este sistema y para qué sirve?',
    answer: 'Este sistema es una plataforma web diseñada para facilitar la consulta, organización y gestión de información, ofreciendo a los usuarios una experiencia sencilla, rápida y accesible.',
  },
  {
    question: '¿Necesito registrarme para utilizar el sistema?',
    answer: 'No necesariamente. Algunas funcionalidades están disponibles para todos los visitantes, mientras que otras requieren iniciar sesión con una cuenta de usuario autorizada.',
  },
  {
    question: '¿Cómo puedo acceder a las funcionalidades exclusivas?',
    answer: 'Debes iniciar sesión utilizando tus credenciales. Una vez autenticado, podrás acceder a las opciones habilitadas según los permisos asignados a tu cuenta.',
  },
  {
    question: '¿Puedo utilizar el sistema desde mi celular?',
    answer: 'Sí. La plataforma cuenta con un diseño responsivo que permite visualizar y utilizar sus funcionalidades desde computadoras, tablets y teléfonos móviles.',
  },
  {
    question: '¿Qué hago si tengo problemas para utilizar el sistema?',
    answer: 'Puedes comunicarte con el administrador mediante el formulario de contacto o los canales de atención habilitados para recibir asistencia.',
  },
]

export function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="page faq-page">
      <div className="container faq-container">
        <div className="section-heading faq-heading">
          <span className="eyebrow">Centro de ayuda</span>
          <h1>Preguntas frecuentes</h1>
          <p>Encuentra respuestas rápidas sobre el uso, acceso y funcionamiento de TechCatalog.</p>
        </div>

        <div className="faq-list">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index
            const questionId = `faq-question-${index}`
            const answerId = `faq-answer-${index}`

            return (
              <article className={`faq-item${isOpen ? ' faq-item-open' : ''}`} key={item.question}>
                <h2>
                  <button
                    id={questionId}
                    className="faq-question"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                </h2>
                <div
                  id={answerId}
                  className="faq-answer"
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                >
                  <div><p>{item.answer}</p></div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}

import './Services.css'

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="services-content">
        <h2 className="services-title">How I can help</h2>
        <p className="services-description">
          Find guidance to help you understand your child's IEP and prepare for conversations with the school team.
        </p>
        <div className="services-cards">
          <article className="services-card">
            <h3>Plain-language explanations</h3>
            <p>Make sense of IEP terms and the information in your child's plan.</p>
          </article>
          <article className="services-card">
            <h3>Helpful examples</h3>
            <p>See examples that make the parts of an IEP easier to understand.</p>
          </article>
          <article className="services-card">
            <h3>Questions for your team</h3>
            <p>Prepare questions to bring to your child's IEP meetings.</p>
          </article>
        </div>
      </div>
    </section>
  )
}

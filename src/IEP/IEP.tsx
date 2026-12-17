import './IEP.css';

export default function IEP() {
  return (
    <section className="iep" id="iep">
      <div className="iep-introduction">
        <h1 className="iep-title">
            What is an IEP?
        </h1>
        <p className="iep-description">
            An Individualized Education Program (IEP) is a plan developed to ensure that a child with a disability identified under the law receives specialized instruction and related services.
        </p>
      </div>
      <div className="iep-cards">
        <article className="iep-card">
          <h2>The student</h2>
          <p>Every IEP begins with the student's strengths and areas where they need support.</p>
        </article>
        <article className="iep-card">
          <h2>The plan</h2>
          <p>The plan describes learning goals, services, and accommodations for the student.</p>
        </article>
        <article className="iep-card">
          <h2>The team</h2>
          <p>Families and school staff work together to create and review the plan.</p>
        </article>
      </div>
    </section>
  );
}
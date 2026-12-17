import './About.css'
import itherImage from "../assets/ithier-image.png";
type AboutProps = {
};

export default function About(props: AboutProps) {
  return (
    <div className="about" id="about"> 
      <div className="about-introduction">
        <div className="about-copy">
          <h1 className="about-title">About me</h1>
          <p className="about-subtitle">Jhonna Ithier</p>
          <p className="about-description">My name is Jhonna Ithier. IEP Field Guide makes school plans easier to understand, with plain-language explanations, helpful examples, and questions families can bring to the team. Here is some info about me: </p>
        </div>
        <a className="about-button" href="#services" aria-label="View services">
          <img
            className="about-placeholder"
            src={itherImage}
            alt="Jhonna Ithier"
          />
        </a>
      </div>

      <section className="about-achievements">

  <ul className="achievements-list">
    <li>
      <h3>Education &amp; Certification</h3>
      <ul>
        <li>Bachelor of Science in Industrial Organizational Psychology</li>
        <li>Master’s in Special Education, Holy Family University</li>
        <li>Educational Leadership Certification</li>
      </ul>
    </li>
    <li>
      <h3>Professional Roles</h3>
      <ul>
        <li>Interim Principal</li>
        <li>Assistant Principal</li>
        <li>Dean of Students</li>
        <li>IEP Case Manager</li>
        <li>Adjunct Professor, Moore College of Art</li>
      </ul>
    </li>
    <li>
      <h3>Organizations</h3>
      <ul>
        <li>Association for Supervision and Curriculum Development</li>
        <li>Vita Education Services</li>
        <li>Educational Testing Services</li>
        <li>Pennsylvania Department of Education</li>
      </ul>
    </li>
  </ul>
</section>
      
    </div>
  );
}
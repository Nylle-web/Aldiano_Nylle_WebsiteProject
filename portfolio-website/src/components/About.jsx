import GlassBubbles from './GlassBubbles'

const education = [
  { year: '2024—2025', school: 'Visayas State University', level: 'BS in Information Technology' },
  { year: '2022—2024', school: 'Isabel National Comprehensive School', level: 'Senior High School — ICT' },
  { year: '2017—2022', school: 'Isabel National Comprehensive School', level: 'Junior High School' },
]

const skills = [
  { name: 'Programming Languages', detail: 'C, C#, Java, Python, R, JavaScript' },
  { name: 'Web Technologies', detail: 'HTML, CSS, JavaScript' },
  { name: 'Front-End Frameworks', detail: 'React' },
  { name: 'Database', detail: 'MS SQL, NoSQL, MySQL' },
  { name: 'Networking', detail: 'RJ45 cable termination, network testing, troubleshooting' },
  { name: 'Development Tools', detail: 'Visual Studio, Visual Studio Code' },
  { name: 'Concepts', detail: 'CRUD operations, database management, GUI development, OOP' },
]

export default function About() {
  return (
    <section id="about" className="section about-section">
      <GlassBubbles />
      <div className="section-heading">
        <p className="kicker">About me</p>
        <h2>My Information.</h2>
      </div>
      <article className="profile-card">
        <img
          className="profile-photo"
          src={`${import.meta.env.BASE_URL}images/profile.jpg`}
          alt="Portrait of Nylle B. Aldiano"
        />
        <div className="profile-details">
          <h3>Nylle B. Aldiano</h3>
          <dl className="profile-meta">
            <div>
              <dt>Email</dt>
              <dd><a href="mailto:nyllebarbosaaldiano@gmail.com">nyllebarbosaaldiano@gmail.com</a></dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd><a href="#contact">Send me a message</a></dd>
            </div>
            <div>
              <dt>Course</dt>
              <dd>BS in Information Technology</dd>
            </div>
          </dl>
        </div>
      </article>
      <div className="about-grid">
        <article>
          <p>
            I study Information Technology and make apps and web pages. I also work with databases and networks.
            I like turning clear needs into useful, reliable projects.
          </p>
          <ul className="skill-list">
            {skills.map((skill) => (
              <li key={skill.name}>
                <strong>{skill.name}</strong>
                <span>{skill.detail}</span>
              </li>
            ))}
          </ul>
        </article>
        <div className="education-card">
          <p className="bento-label">MY PATH</p>
          {education.map((item, index) => (
            <article className="path-row" key={`${item.school}-${item.level}`}>
              <span>0{index + 1}</span>
              <time>{item.year}</time>
              <div><h3>{item.school}</h3><p>{item.level}</p></div>
            </article>
          ))}
          <p className="bento-label experience-label">EXPERIENCE</p>
          <article className="experience-row">
            <span>01</span>
            <div>
              <h3>University Immersion</h3>
              <p>Visayas State University — Isabel Campus</p>
              <p className="experience-description">
                Handled student requests and assisted with document processing.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
"use client";

import { teamMembers } from "@/data/foody-data";

export default function TeamSection() {
  return (
    <section id="team" className="team-section">
      <div className="page-container">
        <div className="section-header-center">
          <span className="section-kicker">foody</span>
          <h2 className="section-title-main">Meet Our Best Team</h2>
        </div>

        <div className="team-row">
          {teamMembers.map((member) => (
            <article key={member.id} className="team-card">
              <div className="team-photo-box">
                <img src={member.image} alt={member.name} className="team-photo" />
              </div>
              <h3 className="team-name">{member.name}</h3>
              <p className="team-role">{member.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

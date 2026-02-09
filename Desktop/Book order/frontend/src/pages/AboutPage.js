import React from 'react';
import { FiUsers, FiBookOpen, FiTarget, FiAward, FiHeart, FiGlobe } from 'react-icons/fi';
import { motion } from 'framer-motion';

const AboutPage = () => {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      bio: "Former librarian with 15+ years of experience in the publishing industry.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b786d4b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "Michael Chen",
      role: "Head Curator",
      bio: "Literature professor specializing in modern fiction and classics.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "Elena Rodriguez",
      role: "Community Manager",
      bio: "Passionate about building reading communities and author events.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    }
  ];

  const milestones = [
    { year: "2015", title: "Founded", description: "BookSage started as a small online bookstore" },
    { year: "2017", title: "10,000 Books", description: "Reached our first major collection milestone" },
    { year: "2019", title: "50,000 Users", description: "Welcomed our 50,000th reader to the community" },
    { year: "2021", title: "Mobile App", description: "Launched our award-winning mobile application" },
    { year: "2023", title: "Global Reach", description: "Expanded shipping to 50+ countries worldwide" }
  ];

  const values = [
    {
      icon: <FiBookOpen />,
      title: "Literary Excellence",
      description: "We curate only the highest quality books from around the world."
    },
    {
      icon: <FiUsers />,
      title: "Community First",
      description: "Building a vibrant community of readers is at our core."
    },
    {
      icon: <FiTarget />,
      title: "Accessibility",
      description: "Making great literature accessible to everyone, everywhere."
    },
    {
      icon: <FiHeart />,
      title: "Sustainability",
      description: "Eco-friendly packaging and sustainable business practices."
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content">
            <motion.h1 {...fadeInUp}>
              Our Story: More Than Just Books
            </motion.h1>
            <motion.p 
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              At BookSage, we believe every book has a story, and every reader deserves 
              to find theirs. We're on a mission to connect people with the books that 
              will change their lives.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <motion.div 
            className="mission-content card-blush"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <FiTarget className="mission-icon" />
            <h2>Our Mission</h2>
            <p className="mission-statement">
              To democratize access to great literature and foster a global community 
              of passionate readers through innovative technology, expert curation, 
              and unwavering dedication to the written word.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our Core Values
          </motion.h2>
          
          <motion.div 
            className="values-grid"
            variants={staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="value-card card-blush"
                variants={fadeInUp}
                whileHover={{ y: -10 }}
              >
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Milestones */}
      <section className="milestones-section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our Journey
          </motion.h2>
          
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                className="milestone"
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="milestone-year">{milestone.year}</div>
                <div className="milestone-content">
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Meet Our Team
          </motion.h2>
          
          <motion.div 
            className="team-grid"
            variants={staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                className="team-card card-blush"
                variants={fadeInUp}
                whileHover={{ y: -10 }}
              >
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <motion.div 
              className="stat-item"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 100 }}
            >
              <FiBookOpen className="stat-icon" />
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Books Available</div>
            </motion.div>
            
            <motion.div 
              className="stat-item"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 100, delay: 0.1 }}
            >
              <FiUsers className="stat-icon" />
              <div className="stat-number">50,000+</div>
              <div className="stat-label">Happy Readers</div>
            </motion.div>
            
            <motion.div 
              className="stat-item"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
            >
              <FiGlobe className="stat-icon" />
              <div className="stat-number">50+</div>
              <div className="stat-label">Countries Served</div>
            </motion.div>
            
            <motion.div 
              className="stat-item"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 100, delay: 0.3 }}
            >
              <FiAward className="stat-icon" />
              <div className="stat-number">4.8/5</div>
              <div className="stat-label">Customer Rating</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Join Our Reading Revolution</h2>
            <p>Become part of a community that celebrates the power of stories.</p>
            <div className="cta-buttons">
              <a href="/register" className="btn-blush">Join Free</a>
              <a href="/books" className="btn-outline-blush">Browse Books</a>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .about-page {
          padding-bottom: 80px;
        }

        .about-hero {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          color: white;
          padding: 100px 0;
          text-align: center;
          margin-bottom: 80px;
        }

        @media (max-width: 768px) {
          .about-hero {
            padding: 60px 0;
            margin-bottom: 60px;
          }
        }

        .hero-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .about-hero h1 {
          font-size: 3.5rem;
          font-weight: 700;
          margin-bottom: 30px;
          font-family: var(--font-secondary);
        }

        @media (max-width: 768px) {
          .about-hero h1 {
            font-size: 2.5rem;
          }
        }

        .hero-subtitle {
          font-size: 1.3rem;
          opacity: 0.9;
          line-height: 1.6;
          max-width: 600px;
          margin: 0 auto;
        }

        .mission-section {
          margin-bottom: 80px;
        }

        .mission-content {
          text-align: center;
          padding: 60px;
          max-width: 800px;
          margin: 0 auto;
        }

        @media (max-width: 768px) {
          .mission-content {
            padding: 40px 20px;
          }
        }

        .mission-icon {
          font-size: 3rem;
          color: var(--primary-color);
          margin-bottom: 30px;
        }

        .mission-content h2 {
          font-size: 2.5rem;
          margin-bottom: 20px;
          color: var(--dark-color);
        }

        .mission-statement {
          font-size: 1.2rem;
          color: var(--medium-gray);
          line-height: 1.6;
        }

        .values-section {
          margin-bottom: 100px;
        }

        .section-title {
          font-size: 2.5rem;
          text-align: center;
          margin-bottom: 50px;
          color: var(--dark-color);
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
        }

        @media (max-width: 1024px) {
          .values-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .values-grid {
            grid-template-columns: 1fr;
          }
        }

        .value-card {
          padding: 40px 30px;
          text-align: center;
          transition: transform var(--transition-normal);
        }

        .value-icon {
          font-size: 2.5rem;
          color: var(--primary-color);
          margin-bottom: 25px;
        }

        .value-card h3 {
          font-size: 1.5rem;
          margin-bottom: 15px;
          color: var(--dark-color);
        }

        .value-card p {
          color: var(--medium-gray);
          line-height: 1.5;
        }

        .milestones-section {
          margin-bottom: 100px;
        }

        .timeline {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
        }

        .timeline::before {
          content: '';
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 2px;
          height: 100%;
          background: linear-gradient(to bottom, transparent, var(--primary-color), transparent);
        }

        @media (max-width: 768px) {
          .timeline::before {
            left: 30px;
          }
        }

        .milestone {
          display: flex;
          align-items: center;
          margin-bottom: 60px;
          position: relative;
        }

        @media (max-width: 768px) {
          .milestone {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        .milestone:nth-child(even) {
          flex-direction: row-reverse;
        }

        @media (max-width: 768px) {
          .milestone:nth-child(even) {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        .milestone-year {
          flex: 1;
          font-size: 2rem;
          font-weight: 700;
          color: var(--primary-color);
          padding: 0 40px;
          text-align: center;
        }

        @media (max-width: 768px) {
          .milestone-year {
            padding: 0;
            text-align: left;
            margin-bottom: 15px;
            font-size: 1.8rem;
          }
        }

        .milestone-content {
          flex: 2;
          padding: 30px;
          background: white;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          position: relative;
        }

        .milestone-content::before {
          content: '';
          position: absolute;
          width: 20px;
          height: 20px;
          background: var(--primary-color);
          border-radius: 50%;
          top: 50%;
          transform: translateY(-50%);
        }

        .milestone:nth-child(odd) .milestone-content::before {
          left: -10px;
        }

        .milestone:nth-child(even) .milestone-content::before {
          right: -10px;
        }

        @media (max-width: 768px) {
          .milestone-content::before {
            left: -35px !important;
            right: auto !important;
          }
        }

        .milestone-content h3 {
          font-size: 1.5rem;
          margin-bottom: 10px;
          color: var(--dark-color);
        }

        .milestone-content p {
          color: var(--medium-gray);
          line-height: 1.5;
        }

        .team-section {
          margin-bottom: 100px;
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
        }

        @media (max-width: 1024px) {
          .team-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .team-grid {
            grid-template-columns: 1fr;
          }
        }

        .team-card {
          text-align: center;
          padding: 0 0 30px;
          overflow: hidden;
        }

        .team-image {
          width: 100%;
          height: 250px;
          overflow: hidden;
          margin-bottom: 25px;
        }

        .team-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-normal);
        }

        .team-card:hover .team-image img {
          transform: scale(1.05);
        }

        .team-info h3 {
          font-size: 1.5rem;
          margin-bottom: 8px;
          color: var(--dark-color);
        }

        .team-role {
          color: var(--primary-color);
          font-weight: 600;
          margin-bottom: 15px;
          font-size: 1rem;
        }

        .team-bio {
          color: var(--medium-gray);
          padding: 0 20px;
          line-height: 1.5;
        }

        .stats-section {
          margin-bottom: 100px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }

        .stat-item {
          text-align: center;
          padding: 40px 20px;
          background: white;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
        }

        .stat-icon {
          font-size: 2.5rem;
          color: var(--primary-color);
          margin-bottom: 20px;
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--dark-color);
          margin-bottom: 10px;
        }

        .stat-label {
          color: var(--medium-gray);
          font-size: 1.1rem;
        }

        .about-cta {
          background: linear-gradient(135deg, #f72585, #7209b7);
          color: white;
          padding: 100px 0;
          text-align: center;
        }

        @media (max-width: 768px) {
          .about-cta {
            padding: 60px 0;
          }
        }

        .cta-content {
          max-width: 600px;
          margin: 0 auto;
        }

        .cta-content h2 {
          font-size: 2.5rem;
          margin-bottom: 20px;
          font-family: var(--font-secondary);
        }

        @media (max-width: 768px) {
          .cta-content h2 {
            font-size: 2rem;
          }
        }

        .cta-content p {
          font-size: 1.2rem;
          opacity: 0.9;
          margin-bottom: 40px;
        }

        .cta-buttons {
          display: flex;
          gap: 20px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-outline-blush {
          background: transparent;
          border: 2px solid white;
          color: white;
        }

        .btn-outline-blush:hover {
          background: white;
          color: var(--primary-color);
        }
      `}</style>
    </div>
  );
};

export default AboutPage;
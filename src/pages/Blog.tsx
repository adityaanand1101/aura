import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import '../styles/about.css';

const Blog: React.FC = () => {
  const posts = [
    {
      id: 1,
      title: 'The Art of Safe Relocation',
      excerpt: "Expert insights into how we handle fragile shipments with 100% precision.",
      author: 'Annu Sharma',
      date: 'Feb 21, 2026',
      tag: 'Guides',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop'
    },
    {
      id: 2,
      title: 'Nationwide Logistics Trends',
      excerpt: "How technology is reshaping the supply chain for residential moving in India.",
      author: 'Logistics Desk',
      date: 'Feb 18, 2026',
      tag: 'Trends',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 3,
      title: 'Planning Your Corporate Move',
      excerpt: "Strategic checklist for office transitions with minimal business downtime.",
      author: 'Ops Team',
      date: 'Feb 15, 2026',
      tag: 'Business',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 4,
      title: 'Redefining Reliability in Relocation',
      excerpt: "Why consistency and punctuality are the true hallmarks of a premium shifting service.",
      author: 'Annu Sharma',
      date: 'Feb 08, 2026',
      tag: 'Integrity',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 5,
      title: 'Industrial Shifting: Heavy Machinery',
      excerpt: "How we move bulk assets and factory equipment with specialized loading protocols.",
      author: 'Industrial Unit',
      date: 'Feb 02, 2026',
      tag: 'Commercial',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 6,
      title: 'Home Moving: The Ultimate Checklist',
      excerpt: "A comprehensive day-by-day guide to ensure you are ready before our team arrives.",
      author: 'Guides Dept.',
      date: 'Jan 25, 2026',
      tag: 'Residential',
      image: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaad5b?q=80&w=2070&auto=format&fit=crop'
    }
  ];

  return (
    <div className="about-page-red">
      <div className="container section-padding">
        <div className="section-title-red" style={{ textAlign: 'center', marginBottom: '80px', marginTop: '100px' }}>
          <span className="tag-red">Insights & Intel</span>
          <h2>The Shifting Journal</h2>
          <p style={{ maxWidth: '600px', margin: '24px auto' }}>Expert advice and news for a smoother relocation journey across India.</p>
        </div>

        <div className="services-red-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))' }}>
          {posts.map((p, i) => (
            <motion.div 
              className="service-card-full-red" 
              key={i}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{ padding: 0, overflow: 'hidden' }}
            >
              <div style={{ height: '240px', overflow: 'hidden' }}>
                <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '30px' }}>
                <div style={{ display: 'flex', gap: '20px', marginBottom: '15px', color: 'var(--text-light)', fontSize: '0.8rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Calendar size={14} /> {p.date}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Tag size={14} color="var(--primary)" /> {p.tag}</span>
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--accent)' }}>{p.title}</h3>
                <p style={{ marginBottom: '25px', color: 'var(--text-light)', fontSize: '0.95rem' }}>{p.excerpt}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #eee', paddingTop: '20px' }}>
                   <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 700 }}>
                    <User size={16} color="var(--primary)" /> {p.author}
                  </span>
                  <button style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '5px' }}>
                    Read Post <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;

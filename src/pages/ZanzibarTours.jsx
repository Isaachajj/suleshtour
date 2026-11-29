import TourCard from '../components/TourCard';

const ZanzibarTours = () => {
  const tours = [
    { id: 1, image: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=800', title: 'Stone Town & Spice Tour', duration: 'Full Day', price: '85', description: 'Explore the historic alleys of Stone Town and taste the island\'s famous spices.', tags: ['History', 'Culture', 'Spices'] },
    { id: 2, image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800', title: 'Mnemba Island Dolphin Tour', duration: 'Half Day', price: '120', description: 'Swim with wild dolphins and snorkel in the crystal-clear waters of Mnemba Atoll.', tags: ['Dolphins', 'Snorkeling', 'Beach'] },
    { id: 3, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800', title: 'Nungwi Sunset Dhow Cruise', duration: '2 Hours', price: '45', description: 'Sail on a traditional dhow and witness a breathtaking Zanzibar sunset.', tags: ['Sunset', 'Dhow', 'Romantic'] },
  ];

  return (
    <div style={{ fontFamily: '"Montserrat", sans-serif', backgroundColor: '#fcfcfc', minHeight: '100vh' }}>
      
      <div style={{ padding: '150px 20px 60px', textAlign: 'center', backgroundColor: '#1B4D3E', color: '#fff' }}>
        <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: '48px', marginBottom: '15px' }}>Zanzibar Tours & Excursions</h1>
        <p style={{ fontSize: '18px', maxWidth: '700px', margin: '0 auto', opacity: 0.9 }}>
          Discover the magic of the Spice Island with our curated day trips and experiences.
        </p>
      </div>

      <div style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
        {tours.map(tour => <TourCard key={tour.id} {...tour} />)}
      </div>
    </div>
  );
};

export default ZanzibarTours;
import TourCard from '../components/TourCard';

const TanzaniaSafaris = () => {
  const safaris = [
    { id: 1, image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800', title: 'Serengeti Classic Migration', duration: '4 Days / 3 Nights', price: '1,450', description: 'Witness the Great Migration with millions of wildebeest and the Big Five.', tags: ['Migration', 'Big Five', 'Luxury Camp'] },
    { id: 2, image: 'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?q=80&w=800', title: 'Ultimate Tanzania Grand Safari', duration: '9 Days / 8 Nights', price: '3,850', description: 'The ultimate 9-day grand safari covering 5 parks including Tarangire and Serengeti.', tags: ['5 Parks', 'Big Five', 'Cultural'] },
    { id: 3, image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=800', title: 'Serengeti & Ngorongoro Crater', duration: '4 Days / 3 Nights', price: '1,350', description: 'Two icons in one safari - Serengeti plains and Ngorongoro Crater.', tags: ['Serengeti', 'Ngorongoro', 'Big Five'] },
  ];

  return (
    <div style={{ fontFamily: '"Montserrat", sans-serif', backgroundColor: '#fcfcfc', minHeight: '100vh' }}>
      
      {/* Header ya Ukurasa */}
      <div style={{ padding: '150px 20px 60px', textAlign: 'center', backgroundColor: '#1B4D3E', color: '#fff' }}>
        <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: '48px', marginBottom: '15px' }}>Tanzania Safari Packages</h1>
        <p style={{ fontSize: '18px', maxWidth: '700px', margin: '0 auto', opacity: 0.9 }}>
          Experience the thrill of African wildlife with our expertly crafted safari packages.
        </p>
      </div>

      {/* Grid ya Kadi */}
      <div style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
        {safaris.map(safari => <TourCard key={safari.id} {...safari} />)}
      </div>
    </div>
  );
};

export default TanzaniaSafaris;
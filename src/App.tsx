import React, { useState } from 'react';
import { ShoppingCart, Check, Star, ShieldCheck } from 'lucide-react';

// 1. Typage strict TypeScript (Interface Produit)
interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  rating: number;
  reviewsCount: number;
  description: string;
  imageUrl: string;
  sizes: string[];
}

// Données fictives du produit
const MOCK_PRODUCT: Product = {
  id: 'prod_101',
  title: 'Service Dev Web & Audit Code React',
  category: 'Prestation Marketplace',
  price: 150,
  rating: 4.9,
  reviewsCount: 28,
  description: 'Une révision complète de votre architecture React/TypeScript avec recommandations d’optimisation et d’accessibilité.',
  imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
  sizes: ['1h Consult', 'Pack Express', 'Projet Full'],
};

export default function App() {
  // 2. Gestion des états (State)
  const [selectedOption, setSelectedOption] = useState<string>(MOCK_PRODUCT.sizes[0]);
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const [isAdded, setIsAdded] = useState<boolean>(false);
  const [cartCount, setCartCount] = useState<number>(0);

  // 3. Fonction d'interaction (Simulation d'appel API / Supabase)
  const handleAddToCart = () => {
    setIsAdding(true);
    
    // Simulation d'une requête asynchrone (1 seconde)
    setTimeout(() => {
      setIsAdding(false);
      setIsAdded(true);
      setCartCount((prev) => prev + 1);

      // Revenir à l'état initial après 2.5s
      setTimeout(() => {
        setIsAdded(false);
      }, 2500);
    }, 800);
  };

  return (
    <div style={styles.container}>
      {/* Header Panier */}
      <header style={styles.header}>
        <span style={styles.logo}>Zelev<span style={{ color: '#6366f1' }}>.market</span></span>
        <div style={styles.cartBadge}>
          <ShoppingCart size={20} />
          <span style={styles.badge}>{cartCount}</span>
        </div>
      </header>

      {/* Carte Produit */}
      <main style={styles.card}>
        <div style={styles.imageContainer}>
          <img src={MOCK_PRODUCT.imageUrl} alt={MOCK_PRODUCT.title} style={styles.image} />
          <span style={styles.categoryBadge}>{MOCK_PRODUCT.category}</span>
        </div>

        <div style={styles.content}>
          <h2 style={styles.title}>{MOCK_PRODUCT.title}</h2>
          
          <div style={styles.ratingRow}>
            <Star size={16} fill="#f59e0b" color="#f59e0b" />
            <span style={styles.rating}>{MOCK_PRODUCT.rating}</span>
            <span style={styles.reviews}>({MOCK_PRODUCT.reviewsCount} avis)</span>
          </div>

          <p style={styles.description}>{MOCK_PRODUCT.description}</p>

          {/* Sélection d'option */}
          <div style={styles.section}>
            <label style={styles.label}>Formule sélectionnée :</label>
            <div style={styles.optionsGroup}>
              {MOCK_PRODUCT.sizes.map((option) => (
                <button
                  key={option}
                  onClick={() => setSelectedOption(option)}
                  style={{
                    ...styles.optionBtn,
                    ...(selectedOption === option ? styles.activeOptionBtn : {}),
                  }}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <hr style={styles.divider} />

          {/* Prix et Bouton d'action */}
          <div style={styles.footer}>
            <div>
              <span style={styles.priceLabel}>Prix total</span>
              <div style={styles.price}>{MOCK_PRODUCT.price} €</div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              style={{
                ...styles.actionBtn,
                ...(isAdded ? styles.successBtn : {}),
              }}
            >
              {isAdding ? (
                'Ajout en cours...'
              ) : isAdded ? (
                <>
                  <Check size={18} /> Ajouté !
                </>
              ) : (
                <>
                  <ShoppingCart size={18} /> Commander
                </>
              )}
            </button>
          </div>

          <div style={styles.guarantee}>
            <ShieldCheck size={14} color="#10b981" /> Paiement sécurisé via Stripe
          </div>
        </div>
      </main>
    </div>
  );
}

// 4. Styles Inline simples pour un rendu immédiat et propre
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f3f4f6',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  header: {
    width: '100%',
    maxWidth: '420px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  logo: { fontWeight: 'bold', fontSize: '20px', color: '#1f2937' },
  cartBadge: { position: 'relative', cursor: 'pointer', padding: '8px' },
  badge: {
    position: 'absolute',
    top: '2px',
    right: '2px',
    backgroundColor: '#6366f1',
    color: '#fff',
    borderRadius: '50%',
    width: '18px',
    height: '18px',
    fontSize: '11px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
  },
  card: {
    width: '100%',
    maxWidth: '420px',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
  },
  imageContainer: { position: 'relative', height: '200px' },
  image: { width: '100%', height: '100%', objectFit: 'cover' },
  categoryBadge: {
    position: 'absolute',
    top: '12px',
    left: '12px',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: '4px 10px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    color: '#374151',
  },
  content: { padding: '20px' },
  title: { margin: '0 0 8px 0', fontSize: '18px', color: '#111827' },
  ratingRow: { display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' },
  rating: { fontWeight: 'bold', fontSize: '14px', color: '#111827' },
  reviews: { fontSize: '13px', color: '#6b7280' },
  description: { fontSize: '14px', color: '#4b5563', lineHeight: '1.4', marginBottom: '16px' },
  section: { marginBottom: '16px' },
  label: { display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '8px' },
  optionsGroup: { display: 'flex', gap: '8px' },
  optionBtn: {
    flex: 1,
    padding: '8px',
    fontSize: '12px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    backgroundColor: '#ffffff',
    color: '#374151', // Fixe la couleur du texte non sélectionné en sombre
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  activeOptionBtn: {
    borderColor: '#6366f1',
    backgroundColor: '#6366f1',
    color: '#ffffff', // Texte blanc uniquement pour l'option active
    fontWeight: 'bold',
  },
  divider: { border: 'none', borderTop: '1px solid #f3f4f6', margin: '16px 0' },
  footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  priceLabel: { fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' },
  price: { fontSize: '22px', fontWeight: 'bold', color: '#111827' },
  actionBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#6366f1',
    color: '#fff',
    border: 'none',
    padding: '10px 18px',
    borderRadius: '10px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  successBtn: { backgroundColor: '#10b981' },
  guarantee: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#6b7280', marginTop: '16px', justifyContent: 'center' },
};
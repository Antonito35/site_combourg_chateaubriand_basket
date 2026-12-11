"use client";

import { useState, useRef } from "react";
import { loadStripe } from '@stripe/stripe-js'
import Link from "next/link";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import { products } from "../utils/products";

// ====================================================================
// START: CheckoutForm COMPONENT (avec la correction de la logique de paiement)
// ====================================================================

function CheckoutForm({ cart, cartTotal }) {
  const [name, setName] = useState("")
  const [firstName, setFirstName] = useState("")
  const [email, setEmail] = useState("")
  const [addressLine, setAddressLine] = useState("")
  const [city, setCity] = useState("")
  const [postalCode, setPostalCode] = useState("")
  const [phone, setPhone] = useState("")
  const [cgvAccepted, setCgvAccepted] = useState(false)
  const [processing, setProcessing] = useState(false)

  const handleCheckout = async () => {
    // Vérifications initiales
    if (!cart || cart.length === 0) {
      alert('Votre panier est vide.')
      return
    }
    if (!firstName || !name || !email) {
      alert('Veuillez renseigner votre prénom, nom et votre email.')
      return
    }
    if (!cgvAccepted) {
      alert('Vous devez accepter les Conditions Générales de Vente pour continuer.')
      return
    }

    setProcessing(true)
    try {
      // Le prix n'est pas envoyé : le serveur le recalcule à partir du catalogue
      const payloadCart = cart.map((it) => ({
        productId: it.productId,
        color: it.color,
        size: it.size,
        flocking: it.flocking,
        qty: it.qty || 1,
      }))
      // Build structured customer info and validate required fields
      const customerInfo = {
        name: `${firstName.trim()} ${name.trim()}`.trim(),
        firstName: firstName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        addressLine: addressLine.trim(),
        city: city.trim(),
        postalCode: postalCode.trim(),
      }

      const missing = []
      if (!customerInfo.firstName) missing.push('Prénom')
      if (!customerInfo.name) missing.push('Nom')
      if (!customerInfo.email) missing.push('Email')
      if (!customerInfo.phone) missing.push('Téléphone')
      if (!customerInfo.addressLine) missing.push('Adresse (ligne)')
      if (!customerInfo.city) missing.push('Ville')
      if (!customerInfo.postalCode) missing.push('Code postal')
      if (missing.length > 0) {
        alert('Veuillez renseigner les champs obligatoires : ' + missing.join(', '))
        setProcessing(false)
        return
      }

      // --- 1. Création de la session de paiement Stripe ---
      console.log('[checkout] Calling /api/create-checkout-session...')
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cart: payloadCart, customerInfo }),
      })

      console.log('[checkout] API response status:', res.status)
      const data = await res.json()
      console.log('[checkout] API response data:', data)

      // 🛑 GESTION D'ERREUR CRITIQUE : Arrêtez si l'API a échoué (400 ou 500)
      if (!res.ok || !data.id) {
        console.error('create-checkout-session failed:', data)
        alert(`Erreur lors de la création de la session de paiement.\n${data.message || 'Veuillez réessayer.'}`)
        setProcessing(false)
        return
      }

      const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
      console.log('[checkout] Publishable key present:', !!publishableKey)

      // 🛑 GESTION D'ERREUR STRIPE : Arrêtez si la clé publique manque
      if (!publishableKey) {
         alert('Erreur de configuration : Clé Stripe Publique manquante.')
         setProcessing(false)
         return
      }
      
      // --- 3. Initialisation et Redirection vers Stripe ---
      console.log('[checkout] Loading Stripe.js...')
      const stripe = await loadStripe(publishableKey)
      
      if (!stripe) {
        alert('Erreur: Impossible de charger le service de paiement Stripe.')
        setProcessing(false)
        return
      }

      console.log('[checkout] Redirecting to Stripe Checkout with session:', data.id)
      const result = await stripe.redirectToCheckout({ sessionId: data.id })
      
      // Si stripe.redirectToCheckout échoue (très rare)
      if (result && result.error) {
        console.error('stripe.redirectToCheckout error:', result.error)
        alert(`Erreur de redirection vers le paiement:\n${result.error.message}\n\nSi le problème persiste, vérifiez que votre compte Stripe est activé pour les paiements live.`)
      }

    } catch (err) {
      console.error(err)
      alert('Erreur inattendue: ' + (err.message || err))
    } finally {
      // Le traitement est terminé, que la redirection ait réussi ou échoué.
      setProcessing(false)
    }
  }

  return (
    <div className="mt-3">
      <input className="w-full mb-2 p-2 rounded bg-transparent border border-gray-600 text-white" placeholder="Prénom *" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
      <input className="w-full mb-2 p-2 rounded bg-transparent border border-gray-600 text-white" placeholder="Nom *" value={name} onChange={(e) => setName(e.target.value)} />
      <input className="w-full mb-2 p-2 rounded bg-transparent border border-gray-600 text-white" placeholder="Email *" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className="w-full mb-2 p-2 rounded bg-transparent border border-gray-600 text-white" placeholder="Téléphone *" value={phone} onChange={(e) => setPhone(e.target.value)} />
      <input className="w-full mb-2 p-2 rounded bg-transparent border border-gray-600 text-white" placeholder="Adresse (ligne) *" value={addressLine} onChange={(e) => setAddressLine(e.target.value)} />
      <div className="flex gap-2">
        <input className="flex-1 mb-2 p-2 rounded bg-transparent border border-gray-600 text-white" placeholder="Ville *" value={city} onChange={(e) => setCity(e.target.value)} />
        <input className="w-28 mb-2 p-2 rounded bg-transparent border border-gray-600 text-white" placeholder="Code postal *" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} />
      </div>
      
      <div className="mb-3 flex items-start gap-2">
        <input 
          type="checkbox" 
          id="cgv-checkbox" 
          checked={cgvAccepted} 
          onChange={(e) => setCgvAccepted(e.target.checked)}
          className="mt-1 w-4 h-4 cursor-pointer"
        />
        <label htmlFor="cgv-checkbox" className="text-sm text-gray-300 cursor-pointer">
          J'accepte les{' '}
          <a href="/cgv.html" target="_blank" className="text-orange-500 underline hover:text-orange-400">
            Conditions Générales de Vente
          </a>
          {' '}et la{' '}
          <a href="/politique-confidentialite.html" target="_blank" className="text-orange-500 underline hover:text-orange-400">
            Politique de Confidentialité
          </a>
          {' '}*
        </label>
      </div>

      <div className="text-sm text-gray-300 mb-2">Montant à payer: <strong>{cartTotal.toFixed(2)}€</strong></div>
      <button onClick={handleCheckout} disabled={processing || !cgvAccepted} className="w-full bg-green-600 text-white py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed">
        {processing ? 'Redirection vers le paiement...' : 'Payer'}
      </button>
    </div>
  )
}

// ====================================================================
// END: CheckoutForm COMPONENT
// ====================================================================


export default function Boutique() {
  // Dédupliquer par id (prévention en cas d'entrée dupliquée)
  const uniqueProducts = Array.from(new Map(products.map((p) => [p.id, p])).values())
  const [selectedCategory, setSelectedCategory] = useState("all")
  // Simple client-side cart state
  const [cart, setCart] = useState([])
  const cartRef = useRef(null)
  // control cart visibility on small screens
  const [cartVisible, setCartVisible] = useState(false)

  const addToCart = (product, color, size, flocking, customPrice = null) => {
    const key = `${product.id}::${color}::${size}::${flocking}`
    setCart((prev) => {
      const existing = prev.find((it) => it.key === key)
      if (existing) {
        return prev.map((it) => it.key === key ? { ...it, qty: it.qty + 1 } : it)
      }
      const image = (product.images && product.images[0]) || product.image || ''
      const price = customPrice !== null ? customPrice : product.price
      return [...prev, { key, productId: product.id, name: product.name, color, size, flocking, qty: 1, price: price, image }]
    })
    // show cart on mobile and scroll to the cart on the page
    setCartVisible(true)
    // wait a tick for DOM updates then scroll
    setTimeout(() => {
      if (cartRef.current) {
        cartRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
      } else {
        // fallback: scroll to top of page area
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }, 120)
  }

  const removeFromCart = (key) => {
    setCart((prev) => prev.filter((it) => it.key !== key))
  }

  const cartTotal = cart.reduce((s, it) => s + (it.price || 0) * (it.qty || 1), 0)

  const categories = [
    { key: "all", label: "Tous" },
    { key: "tshirt-coton", label: "T-shirt coton" },
    { key: "tshirt-sport", label: "T-shirt sport" },
    { key: "sweat-capuche", label: "Sweat capuche" },
    { key: "jogging", label: "Jogging" },
    { key: "debardeur-coton", label: "Débardeur coton" },
    { key: "debardeur-sport", label: "Débardeur sport" },
  ]

  const filteredProducts = selectedCategory === "all" ? uniqueProducts : uniqueProducts.filter((p) => p.category === selectedCategory)

  return (
    <Layout title="Boutique - Combourg Châteaubriand Basket" description="Commandez les maillots et équipements officiels du club Combourg Châteaubriand Basket. Livraison disponible, paiement sécurisé.">
      <h1 className="text-4xl font-bold mb-6 text-center">Boutique</h1>

      <div className="w-full">
        <div className="mx-auto max-w-6xl px-6">
          {/* Mobile: button to show/hide cart so it doesn't occupy full page */}
          <div className="mb-4 lg:hidden text-right">
            <button
              onClick={() => setCartVisible((v) => !v)}
              className="inline-block px-4 py-2 bg-green-600 text-white rounded"
            >
              {cartVisible ? 'Masquer le panier' : `Voir le panier (${cart.length})`}
            </button>
          </div>
          <div className="grid grid-cols-12 gap-6">
            {/* Left: products area (takes 8 columns) */}
            <div className="col-span-12 lg:col-span-8">
              <h2 className="text-2xl font-semibold mb-4">Produits</h2>

              {/* Barre de filtres */}
              <div className="flex flex-wrap gap-3 mb-6">
                {categories.map((c) => (
                  <button
                    key={c.key}
                    onClick={() => setSelectedCategory(c.key)}
                    className={`px-4 py-2 rounded ${selectedCategory === c.key ? 'bg-green-600 text-white' : 'bg-gray-700 text-gray-200'}`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredProducts.map((product) => (
                  <div key={product.id}>
                    <ProductCard product={product} addToCart={addToCart} />
                  </div>
                ))}
              </div>
            </div>

            {/* Right: cart sidebar (takes 4 columns) */}
            <aside className="col-span-12 lg:col-span-4">
              <div ref={cartRef} className="cart-sidebar border border-gray-500 rounded-lg p-4 max-h-[70vh] overflow-y-auto">
                {/* On small screens, hide content unless cartVisible is true */}
                <div className={`${cartVisible ? 'block' : 'hidden'} lg:block`}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-semibold text-white">Votre panier</h3>
                  </div>
                  {cart.length === 0 ? (
                    <div className="text-sm text-gray-300 text-center">Votre panier est vide.</div>
                  ) : (
                    <div className="space-y-3">
                      {cart.map((it) => (
                        <div key={it.key} className="flex items-center gap-3 bg-[#1b1b1b] p-2 rounded">
                          {it.image && <img src={it.image} alt={it.name} className="w-16 h-16 object-contain rounded" />}
                          <div className="flex-1 text-left">
                            <div className="font-semibold">{it.name}</div>
                            <div className="text-sm text-gray-300">{it.color} • {it.size} • {it.flocking}</div>
                            <div className="text-sm text-gray-200">{it.qty} × {it.price}€</div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">{(it.price * it.qty).toFixed(2)}€</div>
                            <button onClick={() => removeFromCart(it.key)} className="text-sm text-red-500 mt-2">Retirer</button>
                          </div>
                        </div>
                      ))}
                      <div className="pt-2 border-t border-gray-600 text-right">
                        <div className="text-lg font-bold">Total: {cartTotal.toFixed(2)}€</div>
                      </div>
                    </div>
                  )}
                  {/* Checkout form */}
                  <div className="mt-4">
                    <h4 className="text-md font-semibold text-white mb-2">Informations de paiement</h4>
                    <CheckoutForm
                      cart={cart}
                      cartTotal={cartTotal}
                    />
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </Layout>
  );
}
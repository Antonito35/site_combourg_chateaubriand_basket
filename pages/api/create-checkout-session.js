import Stripe from "stripe"
import { getProduct, getUnitPrice, SIZES, DEFAULT_COLORS } from "../../utils/products"

const MAX_QTY_PER_ITEM = 20
const MAX_ITEMS = 30
// Stripe limite chaque valeur de metadata à 500 caractères
const METADATA_MAX = 500

// Tronque les champs texte du client pour éviter les valeurs démesurées
function cleanText(value, max = 200) {
  return String(value || "").trim().slice(0, max)
}

// Reconstruit chaque article à partir du catalogue serveur.
// Le prix envoyé par le navigateur est ignoré. Renvoie null si un article est invalide.
function buildServerCart(cart) {
  const items = []
  for (const raw of cart) {
    const product = getProduct(raw && raw.productId)
    if (!product) return null

    const color = String(raw.color || "")
    const size = String(raw.size || "")
    const flocking = String(raw.flocking || "").toUpperCase()
    const qty = Number(raw.qty || 1)

    if (!(product.colors || DEFAULT_COLORS).includes(color)) return null
    if (!(product.sizes || SIZES).includes(size)) return null
    if (!/^[A-Z]{2}$/.test(flocking)) return null
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY_PER_ITEM) return null

    items.push({
      name: product.name,
      color,
      size,
      flocking,
      price: getUnitPrice(product, size),
      qty,
    })
  }
  return items
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST")
    res.status(405).end("Method Not Allowed")
    return
  }

  // Nettoie la clé d'environnement pour éviter les espaces ou guillemets parasites
  const rawKey = process.env.STRIPE_SECRET_KEY || ""
  const stripeSecret = rawKey.trim().replace(/^\"|\"$/g, "")
  if (!stripeSecret) {
    console.error("[create-checkout-session] STRIPE_SECRET_KEY not set in environment")
    res.status(500).json({ statusCode: 500, message: "Le paiement est momentanément indisponible." })
    return
  }

  const stripe = new Stripe(stripeSecret)

  try {
    const { cart, customerInfo = {} } = req.body || {}

    if (!Array.isArray(cart) || cart.length === 0 || cart.length > MAX_ITEMS) {
      res.status(400).json({ statusCode: 400, message: "Panier vide ou invalide." })
      return
    }

    const items = buildServerCart(cart)
    if (!items) {
      res.status(400).json({ statusCode: 400, message: "Un article du panier est invalide. Merci de vider le panier et de recommencer." })
      return
    }

    const customerEmail = cleanText(customerInfo.email, 254)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      res.status(400).json({ statusCode: 400, message: "Adresse e-mail invalide." })
      return
    }

    // Le panier détaillé sert aux e-mails de commande. S'il dépasse la limite Stripe,
    // on ne l'attache pas : les e-mails utiliseront alors les lignes Stripe (qui contiennent aussi couleur/taille/flocage).
    const cartJson = JSON.stringify(items)

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: items.map((item) => ({
        price_data: {
          currency: "eur",
          product_data: {
            name: `${item.name} (${item.color}) - ${item.size} - ${item.flocking}`,
          },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.qty,
      })),
      mode: "payment",
      success_url: `${req.headers.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin}/boutique`,
      customer_email: customerEmail,
      metadata: {
        customerName: cleanText(customerInfo.name),
        customerFirstName: cleanText(customerInfo.firstName),
        customerPhone: cleanText(customerInfo.phone, 30),
        customerCity: cleanText(customerInfo.city),
        customerPostalCode: cleanText(customerInfo.postalCode, 10),
        customerAddressLine: cleanText(customerInfo.addressLine, 300),
        ...(cartJson.length <= METADATA_MAX ? { cart: cartJson } : {}),
      },
    })

    console.log("[create-checkout-session] Session created:", session.id)
    res.status(200).json({ id: session.id })
  } catch (err) {
    // Détails techniques uniquement dans les logs serveur, message générique pour le visiteur
    console.error("[create-checkout-session] error:", err && err.type, err && err.code, err && err.message)
    res.status(500).json({ statusCode: 500, message: "Impossible de créer le paiement. Veuillez réessayer plus tard." })
  }
}

# Conseillère d'Orientation IA

Une plateforme révolutionnaire qui utilise l'intelligence artificielle pour fournir des conseils d'orientation personnalisés aux élèves. Notre conseillère IA analyse le profil de chaque utilisateur et génère des programmes d'orientation adaptés à partir d'une bibliothèque de ressources expertes.

## 🚀 Fonctionnalités

- **IA Avancée** : Utilisation de GPT-4 et d'embeddings pour des recommandations personnalisées
- **Bibliothèque de Ressources** : Accès à des milliers de PDFs d'orientation validés par des experts
- **RAG (Retrieval Augmented Generation)** : Recherche sémantique dans les documents pour des réponses contextuelles
- **Programmes Personnalisés** : Génération de programmes d'orientation sur mesure
- **Interface de Chat** : Interaction naturelle avec la conseillère IA
- **Gestion des Abonnements** : Système de paiement Stripe intégré
- **Authentification Sécurisée** : Gestion des utilisateurs avec Supabase Auth

## 🛠️ Stack Technique

### Frontend
- **Next.js 14+** (App Router, Server Components)
- **TypeScript** (strict mode)
- **Tailwind CSS** (styling)
- **React Hook Form** + **Zod** (formulaires)
- **Tanstack Query** (gestion d'état)

### Backend & Services
- **Supabase** (Auth, PostgreSQL, Storage, pgvector)
- **Stripe** (paiements et abonnements)
- **OpenAI** (GPT-4, embeddings)
- **LangChain** (traitement des documents)

## 📁 Architecture

```
src/
├── app/                    # App Router Next.js
│   ├── (auth)/            # Routes d'authentification
│   ├── (marketing)/       # Pages publiques
│   ├── (dashboard)/       # Pages protégées
│   ├── (onboarding)/      # Quiz d'onboarding
│   ├── payment/           # Pages de paiement
│   └── api/               # API routes
├── components/            # Composants React
│   ├── ui/               # Composants UI réutilisables
│   ├── auth/             # Composants d'authentification
│   ├── dashboard/        # Composants du dashboard
│   ├── library/          # Composants de la bibliothèque
│   ├── ai/               # Composants IA
│   └── shared/           # Composants partagés
├── lib/                  # Utilitaires et configurations
│   ├── supabase/         # Configuration Supabase
│   ├── stripe/           # Configuration Stripe
│   ├── openai/           # Configuration OpenAI
│   ├── pdf/              # Traitement des PDFs
│   └── utils/            # Utilitaires généraux
├── hooks/                # Hooks React personnalisés
├── types/                # Types TypeScript
└── middleware.ts         # Middleware Next.js
```

## 🗄️ Base de Données

### Tables Principales
- **users** : Profils utilisateurs (extension de auth.users)
- **subscriptions** : Abonnements Stripe
- **documents** : Bibliothèque de PDFs
- **document_chunks** : Chunks vectorisés avec embeddings
- **programs** : Programmes générés pour les utilisateurs
- **chat_sessions** : Sessions de chat
- **chat_messages** : Messages de chat

### Sécurité
- Row Level Security (RLS) activé sur toutes les tables
- Politiques de sécurité pour protéger les données utilisateur
- Vérification des abonnements actifs pour l'accès aux ressources

## 🚀 Installation

1. **Cloner le projet**
   ```bash
   git clone <repository-url>
   cd edtech-nikita-aiinprod
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configuration des variables d'environnement**
   ```bash
   cp env.example .env.local
   ```
   
   Remplir les variables dans `.env.local` :
   ```bash
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   
   # Stripe
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=your_webhook_secret
   
   # OpenAI
   OPENAI_API_KEY=your_openai_api_key
   
   # URLs
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Configuration Supabase**
   ```bash
   npx supabase init
   npx supabase start
   npx supabase db reset
   ```

5. **Configuration Stripe**
   - Créer des produits d'abonnement (Monthly/Yearly)
   - Configurer les webhooks
   - Ajouter les IDs des produits dans les variables d'environnement

6. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

## 🔧 Configuration

### Supabase
1. Créer un nouveau projet Supabase
2. Activer l'extension pgvector
3. Exécuter les migrations dans `supabase/migrations/`
4. Configurer les politiques RLS

### Stripe
1. Créer un compte Stripe
2. Créer deux produits d'abonnement (mensuel/annuel)
3. Configurer les webhooks pour `/api/webhooks/stripe`
4. Récupérer les clés API

### OpenAI
1. Créer un compte OpenAI
2. Générer une clé API
3. Configurer les limites d'usage

## 📚 Utilisation

### Flux Utilisateur
1. **Landing Page** → Présentation du service
2. **Inscription** → Création de compte
3. **Paiement** → Souscription à un plan
4. **Dashboard** → Accès aux fonctionnalités
5. **IA Coach** → Interaction avec la conseillère
6. **Library** → Consultation des ressources
7. **Programmes** → Suivi des recommandations

### Pipeline de Traitement des PDFs
1. **Upload** → Supabase Storage
2. **Extraction** → pdf-parse
3. **Chunking** → Découpage en segments
4. **Embedding** → Génération d'embeddings OpenAI
5. **Stockage** → Supabase pgvector
6. **Indexation** → Index HNSW pour recherche rapide

## 🔒 Sécurité

- Variables sensibles uniquement côté serveur
- RLS activé sur toutes les tables Supabase
- Validation Zod sur tous les endpoints API
- Vérification signature Stripe webhooks
- CORS configuré pour les API routes
- CSP headers dans next.config.js

## 🚀 Déploiement

### Vercel (Recommandé)
1. Connecter le repository GitHub
2. Configurer les variables d'environnement
3. Déployer automatiquement

### Autres Plateformes
- Netlify
- Railway
- DigitalOcean App Platform

## 📈 Monitoring

- Logs Supabase pour la base de données
- Logs Stripe pour les paiements
- Logs OpenAI pour l'usage API
- Monitoring Vercel pour les performances

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question ou problème :
- Créer une issue sur GitHub
- Contacter l'équipe de développement
- Consulter la documentation Supabase/Stripe/OpenAI

---

**Conseillère d'Orientation IA** - Révolutionner l'orientation scolaire avec l'IA 🚀
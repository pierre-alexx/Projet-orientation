# Mode Développement - Bypass Authentification

## 🚀 Activation du Mode Développement

Pour tester l'application localement sans passer par l'authentification et les paiements, ajoutez cette variable d'environnement à votre fichier `.env.local` :

```bash
# Mode développement - bypass authentification
BYPASS_AUTH=true
```

## ✅ Ce qui est bypassé en mode développement

### 🔐 Authentification
- ✅ Middleware de protection des routes désactivé
- ✅ Utilisateur mock connecté automatiquement
- ✅ Pas besoin de se connecter pour accéder aux pages protégées

### 💳 Abonnement
- ✅ Abonnement actif simulé (plan yearly)
- ✅ Accès complet à toutes les fonctionnalités
- ✅ Pas de vérification de statut d'abonnement

### 🎯 Pages Accessibles
- ✅ `/dashboard` - Tableau de bord
- ✅ `/library` - Bibliothèque de ressources
- ✅ `/ai-coach` - Chat avec l'IA
- ✅ `/profile` - Gestion du profil
- ✅ Toutes les pages protégées

## 🛠️ Utilisation

1. **Ajoutez la variable d'environnement** :
   ```bash
   echo "BYPASS_AUTH=true" >> .env.local
   ```

2. **Redémarrez le serveur** :
   ```bash
   npm run dev
   ```

3. **Accédez directement aux pages** :
   - `http://localhost:3000/dashboard`
   - `http://localhost:3000/library`
   - `http://localhost:3000/ai-coach`
   - `http://localhost:3000/profile`

## 🎨 Interface de Développement

- **Banner jaune** en haut de page indiquant le mode développement
- **Utilisateur mock** : "Utilisateur Développement" (dev@example.com)
- **Abonnement mock** : Plan yearly actif

## ⚠️ Important

- **Uniquement en développement** : `NODE_ENV=development`
- **Ne pas utiliser en production** : La variable `BYPASS_AUTH` n'a aucun effet en production
- **Variables d'environnement** : Assurez-vous que vos vraies variables Supabase/Stripe sont configurées pour les API routes

## 🔄 Désactivation

Pour désactiver le mode développement, supprimez ou commentez la variable :

```bash
# BYPASS_AUTH=true
```

Puis redémarrez le serveur.

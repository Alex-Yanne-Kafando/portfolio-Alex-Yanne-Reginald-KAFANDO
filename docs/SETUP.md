# Guide d'installation et de configuration

## Prérequis
- Un éditeur de code (VS Code, Cursor, etc.).
- Un compte [Supabase](https://supabase.com/) pour la base de données et l'authentification backend.
- Un compte GitHub pour l'hébergement public.

## Étapes d'installation

### 1. Cloner le dépôt
\`\`\`bash
git clone https://github.com/VOTRE_PSEUDO/VOTRE_REPO.git
cd VOTRE_REPO
\`\`\`

### 2. Configuration de Supabase (Base de données)
Rendez-vous dans l'éditeur SQL de votre projet Supabase et exécutez le script suivant pour créer la table et configurer la sécurité (RLS) :

\`\`\`sql
-- Création de la table
CREATE TABLE messages (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  message text NOT NULL,
  is_read boolean DEFAULT false,
  is_replied boolean DEFAULT false,
  reply text,
  deleted_at timestamp with time zone
);

-- Activation de la sécurité (Row Level Security)
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Autoriser le formulaire public (portfolio) à insérer des messages
CREATE POLICY "Public_Insert_Only" ON messages FOR INSERT TO anon WITH CHECK (true);

-- Autoriser l'administrateur connecté à lire/modifier/supprimer
CREATE POLICY "Admin_Full_Access" ON messages FOR ALL TO authenticated USING (true) WITH CHECK (true);
\`\`\`

### 3. Configuration de l'Authentification (Admin)
Pour sécuriser l'accès au tableau de bord (`/admin`) :
1. Dans Supabase, allez dans **Authentication > Providers** et assurez-vous que **Email** est activé.
2. Allez dans **Authentication > Users** et créez un nouvel utilisateur avec votre adresse email et un mot de passe sécurisé. Ce seront vos identifiants administrateur.

### 4. Configuration des clés API
Dans les fichiers `js/script.js` (pour le portfolio) et `js/admin-script.js` (pour le dashboard) :
- Remplacez `SB_URL` par l'URL de votre projet Supabase.
- Remplacez `SB_KEY` par votre **clé publique (anon)**. 
- *⚠️ Ne mettez jamais de clé `service_role` dans le code public.*

## Déploiement
Ce projet est conçu pour être hébergé statiquement et gratuitement via [GitHub Pages](https://pages.github.com/). 
Il suffit de pousser le code sur la branche `main` et d'activer l'option GitHub Pages dans les paramètres du dépôt. L'interface d'administration sera protégée par Supabase Auth.
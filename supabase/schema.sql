-- =============================================================
-- Cartection : schéma de la base Supabase (PostgreSQL)
-- À exécuter dans Supabase > SQL Editor pour recréer la base.
-- =============================================================


-- -------------------------------------------------------------
-- Table : collection
-- Une ligne = une carte possédée par un utilisateur.
-- -------------------------------------------------------------
create table public.collection (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  carte_id text not null,          -- identifiant TCGdex, ex. "base2-4"
  local_id text not null,          -- numéro dans la série, ex. "4"
  nom text not null,               -- nom de la carte
  image text,                      -- adresse de l'image (peut être vide)
  ajoute_le timestamptz not null default now(),
  primary key (user_id, carte_id)  -- une même carte une seule fois par utilisateur
);


-- -------------------------------------------------------------
-- Droits sur la table (niveau 1 : que peut faire ce rôle ?)
-- Uniquement les utilisateurs connectés, et uniquement
-- les opérations utilisées par l'application.
-- -------------------------------------------------------------
grant select, insert, delete on public.collection to authenticated;


-- -------------------------------------------------------------
-- Sécurité ligne par ligne (niveau 2 : quelles lignes ?)
-- Chaque utilisateur ne voit et ne modifie que ses propres cartes.
-- -------------------------------------------------------------
alter table public.collection enable row level security;

create policy "Lire sa collection"
  on public.collection for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Ajouter à sa collection"
  on public.collection for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Retirer de sa collection"
  on public.collection for delete
  to authenticated
  using ((select auth.uid()) = user_id);
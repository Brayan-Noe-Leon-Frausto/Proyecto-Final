-- Tabla de categorías
create table categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  label text not null,
  created_at timestamptz default now()
);

-- Tabla de productos
create table products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  price numeric(10,2) not null check (price >= 0),
  category_id uuid references categories(id) on delete set null,
  image_url text not null default '',
  unit text not null default 'por unidad',
  in_stock boolean not null default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Trigger para updated_at automático
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger products_updated_at
  before update on products
  for each row execute function update_updated_at();

-- Políticas RLS (Row Level Security) — lectura pública, escritura pública (sin auth)
alter table products enable row level security;
alter table categories enable row level security;

create policy "Public read products" on products for select using (true);
create policy "Public insert products" on products for insert with check (true);
create policy "Public update products" on products for update using (true);
create policy "Public delete products" on products for delete using (true);

create policy "Public read categories" on categories for select using (true);
create policy "Public insert categories" on categories for insert with check (true);

-- Seed de categorías
insert into categories (name, label) values
  ('alimento', 'Alimento'),
  ('medicamento', 'Medicamento'),
  ('accesorio', 'Accesorio'),
  ('higiene', 'Higiene'),
  ('suplemento', 'Suplemento'),
  ('otro', 'Otro');

-- Seed de 16 productos de ejemplo
insert into products (name, description, price, category_id, image_url, unit, in_stock) values
  ('Croquetas Royal Canin Adult 15kg', 'Alimento seco balanceado para perros adultos de todas las razas. Rico en proteínas y vitaminas esenciales.', 899.00, (select id from categories where name='alimento'), 'https://placehold.co/400x300/e7f3e8/2d6a4f?text=Royal+Canin', 'por bolsa', true),
  ('Purina Pro Plan Gato 3kg', 'Alimento premium para gatos adultos con pollo real como primer ingrediente.', 459.00, (select id from categories where name='alimento'), 'https://placehold.co/400x300/e7f3e8/2d6a4f?text=Pro+Plan+Gato', 'por bolsa', true),
  ('Alimento Húmedo Pedigree x12', 'Pack de 12 latas de alimento húmedo para perros. Sabor res y pollo.', 320.00, (select id from categories where name='alimento'), 'https://placehold.co/400x300/e7f3e8/2d6a4f?text=Pedigree+Húmedo', 'pack 12 latas', true),
  ('Snacks Dentales Greenies M x12', 'Premios dentales para perros medianos. Reduce el sarro y refresca el aliento.', 185.00, (select id from categories where name='alimento'), 'https://placehold.co/400x300/e7f3e8/2d6a4f?text=Greenies', 'por caja', true),
  ('Antiparasitario Bravecto Perro 10-20kg', 'Protección contra pulgas y garrapatas por hasta 12 semanas. Tableta masticable.', 650.00, (select id from categories where name='medicamento'), 'https://placehold.co/400x300/e7f3e8/2d6a4f?text=Bravecto', 'por tableta', true),
  ('Frontline Plus Gato x3 pipetas', 'Antiparasitario externo para gatos. Elimina pulgas, garrapatas y piojos.', 420.00, (select id from categories where name='medicamento'), 'https://placehold.co/400x300/e7f3e8/2d6a4f?text=Frontline', 'pack 3 pipetas', true),
  ('Meloxicam Vet 1.5mg/ml 10ml', 'Antiinflamatorio y analgésico para perros. Uso bajo prescripción veterinaria.', 210.00, (select id from categories where name='medicamento'), 'https://placehold.co/400x300/e7f3e8/2d6a4f?text=Meloxicam', 'frasco 10ml', true),
  ('Correa Retráctil 5m hasta 25kg', 'Correa extensible con freno automático y mango ergonómico. Color negro.', 349.00, (select id from categories where name='accesorio'), 'https://placehold.co/400x300/e7f3e8/2d6a4f?text=Correa+Retráctil', 'por pieza', true),
  ('Collar Antiparasitario Seresto 8 meses', 'Collar de larga duración contra pulgas y garrapatas. Talla mediana.', 580.00, (select id from categories where name='accesorio'), 'https://placehold.co/400x300/e7f3e8/2d6a4f?text=Seresto', 'por pieza', true),
  ('Cama Ortopédica Memory Foam L', 'Cama con espuma viscoelástica para perros grandes. Funda lavable.', 790.00, (select id from categories where name='accesorio'), 'https://placehold.co/400x300/e7f3e8/2d6a4f?text=Cama+Ortopédica', 'por pieza', true),
  ('Shampoo Medicado Malaseb 250ml', 'Shampoo antifúngico y antibacterial. Ideal para dermatitis y problemas de piel.', 310.00, (select id from categories where name='higiene'), 'https://placehold.co/400x300/e7f3e8/2d6a4f?text=Malaseb', 'frasco 250ml', true),
  ('Cepillo Furminator Perro Pelo Corto', 'Herramienta deslanadora que reduce la muda hasta un 90%. Para perros de pelo corto.', 420.00, (select id from categories where name='higiene'), 'https://placehold.co/400x300/e7f3e8/2d6a4f?text=Furminator', 'por pieza', true),
  ('Toallitas Húmedas Hipoalergénicas x50', 'Toallitas para limpieza de patas, orejas y zonas sensibles. Sin alcohol.', 89.00, (select id from categories where name='higiene'), 'https://placehold.co/400x300/e7f3e8/2d6a4f?text=Toallitas', 'paquete 50 pzas', true),
  ('Omega 3 + Vitamina E 60 cápsulas', 'Suplemento para piel y pelo brillante. Reduce la inflamación articular.', 280.00, (select id from categories where name='suplemento'), 'https://placehold.co/400x300/e7f3e8/2d6a4f?text=Omega+3', 'frasco 60 cápsulas', true),
  ('Probióticos FortiFlora x30 sobres', 'Suplemento probiótico para equilibrar la flora intestinal de perros y gatos.', 420.00, (select id from categories where name='suplemento'), 'https://placehold.co/400x300/e7f3e8/2d6a4f?text=FortiFlora', 'caja 30 sobres', true),
  ('Arena Sanitaria Catsan 10L', 'Arena aglomerante de alta absorción con control de olores. Para gatos de interior.', 210.00, (select id from categories where name='otro'), 'https://placehold.co/400x300/e7f3e8/2d6a4f?text=Catsan', 'bolsa 10L', true);

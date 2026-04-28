// filepath: src/services/database.ts
import * as SQLite from 'expo-sqlite';

const DATABASE_NAME = 'auto_leva_e_traz.db';

let db: SQLite.SQLiteDatabase | null = null;

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (!db) {
    db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  }
  return db;
}

export async function initDatabase(): Promise<void> {
  const database = await getDatabase();

  // Tabela de usuários
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      phone TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Tabela de veículos
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS vehicles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      brand TEXT NOT NULL,
      model TEXT NOT NULL,
      year INTEGER NOT NULL,
      license_plate TEXT NOT NULL,
      color TEXT,
      mileage INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );
  `);

  // Tabela de oficinas
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS workshops (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      address TEXT NOT NULL,
      latitude REAL,
      longitude REAL,
      phone TEXT,
      rating REAL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Tabela de serviços
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      workshop_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      duration_minutes INTEGER,
      FOREIGN KEY (workshop_id) REFERENCES workshops(id)
    );
  `);

  // Tabela de agendamentos
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      vehicle_id INTEGER NOT NULL,
      workshop_id INTEGER NOT NULL,
      service_id INTEGER NOT NULL,
      scheduled_date TEXT NOT NULL,
      scheduled_time TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      notes TEXT,
      total_price REAL NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (vehicle_id) REFERENCES vehicles(id),
      FOREIGN KEY (workshop_id) REFERENCES workshops(id),
      FOREIGN KEY (service_id) REFERENCES services(id)
    );
  `);

  console.log('Banco de dados SQLite inicializado com sucesso!');
}

// ============ USUÁRIOS ============

export interface User {
  id: number;
  email: string;
  name: string;
  phone?: string;
  created_at: string;
}

export async function createUser(email: string, name: string, phone?: string): Promise<number> {
  const database = await getDatabase();
  const result = await database.runAsync(
    'INSERT INTO users (email, name, phone) VALUES (?, ?, ?)',
    [email, name, phone || null]
  );
  return result.lastInsertRowId;
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const database = await getDatabase();
  const user = await database.getFirstAsync<User>('SELECT * FROM users WHERE email = ?', [email]);
  return user || null;
}

export async function getUserById(id: number): Promise<User | null> {
  const database = await getDatabase();
  const user = await database.getFirstAsync<User>('SELECT * FROM users WHERE id = ?', [id]);
  return user || null;
}

export async function updateUser(id: number, name: string, phone?: string): Promise<void> {
  const database = await getDatabase();
  await database.runAsync('UPDATE users SET name = ?, phone = ? WHERE id = ?', [name, phone || null, id]);
}

// ============ VEÍCULOS ============

export interface Vehicle {
  id: number;
  user_id: number;
  brand: string;
  model: string;
  year: number;
  license_plate: string;
  color?: string;
  mileage: number;
  created_at: string;
}

export async function createVehicle(
  userId: number,
  brand: string,
  model: string,
  year: number,
  licensePlate: string,
  color?: string,
  mileage: number = 0
): Promise<number> {
  const database = await getDatabase();
  const result = await database.runAsync(
    'INSERT INTO vehicles (user_id, brand, model, year, license_plate, color, mileage) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [userId, brand, model, year, licensePlate, color || null, mileage]
  );
  return result.lastInsertRowId;
}

export async function getVehiclesByUser(userId: number): Promise<Vehicle[]> {
  const database = await getDatabase();
  const vehicles = await database.getAllAsync<Vehicle>('SELECT * FROM vehicles WHERE user_id = ?', [userId]);
  return vehicles;
}

export async function getVehicleById(id: number): Promise<Vehicle | null> {
  const database = await getDatabase();
  const vehicle = await database.getFirstAsync<Vehicle>('SELECT * FROM vehicles WHERE id = ?', [id]);
  return vehicle || null;
}

export async function updateVehicle(
  id: number,
  brand: string,
  model: string,
  year: number,
  licensePlate: string,
  color?: string,
  mileage?: number
): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    'UPDATE vehicles SET brand = ?, model = ?, year = ?, license_plate = ?, color = ?, mileage = ? WHERE id = ?',
    [brand, model, year, licensePlate, color || null, mileage || 0, id]
  );
}

export async function deleteVehicle(id: number): Promise<void> {
  const database = await getDatabase();
  await database.runAsync('DELETE FROM vehicles WHERE id = ?', [id]);
}

// ============ OFICINAS ============

export interface Workshop {
  id: number;
  name: string;
  address: string;
  latitude?: number;
  longitude?: number;
  phone?: string;
  rating: number;
  created_at: string;
}

export async function createWorkshop(
  name: string,
  address: string,
  latitude?: number,
  longitude?: number,
  phone?: string,
  rating: number = 0
): Promise<number> {
  const database = await getDatabase();
  const result = await database.runAsync(
    'INSERT INTO workshops (name, address, latitude, longitude, phone, rating) VALUES (?, ?, ?, ?, ?, ?)',
    [name, address, latitude || null, longitude || null, phone || null, rating]
  );
  return result.lastInsertRowId;
}

export async function getAllWorkshops(): Promise<Workshop[]> {
  const database = await getDatabase();
  const workshops = await database.getAllAsync<Workshop>('SELECT * FROM workshops ORDER BY name');
  return workshops;
}

export async function getWorkshopById(id: number): Promise<Workshop | null> {
  const database = await getDatabase();
  const workshop = await database.getFirstAsync<Workshop>('SELECT * FROM workshops WHERE id = ?', [id]);
  return workshop || null;
}

// ============ SERVIÇOS ============

export interface Service {
  id: number;
  workshop_id: number;
  name: string;
  description?: string;
  price: number;
  duration_minutes?: number;
}

export async function createService(
  workshopId: number,
  name: string,
  price: number,
  description?: string,
  durationMinutes?: number
): Promise<number> {
  const database = await getDatabase();
  const result = await database.runAsync(
    'INSERT INTO services (workshop_id, name, description, price, duration_minutes) VALUES (?, ?, ?, ?, ?)',
    [workshopId, name, description || null, price, durationMinutes || null]
  );
  return result.lastInsertRowId;
}

export async function getServicesByWorkshop(workshopId: number): Promise<Service[]> {
  const database = await getDatabase();
  const services = await database.getAllAsync<Service>('SELECT * FROM services WHERE workshop_id = ?', [workshopId]);
  return services;
}

export async function getServiceById(id: number): Promise<Service | null> {
  const database = await getDatabase();
  const service = await database.getFirstAsync<Service>('SELECT * FROM services WHERE id = ?', [id]);
  return service || null;
}

// ============ AGENDAMENTOS ============

export interface Booking {
  id: number;
  user_id: number;
  vehicle_id: number;
  workshop_id: number;
  service_id: number;
  scheduled_date: string;
  scheduled_time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  total_price: number;
  created_at: string;
}

export async function createBooking(
  userId: number,
  vehicleId: number,
  workshopId: number,
  serviceId: number,
  scheduledDate: string,
  scheduledTime: string,
  totalPrice: number,
  notes?: string
): Promise<number> {
  const database = await getDatabase();
  const result = await database.runAsync(
    'INSERT INTO bookings (user_id, vehicle_id, workshop_id, service_id, scheduled_date, scheduled_time, total_price, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [userId, vehicleId, workshopId, serviceId, scheduledDate, scheduledTime, totalPrice, notes || null]
  );
  return result.lastInsertRowId;
}

export async function getBookingsByUser(userId: number): Promise<Booking[]> {
  const database = await getDatabase();
  const bookings = await database.getAllAsync<Booking>(
    'SELECT * FROM bookings WHERE user_id = ? ORDER BY scheduled_date DESC',
    [userId]
  );
  return bookings;
}

export async function getBookingById(id: number): Promise<Booking | null> {
  const database = await getDatabase();
  const booking = await database.getFirstAsync<Booking>('SELECT * FROM bookings WHERE id = ?', [id]);
  return booking || null;
}

export async function updateBookingStatus(id: number, status: string): Promise<void> {
  const database = await getDatabase();
  await database.runAsync('UPDATE bookings SET status = ? WHERE id = ?', [status, id]);
}

export async function deleteBooking(id: number): Promise<void> {
  const database = await getDatabase();
  await database.runAsync('DELETE FROM bookings WHERE id = ?', [id]);
}

// ============ SEED DE DADOS (para testes) ============

export async function seedDemoData(): Promise<void> {
  const database = await getDatabase();

  // Verificar se já existem dados
  const existingUsers = await database.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM users');
  if (existingUsers && existingUsers.count > 0) {
    console.log('Dados de demonstração já existem.');
    return;
  }

  // Criar usuário de demonstração
  const userId = await createUser('demo@exemplo.com', 'Usuário Demo', '11999999999');

  // Criar veículos de demonstração
  await createVehicle(userId, 'Toyota', 'Corolla', 2023, 'ABC-1234', 'Prata', 15000);
  await createVehicle(userId, 'Honda', 'Civic', 2022, 'XYZ-5678', 'Preto', 35000);

  // Criar oficinas de demonstração
  const workshop1Id = await createWorkshop(
    'Auto Center Premium',
    'Av. Paulista, 1000 - São Paulo, SP',
    -23.5629,
    -46.6544,
    '1133334444',
    4.5
  );

  const workshop2Id = await createWorkshop(
    'Mega Motors',
    'Av. Brasil, 500 - São Paulo, SP',
    -23.5489,
    -46.6388,
    '1135556677',
    4.2
  );

  // Criar serviços de demonstração
  await createService(workshop1Id, 'Troca de Óleo', 150, 'Troca de óleo sintético com filtro', 30);
  await createService(workshop1Id, 'Alinhamento e Balanceamento', 200, 'Alinhamento completo + balanceamento', 45);
  await createService(workshop1Id, 'Revisão Completa', 500, 'Revisão geral do veículo', 120);

  await createService(workshop2Id, 'Troca de Pneus', 600, 'Troca de 4 pneus com alinhamento', 60);
  await createService(workshop2Id, 'Freios', 350, 'Revisão e troca de pastilhas', 90);

  console.log('Dados de demonstração criados com sucesso!');
}
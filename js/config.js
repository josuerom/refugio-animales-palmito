// Configuración de Supabase
const SUPABASE_CONFIG = {
    // Debes agregar tu URL de Supabase aquí
    url: 'https://*.supabase.co',
    // Debes agregar tu anon key de Supabase aquí
    anonKey: 'eyJ*'
};

// Usuario administrador por defecto
const DEFAULT_ADMIN = {
    username: 'admin',
    password: 'admin2025++',
    email: 'admin@refugio-animales.com'
};

// Roles disponibles
const ROLES = {
    ADMIN: 'Administrador',
    USER: 'Usuario',
    GUEST: 'Invitado'
};

// Estados de animales
const ANIMAL_STATUS = {
    DISPONIBLE: 'Disponible',
    EN_ADOPCION: 'En adopción',
    ADOPTADO: 'Adoptado',
    EN_TRATAMIENTO: 'En tratamiento'
};
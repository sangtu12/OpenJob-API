import 'dotenv/config';
import pg from 'pg';

// BIGINT (OID 20) dikembalikan pg sebagai string; ubah menjadi number.
pg.types.setTypeParser(20, (value) => parseInt(value, 10));

// Kredensial dibaca otomatis dari PGUSER, PGPASSWORD, PGDATABASE, PGHOST, PGPORT (.env).
const pool = new pg.Pool();

export default pool;

export const shorthands = undefined;

export const up = (pgm) => {
  pgm.createTable('jobs', {
    id: { type: 'varchar(50)', primaryKey: true },
    company_id: { type: 'varchar(50)', notNull: true, references: 'companies', onDelete: 'CASCADE' },
    category_id: { type: 'varchar(50)', notNull: true, references: 'categories', onDelete: 'CASCADE' },
    title: { type: 'varchar(200)', notNull: true },
    description: { type: 'text', notNull: true },
    job_type: { type: 'varchar(30)', notNull: true },
    experience_level: { type: 'varchar(30)', notNull: true },
    location_type: { type: 'varchar(30)', notNull: true },
    location_city: { type: 'varchar(100)' },
    salary_min: { type: 'bigint' },
    salary_max: { type: 'bigint' },
    is_salary_visible: { type: 'boolean', notNull: true, default: true },
    status: { type: 'varchar(20)', notNull: true, default: 'open' },
    created_at: { type: 'timestamp', notNull: true, default: pgm.func('current_timestamp') },
    updated_at: { type: 'timestamp', notNull: true, default: pgm.func('current_timestamp') },
  });
  pgm.createIndex('jobs', 'company_id');
  pgm.createIndex('jobs', 'category_id');
};

export const down = (pgm) => {
  pgm.dropTable('jobs');
};

export const shorthands = undefined;

export const up = (pgm) => {
  pgm.createTable('companies', {
    id: { type: 'varchar(50)', primaryKey: true },
    name: { type: 'varchar(150)', notNull: true },
    location: { type: 'varchar(150)', notNull: true },
    description: { type: 'text' },
    created_at: { type: 'timestamp', notNull: true, default: pgm.func('current_timestamp') },
    updated_at: { type: 'timestamp', notNull: true, default: pgm.func('current_timestamp') },
  });
};

export const down = (pgm) => {
  pgm.dropTable('companies');
};

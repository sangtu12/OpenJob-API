export const shorthands = undefined;

export const up = (pgm) => {
  pgm.createTable('applications', {
    id: { type: 'varchar(50)', primaryKey: true },
    user_id: { type: 'varchar(50)', notNull: true, references: 'users', onDelete: 'CASCADE' },
    job_id: { type: 'varchar(50)', notNull: true, references: 'jobs', onDelete: 'CASCADE' },
    status: { type: 'varchar(20)', notNull: true, default: 'pending' },
    created_at: { type: 'timestamp', notNull: true, default: pgm.func('current_timestamp') },
    updated_at: { type: 'timestamp', notNull: true, default: pgm.func('current_timestamp') },
  });
  pgm.addConstraint('applications', 'unique_user_id_and_job_id', { unique: ['user_id', 'job_id'] });
  pgm.createIndex('applications', 'job_id');
};

export const down = (pgm) => {
  pgm.dropTable('applications');
};

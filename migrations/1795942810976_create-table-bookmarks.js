export const shorthands = undefined;

export const up = (pgm) => {
  pgm.createTable('bookmarks', {
    id: { type: 'varchar(50)', primaryKey: true },
    user_id: { type: 'varchar(50)', notNull: true, references: 'users', onDelete: 'CASCADE' },
    job_id: { type: 'varchar(50)', notNull: true, references: 'jobs', onDelete: 'CASCADE' },
    created_at: { type: 'timestamp', notNull: true, default: pgm.func('current_timestamp') },
  });
  pgm.addConstraint('bookmarks', 'unique_bookmark_user_id_and_job_id', { unique: ['user_id', 'job_id'] });
  pgm.createIndex('bookmarks', 'job_id');
};

export const down = (pgm) => {
  pgm.dropTable('bookmarks');
};

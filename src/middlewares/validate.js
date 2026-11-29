import { InvariantError } from '../utils/errors.js';

// Middleware validasi Joi. source: 'body' | 'query'.
// Hasil validasi disimpan di req.validated[source] (req.query pada Express 5 bersifat read-only).
const validate = (schema, source = 'body') => (req, res, next) => {
  const input = source === 'body' ? (req.body ?? {}) : req[source];
  const { error, value } = schema.validate(input, { abortEarly: true, convert: true, stripUnknown: true });
  if (error) throw new InvariantError(error.details[0].message.replace(/"/g, "'"));
  req.validated = { ...req.validated, [source]: value };
  next();
};

export default validate;

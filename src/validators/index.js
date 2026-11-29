import Joi from 'joi';

const str = (max = 255) => Joi.string().trim().min(1).max(max);
const optionalText = () => Joi.string().trim().allow('', null);

export const userPayloadSchema = Joi.object({
  name: str(100).required(),
  email: Joi.string().trim().email().max(255).required(),
  password: Joi.string().min(6).max(100).required(),
  role: Joi.string().valid('user', 'admin').default('user'),
});

export const loginPayloadSchema = Joi.object({
  email: Joi.string().required(),
  password: Joi.string().required(),
});

export const refreshTokenPayloadSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

export const companyPayloadSchema = Joi.object({
  name: str(150).required(),
  location: str(150).required(),
  description: optionalText(),
});

export const categoryPayloadSchema = Joi.object({
  name: str(100).required(),
});

export const jobPayloadSchema = Joi.object({
  company_id: str(50).required(),
  category_id: str(50).required(),
  title: str(200).required(),
  description: Joi.string().trim().min(1).required(),
  job_type: str(30).required(),
  experience_level: str(30).required(),
  location_type: str(30).required(),
  location_city: Joi.string().trim().max(100).allow('', null),
  salary_min: Joi.number().integer().min(0).allow(null),
  salary_max: Joi.number().integer().min(0).allow(null),
  is_salary_visible: Joi.boolean().default(true),
  // 'close' adalah nilai kanonik; 'closed' diterima & dinormalisasi menjadi 'close'.
  status: Joi.string().valid('open', 'close', 'closed').default('open'),
}).custom((value, helpers) => {
  const { salary_min: min, salary_max: max } = value;
  if (min != null && max != null && max < min) {
    return helpers.message("'salary_max' tidak boleh lebih kecil dari 'salary_min'");
  }
  return value;
});

// Query pencarian GET /jobs: ?title=...&company-name=...
export const jobSearchQuerySchema = Joi.object({
  title: Joi.string().trim().allow('').max(200),
  'company-name': Joi.string().trim().allow('').max(150),
});

export const APPLICATION_STATUSES = ['pending', 'accepted', 'rejected', 'withdrawn'];

export const applicationPayloadSchema = Joi.object({
  user_id: Joi.string().trim().min(1),
  job_id: str(50).required(),
  status: Joi.string().valid(...APPLICATION_STATUSES).default('pending'),
});

export const applicationStatusPayloadSchema = Joi.object({
  status: Joi.string().valid(...APPLICATION_STATUSES).required(),
});

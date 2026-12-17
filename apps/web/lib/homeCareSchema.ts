import { z } from 'zod'

export const homeCareSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required').max(100),
  lastName: z.string().trim().min(1, 'Last name is required').max(100),
  email: z.string().trim().min(1, 'Email is required').email('Please enter a valid email'),
  phone: z.string().trim().min(7, 'Phone is required').max(30),
  address: z.string().trim().max(300).optional(),
})

export type HomeCareFormData = z.infer<typeof homeCareSchema>

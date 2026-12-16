import { z } from 'zod';

export const UserSchema = z.object({
    id: z.number(),
    firstName: z.string(),
    lastName: z.string(),
    maidenName: z.string(),
    age: z.number(),
    gender: z.enum(['male', 'female']),
    email: z.string(),
    phone: z.string(),
    username: z.string(),
    birthDate: z.string(),
    image: z.string(),
    bloodGroup: z.string(),
    height: z.number(),
    weight: z.number(),
    eyeColor: z.string(),
    address: z.object({
        address: z.string(),
        city: z.string(),
        state: z.string(),
        postalCode: z.string(),
        country: z.string(),
    }),
    company: z.object({
        name: z.string(),
        department: z.string(),
        title: z.string(),
        address: z.object({
        address: z.string(),
        city: z.string(),
        state: z.string(),
        }),
    }),
    bank: z.object({
        cardNumber: z.string(),
        cardExpire: z.string(),
        cardType: z.string(),
    }),
});

export const UsersResponseSchema = z.object({
    users: z.array(UserSchema),
    total: z.number(),
})

export type User = z.infer<typeof UserSchema>;
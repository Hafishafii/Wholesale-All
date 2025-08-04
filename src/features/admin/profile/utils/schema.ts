import { z } from 'zod'

export const profileSchema = z.object({
    name: z.string().min(2, "Name is too short.").max(25, "Name is too long."),
    position: z.string().min(2, "Position is too short.").max(30, "Position is too long."),
    companyname: z.string().min(2, "Company name is too short.").max(50, "Company name is too long."),
    email: z.string().email("Invalid Gmail address."),
    phone: z.string().regex(/^\d{10}$/, "Phone must be a 10-digit number."),
    bio: z.string().max(160, "Bio is too long.").optional(),
    profile_pic: z.string().url("Profile picture must be a valid URL.").optional()
})


export const inputs = ['name', 'position', 'companyname', 'email', 'phone']



export const passwordSchema = z
    .object({
        currentPassword: z.string().min(1, "Required."),
        newPassword: z
            .string()
            .min(6, "Password must be at least 6 characters long.")
            .max(30, "Password must be at most 30 characters."),
        reEnterPassword: z.string().min(1, "Required."),
    })
    .refine((data) => data.newPassword === data.reEnterPassword, {
        path: ["reEnterPassword"],
        message: "Passwords do not match.",
    });

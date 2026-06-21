import { toTypedSchema } from "@vee-validate/zod"
import { z } from "zod"

export const newsletterSchema = toTypedSchema(
  z.object({
    email: z.string().min(1, "Vui lòng nhập email").email("Email không hợp lệ")
  })
)

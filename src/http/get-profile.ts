import { User } from "@/@types/user"
import { api } from "@/lib/axios"

export async function getProfile() {
  const response = await api.get<User>("/users/me")

  return response.data
}

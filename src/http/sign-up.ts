import { User } from "@/@types/user"
import { api } from "@/lib/axios"

export interface SignUpRequest {
  name: string
  email: string
  password: string
}

export interface SignUpResponse extends User {
  token: string
}

export async function signUp(data: SignUpRequest) {
  const response = await api.post<SignUpResponse>("/users/sign-up", data)

  return response.data
}

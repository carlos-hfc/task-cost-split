import { Expense } from "@/@types/expense"
import { api } from "@/lib/axios"

export interface UpdateExpenseRequest {
  expenseId: string
  title: string
  amountInCents: number
  payerId: string
  participantsIds?: string[]
}

export interface UpdateExpenseResponse extends Expense {
  activityId: string
  payerId: string
  payerName: string
  participants: {
    userId: string
    userName: string
    amountOwedInCents: number
  }[]
}

export async function updateExpense({
  expenseId,
  title,
  amountInCents,
  payerId,
  participantsIds,
}: UpdateExpenseRequest) {
  const response = await api.put<UpdateExpenseResponse>(
    `/expenses/${expenseId}`,
    {
      title,
      amountInCents,
      payerId,
      participantsIds,
    },
  )

  return response.data
}

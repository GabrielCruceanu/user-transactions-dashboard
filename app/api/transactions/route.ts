import { NextResponse } from "next/server";
import { transactionsMock } from "@/mocks/transactions-mock";

export async function GET() {
  return NextResponse.json(transactionsMock);
}

import { NextResponse } from "next/server";

// Capital Care Fintech is not a credit bureau and does not generate credit
// scores. The previous mock/random score generation has been removed.
// Customers are guided to check their official bureau score (CIBIL /
// Experian / Equifax / CRIF) with their consent via the /credit-score page.
export async function POST() {
  return NextResponse.json(
    {
      success: false,
      error:
        "Credit scores are not generated here. Please use the credit score help page so our team can guide you to check your official bureau score.",
    },
    { status: 410 },
  );
}

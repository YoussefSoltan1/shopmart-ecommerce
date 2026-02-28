"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function StripeReturnRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/orders");
  }, []);

  return (
    <p className="text-center py-20 text-gray-500">
      Redirecting to your orders...
    </p>
  );
}
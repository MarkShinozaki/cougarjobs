"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/components/auth/SessionProvider";

export default function SignInPage() {
  const router = useRouter();
  const { ready, session } = useSession();

  useEffect(() => {
    if (ready && session) router.replace("/");
  }, [ready, session, router]);

  return null;
}

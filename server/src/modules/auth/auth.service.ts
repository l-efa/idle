import { prisma } from "../../prisma/index.js";

export async function register(token: string, username: string) {
  return {
    username,
    role: "user",
  };
}

export async function checkname(username: string): Promise<boolean> {
  const normalized = username.trim().toLowerCase();

  console.log(normalized);

  const user = await prisma.users.findUnique({
    where: { username: normalized },
    select: { id: true },
  });

  console.log("User: ", user);

  if (user) return true;
  return false;
}

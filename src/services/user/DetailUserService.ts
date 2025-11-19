import prismsClient from "../../prisma";

class UserDetailService {
  async execute(user_id: string) {
    const user = await prismsClient.user.findFirst({
      where: {
        id: user_id,
      },
      select: {
        id: true,
        name: true,
        email: true,
        endereco: true,
        subscriptions: {
          select: {
            id: true,
            status: true,
            priceId: true,
          },
        },
      },
    });
    return { user };
  }
}

export { UserDetailService };

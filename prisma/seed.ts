import { PrismaClient, ItemCondition } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.notification.deleteMany();
  await prisma.review.deleteMany();
  await prisma.offerItem.deleteMany();
  await prisma.offer.deleteMany();
  await prisma.listing.deleteMany();
  await prisma.user.deleteMany();

  const alice = await prisma.user.create({
    data: {
      email: "alice@tradeloop.app",
      displayName: "Alice Nguyen",
      bio: "PC gamer and peripherals collector.",
      city: "Austin",
      isVerified: true,
      trustedTrader: 93,
      avatarUrl: "https://images.unsplash.com/photo-1546961329-78bef0414d7c?w=200"
    }
  });

  const bob = await prisma.user.create({
    data: {
      email: "bob@tradeloop.app",
      displayName: "Bob Carter",
      bio: "Keyboard enthusiast and streamer.",
      city: "Dallas",
      isVerified: true,
      trustedTrader: 88,
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200"
    }
  });

  const mouse = await prisma.listing.create({
    data: {
      ownerId: alice.id,
      title: "Logitech G Pro X Superlight",
      description: "Excellent condition gaming mouse with original box.",
      category: "Gaming",
      condition: ItemCondition.GOOD,
      tags: ["wireless", "fps", "lightweight"],
      wantedTags: ["keyboard", "mechanical"],
      tradeValue: 115,
      images: [
        "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=1200"
      ],
      location: "Austin, TX"
    }
  });

  const keyboard = await prisma.listing.create({
    data: {
      ownerId: bob.id,
      title: "Keychron K8 Mechanical Keyboard",
      description: "Hot-swappable mechanical keyboard, RGB, tactile switches.",
      category: "Gaming",
      condition: ItemCondition.LIKE_NEW,
      tags: ["mechanical", "keyboard", "rgb"],
      wantedTags: ["mouse", "audio"],
      tradeValue: 110,
      images: [
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200"
      ],
      location: "Dallas, TX"
    }
  });

  const offer = await prisma.offer.create({
    data: {
      fromUserId: alice.id,
      toUserId: bob.id,
      targetListingId: keyboard.id,
      status: "PENDING",
      message: "Would you trade your K8 for my Superlight mouse?"
    }
  });

  await prisma.offerItem.create({
    data: {
      offerId: offer.id,
      listingId: mouse.id
    }
  });

  await prisma.review.createMany({
    data: [
      {
        fromUserId: bob.id,
        toUserId: alice.id,
        rating: 5,
        comment: "Fast and honest trade partner."
      },
      {
        fromUserId: alice.id,
        toUserId: bob.id,
        rating: 5,
        comment: "Great communication and smooth meetup."
      }
    ]
  });

  await prisma.notification.create({
    data: {
      userId: bob.id,
      type: "TRADE_OFFER",
      title: "New offer received",
      body: "Alice offered Logitech G Pro X Superlight for your Keychron K8."
    }
  });

  await prisma.chatMessage.createMany({
    data: [
      {
        tradeId: offer.id,
        senderId: alice.id,
        body: "Hey Bob, I can include extra skates and grip tape."
      },
      {
        tradeId: offer.id,
        senderId: bob.id,
        body: "Nice. Can you share a close-up pic of the switches?"
      }
    ]
  });

  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
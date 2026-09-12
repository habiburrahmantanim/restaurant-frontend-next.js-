import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const initialProducts = [
  {
    title: "Sicilian",
    description:
      "Ignite your taste buds with a fiery combination of spicy pepperoni, jalapeños, crushed red pepper flakes, and melted mozzarella cheese, delivering a kick with every bite.",
    img: "/temporary/p1.png",
    basePrice: 24.9,
    options: [
      {
        title: "Small",
        basePrice: 19.9,
      },
      {
        title: "Medium",
        basePrice: 24.9,
      },
      {
        title: "Large",
        basePrice: 29.9,
      },
    ],
    category: "Pizzas",
    isAvailable: true,
  },
  {
    title: "Bacon Deluxe",
    description:
      "Indulge in smoky goodness with a flame-grilled beef patty, topped with crispy bacon, melted cheddar cheese, caramelized onions, and a smattering of tangy BBQ sauce.",
    img: "/temporary/p2.png",
    basePrice: 29.9,
    options: [
      {
        title: "Small",
        basePrice: 24.9,
      },
      {
        title: "Medium",
        basePrice: 29.9,
      },
      {
        title: "Large",
        basePrice: 34.9,
      },
    ],
    category: "Burgers",
    isAvailable: true,
  },
  {
    title: "Bella Napoli",
    description:
      "A classic Italian delight featuring a thin, crispy crust, tangy tomato sauce, fresh mozzarella, and a medley of aromatic herbs topped with lettuce, tomatoes, and a dollop of tangy mayo.",
    img: "/temporary/p3.png",
    basePrice: 24.9,
    options: [
      {
        title: "Small",
        basePrice: 19.9,
      },
      {
        title: "Medium",
        basePrice: 24.9,
      },
      {
        title: "Large",
        basePrice: 29.9,
      },
    ],
    category: "Pizzas",
    isAvailable: true,
  },
  {
    title: "Spicy Arrabbiata",
    description:
      "Ignite your taste buds with this fiery pasta creation, combining penne in a spicy tomato sauce infused with garlic, red chili flakes, and fresh basil for the ultimate comfort food experience.",
    img: "/temporary/p4.png",
    basePrice: 26.9,
    category: "Pasta",
    isAvailable: true,
  },
  {
    title: "Jalapeño Fiesta",
    description:
      "Ignite your taste buds with a fiery kick! This burger features a succulent beef patty, fiery jalapeños, pepper jack cheese, and a zesty chipotle mayo sauce , and all the classic fixings on a toasted bun.",
    img: "/temporary/p5.png",
    basePrice: 29.9,
    category: "Burgers",
    isAvailable: true,
  },
  {
    title: "Margherita Magic",
    description:
      "A timeless favorite with a twist, showcasing a thin crust topped with sweet tomatoes, fresh basil, creamy mozzarella, and a drizzle of extra virgin olive oil, fresh arugula, and a drizzle of balsamic glaze.",
    img: "/temporary/p6.png",
    basePrice: 24.9,
    category: "Pizzas",
    isAvailable: true,
  },
  {
    title: "Garlic Parmesan Linguine",
    description:
      "A garlic lover's delight, featuring linguine smothered in a creamy Parmesan sauce, infused with garlic and garnished with chopped parsley, bell peppers, and cherry tomatoes.",
    img: "/temporary/p7.png",
    basePrice: 28.9,
    category: "Pasta",
    isAvailable: true,
  },
  {
    title: "Mediterranean Delight",
    description:
      "Embark on a culinary journey with this Mediterranean-inspired creation, featuring zesty feta cheese, Kalamata olives, sun-dried tomatoes, and a sprinkle of oregano.",
    img: "/temporary/p8.png",
    basePrice: 32.9,
    category: "Pasta",
    isAvailable: true,
  },
  {
    title: "Hawaiian Teriyaki",
    description:
      "Experience a taste of the tropics with a juicy beef patty glazed in tangy teriyaki sauce, topped with grilled pineapple, crispy bacon, and fresh lettuce, and all the classic fixings on a toasted bun.",
    img: "/temporary/p9.png",
    basePrice: 29.9,
    category: "Burgers",
    isAvailable: true,
  },
];

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();

  for (const prod of initialProducts) {
    await prisma.product.create({ data: prod });
  }

  console.log("Database seeded successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

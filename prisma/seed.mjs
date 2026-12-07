import { randomBytes, scryptSync } from "node:crypto";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const image = (id, width = 1200, height = 1500) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=85`;

const categories = [
  { name: "Bridal", slug: "bridal", sortOrder: 1 },
  { name: "Sarees", slug: "sarees", sortOrder: 2 },
  { name: "Women's Wear", slug: "womens-wear", sortOrder: 3 },
  { name: "Men's Wear", slug: "mens-wear", sortOrder: 4 },
  { name: "Kids' Wear", slug: "kids-wear", sortOrder: 5 },
  { name: "Festive", slug: "festive", sortOrder: 6 },
];

const collections = [
  {
    name: "Bridal Collection",
    slug: "bridal",
    description:
      "Hand-finished bridal wear designed around you — from the first sketch to the final fitting.",
    imageUrl: image("photo-1595777457583-95e059d581b8", 1400, 1100),
    sortOrder: 1,
  },
  {
    name: "Women's Wear",
    slug: "womens-wear",
    description:
      "Contemporary Indian silhouettes with the patience of traditional craft.",
    imageUrl: image("photo-1515886657613-9f3515b0c78f", 1400, 1100),
    sortOrder: 2,
  },
  {
    name: "Men's Wear",
    slug: "mens-wear",
    description: "Ceremonial tailoring with comfortable fits and considered detail.",
    imageUrl: image("photo-1503342217505-b0a15ec3261c", 1400, 1100),
    sortOrder: 3,
  },
  {
    name: "Kids' Wear",
    slug: "kids-wear",
    description: "Small silhouettes, the same attention to fabric, finish and ease.",
    imageUrl: image("photo-1519457431-44ccd64a579b", 1400, 1100),
    sortOrder: 4,
  },
  {
    name: "Festive Collection",
    slug: "festive",
    description: "Pieces made for the rhythm of Indian celebrations, big and small.",
    imageUrl: image("photo-1539109136881-3be0616acf4b", 1400, 1100),
    sortOrder: 5,
  },
  {
    name: "Sarees",
    slug: "sarees",
    description:
      "Handwoven drapes and hand-finished borders, chosen to last beyond a season.",
    imageUrl: image("photo-1611085583191-a3b181a88401", 1400, 1100),
    sortOrder: 6,
  },
];

const products = [
  {
    name: "Zoya Hand-Embroidered Bridal Lehenga",
    slug: "zoya-bridal-lehenga",
    code: "VC-BR-101",
    price: 184900,
    category: "bridal",
    collections: ["bridal"],
    shortDescription:
      "A hand-embroidered silhouette in deep maroon, finished with antique gold accents.",
    description:
      "Zoya is a statement bridal lehenga built around traditional hand embroidery, carefully balanced with a clean, modern silhouette. Each piece is made to order, with sizing, colour and embroidery adjustments available during your consultation.",
    material: "Raw silk, organza lining",
    color: "Deep maroon",
    occasion: "Bridal",
    customisable: true,
    featured: true,
    isNewArrival: true,
    sortOrder: 1,
    images: [
      ["photo-1595777457583-95e059d581b8", "Zoya bridal lehenga front"],
      ["photo-1539109136881-3be0616acf4b", "Zoya embroidery detail"],
      ["photo-1601121141461-9d6647bca1ed", "Zoya bridal lehenga alternate view"],
    ],
  },
  {
    name: "Meher Hand-Embroidered Saree",
    slug: "meher-hand-embroidered-saree",
    code: "VC-SR-204",
    price: 32900,
    category: "sarees",
    collections: ["sarees"],
    shortDescription:
      "A drape of quiet luxury with delicate handwork along the border and pallu.",
    description:
      "Meher brings together the softness of handwoven fabric and the precision of hand embroidery. A versatile piece for receptions, festivals and family celebrations.",
    material: "Handwoven silk blend",
    color: "Ivory and gold",
    occasion: "Reception",
    customisable: true,
    featured: true,
    isNewArrival: true,
    sortOrder: 2,
    images: [
      ["photo-1611085583191-a3b181a88401", "Meher hand-embroidered saree"],
      ["photo-1591047139829-d91aecb6caea", "Meher saree detail"],
    ],
  },
  {
    name: "Anaya Festive Anarkali",
    slug: "anaya-festive-anarkali",
    code: "VC-FS-118",
    price: 24500,
    category: "womens-wear",
    collections: ["festive", "womens-wear"],
    shortDescription:
      "A fluid festive silhouette with refined detailing and an effortless drape.",
    description:
      "Designed for long evenings and lively celebrations, Anaya pairs a graceful flare with considered hand finishing. Available in a curated palette of seasonal shades.",
    material: "Georgette, silk lining",
    color: "Seasonal palette",
    occasion: "Festive",
    customisable: true,
    featured: false,
    isNewArrival: true,
    sortOrder: 3,
    images: [
      ["photo-1515886657613-9f3515b0c78f", "Anaya festive anarkali"],
      ["photo-1490481651871-ab68de25d43d", "Anaya anarkali alternate view"],
    ],
  },
  {
    name: "Rohan Bespoke Sherwani",
    slug: "rohan-bespoke-sherwani",
    code: "VC-MN-076",
    price: 46900,
    category: "mens-wear",
    collections: ["mens-wear"],
    shortDescription:
      "A tailored ceremonial sherwani with understated hand-finished detailing.",
    description:
      "Rohan is cut to measure and finished with hand-selected trim and lining. A composed choice for weddings and formal celebrations.",
    material: "Terry rayon, silk accents",
    color: "Charcoal",
    occasion: "Wedding",
    customisable: true,
    featured: false,
    isNewArrival: true,
    sortOrder: 4,
    images: [
      ["photo-1503342217505-b0a15ec3261c", "Rohan bespoke sherwani"],
      ["photo-1596755094514-f87e34085b2c", "Rohan sherwani detail"],
    ],
  },
  {
    name: "Kavya Handwoven Silk Saree",
    slug: "kavya-handwoven-silk-saree",
    code: "VC-SR-211",
    price: 28900,
    category: "sarees",
    collections: ["sarees"],
    shortDescription:
      "A timeless silk drape with a rich fall and a restrained contrast border.",
    description:
      "Kavya is a wardrobe heirloom: handwoven, carefully finished and designed to be passed on. Pair it with a blouse from our custom couture service for a complete look.",
    material: "Pure silk blend",
    color: "Antique gold",
    occasion: "Celebration",
    customisable: false,
    featured: false,
    isNewArrival: false,
    sortOrder: 5,
    images: [
      ["photo-1591047139829-d91aecb6caea", "Kavya handwoven silk saree"],
      ["photo-1601121141461-9d6647bca1ed", "Kavya saree border detail"],
    ],
  },
  {
    name: "Ira Handcrafted Kurta Set",
    slug: "ira-handcrafted-kurta-set",
    code: "VC-KD-042",
    price: 12900,
    category: "kids-wear",
    collections: ["kids-wear"],
    shortDescription:
      "A comfortable celebration set with delicate hand-finished details.",
    description:
      "Ira is made for the little ones who are always at the centre of every celebration. Soft fabrics, easy movement and considered detailing make it ideal for festive days.",
    material: "Cotton silk",
    color: "Pastel",
    occasion: "Festive",
    customisable: true,
    featured: false,
    isNewArrival: false,
    sortOrder: 6,
    images: [["photo-1519457431-44ccd64a579b", "Ira handcrafted kurta set"]],
  },
  {
    name: "Tara Sculpted Couture Gown",
    slug: "tara-sculpted-couture-gown",
    code: "VC-WM-145",
    price: 38900,
    category: "womens-wear",
    collections: ["womens-wear"],
    shortDescription:
      "A clean-lined couture gown with precise tailoring and a soft, feminine finish.",
    description:
      "Tara is for the woman who prefers quiet impact over decoration. The silhouette is tailored to your measurements and finished by hand.",
    material: "Silk crepe",
    color: "Ivory",
    occasion: "Evening",
    customisable: true,
    featured: true,
    isNewArrival: false,
    sortOrder: 7,
    images: [
      ["photo-1490481651871-ab68de25d43d", "Tara sculpted couture gown"],
      ["photo-1469334031218-e382a71b716b", "Tara gown alternate view"],
    ],
  },
  {
    name: "Aarav Festive Nehru Jacket",
    slug: "aarav-festive-nehru-jacket",
    code: "VC-MN-089",
    price: 18900,
    category: "mens-wear",
    collections: ["mens-wear", "festive"],
    shortDescription:
      "A versatile layered piece that lifts a simple kurta into occasion wear.",
    description:
      "Aarav is cut in a clean, structured shape and finished with hand-selected buttons. A thoughtful gift and a reliable festive staple.",
    material: "Jacquard cotton blend",
    color: "Maroon",
    occasion: "Festive",
    customisable: true,
    featured: false,
    isNewArrival: false,
    sortOrder: 8,
    images: [["photo-1617137968427-85924c800a22", "Aarav festive Nehru jacket"]],
  },
];

const permissionKeys = [
  "dashboard.view",
  "products.view",
  "products.manage",
  "categories.view",
  "categories.manage",
  "collections.view",
  "collections.manage",
  "product-images.view",
  "product-images.manage",
  "banners.view",
  "banners.manage",
  "lookbooks.view",
  "lookbooks.manage",
  "lookbook-images.view",
  "lookbook-images.manage",
  "brides.view",
  "brides.manage",
  "testimonials.view",
  "testimonials.manage",
  "blogs.view",
  "blogs.manage",
  "pages.view",
  "pages.manage",
  "menus.view",
  "menus.manage",
  "seo.view",
  "seo.manage",
  "whatsapp.view",
  "whatsapp.manage",
  "business.view",
  "business.manage",
  "social.view",
  "social.manage",
  "users.view",
  "users.manage",
  "roles.view",
  "roles.manage",
  "permissions.view",
  "permissions.manage",
  "logs.view",
];

const viewerKeys = permissionKeys.filter((key) => key.endsWith(".view"));

const editorKeys = [
  "dashboard.view",
  "products.view",
  "products.manage",
  "categories.view",
  "categories.manage",
  "collections.view",
  "collections.manage",
  "product-images.view",
  "product-images.manage",
  "banners.view",
  "banners.manage",
  "lookbooks.view",
  "lookbooks.manage",
  "lookbook-images.view",
  "lookbook-images.manage",
  "brides.view",
  "brides.manage",
  "testimonials.view",
  "testimonials.manage",
  "blogs.view",
  "blogs.manage",
  "pages.view",
  "pages.manage",
  "menus.view",
  "menus.manage",
  "seo.view",
  "whatsapp.view",
  "business.view",
  "social.view",
  "logs.view",
];

const roles = [
  { name: "Super Admin", description: "Full access to every admin module.", keys: permissionKeys },
  { name: "Editor", description: "Manage catalogue and editorial content.", keys: editorKeys },
  { name: "Viewer", description: "Read-only access to admin modules.", keys: viewerKeys },
];

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name, isActive: true, sortOrder: category.sortOrder },
      create: { ...category, isActive: true },
    });
  }

  for (const collection of collections) {
    await prisma.collection.upsert({
      where: { slug: collection.slug },
      update: {
        name: collection.name,
        description: collection.description,
        imageUrl: collection.imageUrl,
        isActive: true,
        sortOrder: collection.sortOrder,
      },
      create: { ...collection, isActive: true },
    });
  }

  for (const item of products) {
    const product = await prisma.product.upsert({
      where: { slug: item.slug },
      update: {
        name: item.name,
        code: item.code,
        price: item.price,
        shortDescription: item.shortDescription,
        description: item.description,
        material: item.material,
        color: item.color,
        occasion: item.occasion,
        isCustomisable: item.customisable,
        isFeatured: item.featured,
        isNewArrival: item.isNewArrival,
        isActive: true,
        sortOrder: item.sortOrder,
        category: { connect: { slug: item.category } },
      },
      create: {
        name: item.name,
        slug: item.slug,
        code: item.code,
        price: item.price,
        shortDescription: item.shortDescription,
        description: item.description,
        material: item.material,
        color: item.color,
        occasion: item.occasion,
        isCustomisable: item.customisable,
        isFeatured: item.featured,
        isNewArrival: item.isNewArrival,
        isActive: true,
        sortOrder: item.sortOrder,
        category: { connect: { slug: item.category } },
      },
    });

    await prisma.productImage.deleteMany({ where: { productId: product.id } });
    await prisma.productImage.createMany({
      data: item.images.map(([id, alt], index) => ({
        productId: product.id,
        url: image(id),
        altText: alt,
        sortOrder: index,
      })),
    });

    await prisma.productAttribute.deleteMany({ where: { productId: product.id } });
    await prisma.productAttribute.createMany({
      data: [
        { productId: product.id, key: "Fabric", value: item.material, sortOrder: 0 },
        {
          productId: product.id,
          key: "Customisation",
          value: item.customisable ? "Available" : "As shown",
          sortOrder: 1,
        },
        {
          productId: product.id,
          key: "Occasion",
          value: item.occasion,
          sortOrder: 2,
        },
      ],
    });

    await prisma.productCollection.deleteMany({ where: { productId: product.id } });
    for (const [index, slug] of item.collections.entries()) {
      await prisma.productCollection.create({
        data: {
          productId: product.id,
          collectionId: (
            await prisma.collection.findUniqueOrThrow({ where: { slug } })
          ).id,
          sortOrder: index,
        },
      });
    }
  }

  const permissionRecords = await Promise.all(
    permissionKeys.map((key) =>
      prisma.permission.upsert({
        where: { key },
        update: { description: key.replace(/[.-]/g, " ") },
        create: { key, description: key.replace(/[.-]/g, " ") },
      }),
    ),
  );

  let superAdminRole = null;

  for (const role of roles) {
    const record = await prisma.role.upsert({
      where: { name: role.name },
      update: { description: role.description },
      create: { name: role.name, description: role.description },
    });

    await prisma.role.update({
      where: { id: record.id },
      data: {
        permissions: {
          set: permissionRecords
            .filter((permission) => role.keys.includes(permission.key))
            .map((permission) => ({ id: permission.id })),
        },
      },
    });

    if (role.name === "Super Admin") superAdminRole = record;
  }

  const adminEmail = (process.env.ADMIN_EMAIL || "admin@virsacouture.com")
    .trim()
    .toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMe123!";

  if (
    process.env.NODE_ENV === "production" &&
    (!process.env.ADMIN_PASSWORD || adminPassword.length < 12)
  ) {
    throw new Error(
      "Set ADMIN_PASSWORD to at least 12 characters before seeding in production.",
    );
  }
  const existingAdmin = await prisma.adminUser.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    await prisma.adminUser.create({
      data: {
        name: "VIRSA Super Admin",
        email: adminEmail,
        passwordHash: hashPassword(adminPassword),
        roleId: superAdminRole.id,
        isActive: true,
      },
    });
  } else {
    await prisma.adminUser.update({
      where: { id: existingAdmin.id },
      data: {
        isActive: true,
        roleId: superAdminRole.id,
        ...(process.env.ADMIN_PASSWORD
          ? { passwordHash: hashPassword(adminPassword) }
          : {}),
      },
    });
  }

  if (!process.env.ADMIN_PASSWORD) {
    console.warn("Seeded admin uses the default password. Set ADMIN_PASSWORD before going live.");
  }

  const whatsappNumber = (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919999999999"
  ).replace(/\D/g, "");

  await prisma.whatsappSetting.upsert({
    where: { id: "virsa-default-whatsapp" },
    update: {
      number: whatsappNumber,
      defaultMessage:
        "Hello VIRSA COUTURE, I would like to know more about your collections and availability.",
      productTemplate:
        "Hello VIRSA COUTURE, I would like to enquire about {{productName}}.\nProduct: {{productName}}\nProduct code: {{productCode}}\nPrice: {{price}}\nProduct link: {{productUrl}}\nEnquiry: {{enquiryText}}\nPlease share availability, sizing and customisation options.",
      enabled: true,
    },
    create: {
      id: "virsa-default-whatsapp",
      number: whatsappNumber,
      defaultMessage:
        "Hello VIRSA COUTURE, I would like to know more about your collections and availability.",
      productTemplate:
        "Hello VIRSA COUTURE, I would like to enquire about {{productName}}.\nProduct: {{productName}}\nProduct code: {{productCode}}\nPrice: {{price}}\nProduct link: {{productUrl}}\nEnquiry: {{enquiryText}}\nPlease share availability, sizing and customisation options.",
      enabled: true,
    },
  });

  await prisma.businessSetting.upsert({
    where: { id: "virsa-default-business" },
    update: {
      name: "VIRSA COUTURE",
      tagline: "Heirloom craft, worn today.",
      address: "Vishal Nagar, Raipur, Chhattisgarh, India",
      email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@virsacouture.com",
      phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+91 99999 99999",
      mapUrl: null,
      gstin: null,
    },
    create: {
      id: "virsa-default-business",
      name: "VIRSA COUTURE",
      tagline: "Heirloom craft, worn today.",
      address: "Vishal Nagar, Raipur, Chhattisgarh, India",
      email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@virsacouture.com",
      phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+91 99999 99999",
      mapUrl: null,
      gstin: null,
    },
  });

  const verificationCode = process.env.GOOGLE_SITE_VERIFICATION ?? "";
  const twitterHandle = process.env.NEXT_PUBLIC_TWITTER_HANDLE ?? "";

  const seoDefaults = [
    {
      pageSlug: "global",
      title: "VIRSA COUTURE — Heirloom craft, worn today.",
      description:
        "Premium Indian couture, bridal wear and customised clothing from Vishal Nagar, Raipur.",
      googleSiteVerification: verificationCode || null,
      twitterHandle: twitterHandle || null,
    },
    {
      pageSlug: "home",
      title: "VIRSA COUTURE | Premium Indian Couture in Raipur",
      description:
        "Bridal lehengas, sarees, festive wear and custom couture from VIRSA COUTURE in Vishal Nagar, Raipur. Browse the catalogue and enquire directly on WhatsApp.",
    },
    {
      pageSlug: "about",
      title: "About VIRSA COUTURE | Couture House in Raipur",
      description:
        "The story behind VIRSA COUTURE, a couture house in Vishal Nagar, Raipur, Chhattisgarh.",
    },
    {
      pageSlug: "contact",
      title: "Contact VIRSA COUTURE | Vishal Nagar, Raipur",
      description:
        "Contact VIRSA COUTURE in Vishal Nagar, Raipur. Appointments, product questions and custom commissions answered on WhatsApp.",
    },
    {
      pageSlug: "custom-couture",
      title: "Custom Couture in Raipur | VIRSA COUTURE",
      description:
        "Commission bespoke Indian couture, bridal wear and customised clothing at VIRSA COUTURE, Vishal Nagar, Raipur.",
    },
    {
      pageSlug: "collections",
      title: "Couture Collections | VIRSA COUTURE",
      description:
        "Explore bridal, women's, men's, kids', festive and saree collections at VIRSA COUTURE in Vishal Nagar, Raipur.",
    },
    {
      pageSlug: "lookbook",
      title: "Couture Lookbook | VIRSA COUTURE",
      description:
        "Editorial looks, fabric studies and finishing details from the VIRSA COUTURE atelier in Raipur.",
    },
    {
      pageSlug: "our-brides",
      title: "Our Brides | VIRSA COUTURE, Raipur",
      description:
        "Real brides and real wedding commission stories from VIRSA COUTURE in Vishal Nagar, Raipur.",
    },
    {
      pageSlug: "faqs",
      title: "FAQs | VIRSA COUTURE",
      description:
        "Answers to common questions about VIRSA COUTURE enquiries, fittings, commissions and the catalogue-only website.",
    },
    {
      pageSlug: "privacy",
      title: "Privacy Policy | VIRSA COUTURE",
      description:
        "How VIRSA COUTURE handles information shared through this website and WhatsApp enquiries.",
    },
    {
      pageSlug: "terms",
      title: "Terms and Conditions | VIRSA COUTURE",
      description:
        "Terms for browsing, enquiring and commissioning through the VIRSA COUTURE website.",
    },
    {
      pageSlug: "blogs",
      title: "Blogs & Styling Notes | VIRSA COUTURE",
      description:
        "Articles and styling notes on craft, occasion dressing and detail from the VIRSA COUTURE atelier in Raipur.",
    },
    {
      pageSlug: "journal",
      title: "Fashion Journal | VIRSA COUTURE",
      description:
        "Slow reading on craft, silhouette and considered dressing from the VIRSA COUTURE atelier in Raipur.",
    },
    {
      pageSlug: "products",
      title: "Indian Couture Catalogue | VIRSA COUTURE",
      description:
        "Browse bridal lehengas, sarees, festive wear, menswear and custom couture from VIRSA COUTURE in Raipur. Filter the catalogue and enquire directly on WhatsApp.",
    },
  ];

  for (const seo of seoDefaults) {
    await prisma.seoSetting.upsert({
      where: { pageSlug: seo.pageSlug },
      // Keep admin edits intact when the seed is rerun.
      update: {},
      create: {
        ...seo,
        description: seo.description,
        ogImageUrl: null,
        canonicalUrl: null,
        robotsMeta: null,
        googleSiteVerification: seo.googleSiteVerification ?? null,
        twitterHandle: seo.twitterHandle ?? null,
      },
    });
  }

  console.log(`Seeded ${categories.length} categories, ${collections.length} collections, ${products.length} products, ${permissionRecords.length} permissions, ${roles.length} roles, default business settings and ${seoDefaults.length} SEO records.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

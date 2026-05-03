import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { z } from "zod";

// --- Types & Schema ---
const ProductSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, "Name must be at least 2 characters"),
  price: z.number().positive("Price must be a positive number"),
  description: z.string().min(5, "Description must be at least 5 characters"),
  category: z.string().min(2, "Category is required"),
  imageUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
});

type Product = z.infer<typeof ProductSchema>;

// --- In-Memory Database ---
let products: Product[] = [
  {
    id: "1",
    name: "Cotton Casual Shirt",
    price: 1299.00,
    description: "Premium breathable cotton shirt perfect for summer wear.",
    category: "Shirts",
    imageUrl: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=800&q=80",
  },
  {
    id: "2",
    name: "Blue Slim Fit Jeans",
    price: 2499.00,
    description: "Durable blue denim with a comfortable slim fit design.",
    category: "Jeans",
    imageUrl: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=500&q=80",
  },
  {
    id: "3",
    name: "Hooded Sweatshirt",
    price: 1899.00,
    description: "Soft fleece hoodie with kangaroo pockets and adjustable drawstring.",
    category: "Winter Wear",
    imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80",
  },
  {
    id: "4",
    name: "Graphic Printed T-Shirt",
    price: 799.00,
    description: "Cool graphic print on 100% combed cotton fabric.",
    category: "T-shirts",
    imageUrl: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500&q=80",
  },
  {
    id: "5",
    name: "Striped Polo T-Shirt",
    price: 999.00,
    description: "Classic striped pattern with a comfortable ribbed collar.",
    category: "T-shirts",
    imageUrl: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&q=80",
  },
  {
    id: "6",
    name: "Black Cargo Pants",
    price: 1599.00,
    description: "Multi-pocket cargo pants made from heavy-duty cotton twill.",
    category: "Jeans",
    imageUrl: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80",
  },
  {
    id: "7",
    name: "Denim Jacket",
    price: 2999.00,
    description: "Classic button-up denim jacket with side pockets and chest flaps.",
    category: "Winter Wear",
    imageUrl: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=500&q=80",
  },
  {
    id: "8",
    name: "Checked Flannel Shirt",
    price: 1499.00,
    description: "Soft flannel fabric in a traditional checked pattern.",
    category: "Shirts",
    imageUrl: "https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?w=500&q=80",
  },
  {
    id: "10",
    name: "Minimalist Wool Beanie",
    price: 899.00,
    description: "Fine-knit merino wool beanie for understated warmth and texture.",
    category: "Accessories",
    imageUrl: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=800&q=80",
  },
  {
    id: "11",
    name: "Canvas Weekend Bag",
    price: 4499.00,
    description: "Heavyweight waxed canvas holdall with reinforced leather handles.",
    category: "Accessories",
    imageUrl: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=800&q=80",
  },
  {
    id: "12",
    name: "Matte Black Sunglasses",
    price: 2199.00,
    description: "Polarized lenses housed in a precision-engineered matte acetate frame.",
    category: "Accessories",
    imageUrl: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80",
  },
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- API Routes ---

  // GET: Fetch all products
  app.get("/api/products", (req, res) => {
    res.json(products);
  });

  // GET: Fetch single product
  app.get("/api/products/:id", (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  });

  // POST: Create a new product
  app.post("/api/products", (req, res) => {
    try {
      const validatedData = ProductSchema.parse(req.body);
      
      const newProduct: Product = {
        ...validatedData,
        id: Math.random().toString(36).substring(2, 9), // Simple ID generator
        imageUrl: validatedData.imageUrl || "https://images.unsplash.com/photo-1556905055-8f358a7a4bb4?w=500&q=80" // Default image
      };

      products.push(newProduct);
      res.status(201).json(newProduct);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ errors: error.issues });
      } else {
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  });

  // --- Frontend Middleware ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

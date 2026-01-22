import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

function AddProduct() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageLink, setImageLink] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("single");

  // ✅ new fields for coherence with db.json
  const [setCode, setSetCode] = useState("");
  const [rarity, setRarity] = useState("Common");
  const [condition, setCondition] = useState("NM");
  const [stock, setStock] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const newProduct = {
      title,
      description,
      category,
      image: imageLink,

      // keep data consistent in the DB
      set: setCode,
      rarity,
      condition,

      // store numeric values
      price: Number(price),
      stock: Number(stock),
    };

    const response = await fetch(`http://localhost:3001/products/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    });

    if (response.ok) {
      toast.success("Product added successfully!");
      navigate("/products");
    } else {
      toast.error("Failed to add product, try later");
      navigate("/");
    }
  };

  // Same theme used in Products/Details/Modify
  const theme = {
    pageWrap: "relative min-h-screen overflow-hidden",
    bgBase: "absolute inset-0 bg-[#070A13]",
    bgGrad:
      "absolute inset-0 bg-gradient-to-br from-[#3b1b52]/60 via-[#2a0f3a]/40 to-[#4b0f14]/60",
    content: "relative z-10",
    panel: "bg-[#1f232a]/80 border border-white/10 rounded-3xl shadow-2xl",
    title: "text-[#ffb25a] font-bold",
    text: "text-[#ffb25a]/80",
    input:
      "w-full bg-[#2a2f38]/80 border border-white/10 text-[#ffb25a] rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-[#ffb25a]/30",
    label: "text-[#ffb25a] font-bold text-xl",
    button:
      "bg-[#2a2f38]/80 border border-white/10 text-[#ffb25a] rounded-xl px-5 py-3 hover:bg-white/5 transition",
    link:
      "text-[#ffb25a]/80 hover:text-[#ffb25a] transition underline underline-offset-4",
  };

  return (
    <div className={theme.pageWrap}>
      <div className={theme.bgBase} />
      <div className={theme.bgGrad} />

      <div className={theme.content}>
        <div className="max-w-4xl mx-auto p-4 sm:p-6">
          <div className={`${theme.panel} p-6 sm:p-8`}>
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h1 className={`${theme.title} text-3xl`}>Add Product</h1>
                <p className={theme.text}>
                  Create a new product entry with consistent fields.
                </p>
              </div>

              <Link className={theme.link} to="/products">
                Back to products
              </Link>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid gap-2">
                <p className={theme.label}>Title</p>
                <input
                  className={theme.input}
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-2">
                <p className={theme.label}>Description</p>
                <textarea
                  className={`${theme.input} min-h-[120px]`}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-2">
                <p className={theme.label}>Image (link only)</p>
                <input
                  className={theme.input}
                  type="text"
                  value={imageLink}
                  onChange={(e) => setImageLink(e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <p className={theme.label}>Price</p>
                  <input
                    className={theme.input}
                    type="number"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>

                <div className="grid gap-2">
                  <p className={theme.label}>Stock</p>
                  <input
                    className={theme.input}
                    type="number"
                    min="0"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <p className={theme.label}>Category</p>
                  <input
                    className={theme.input}
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                  />
                </div>

                <div className="grid gap-2">
                  <p className={theme.label}>Set</p>
                  <input
                    className={theme.input}
                    type="text"
                    value={setCode}
                    onChange={(e) => setSetCode(e.target.value)}
                    placeholder="e.g. MKM, MH3, OTJ"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <p className={theme.label}>Rarity</p>
                  <select
                    className={theme.input}
                    value={rarity}
                    onChange={(e) => setRarity(e.target.value)}
                  >
                    <option value="Common">Common</option>
                    <option value="Uncommon">Uncommon</option>
                    <option value="Rare">Rare</option>
                    <option value="Mythic">Mythic</option>
                  </select>
                </div>

                <div className="grid gap-2">
                  <p className={theme.label}>Condition</p>
                  <select
                    className={theme.input}
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                  >
                    <option value="NM">NM</option>
                    <option value="LP">LP</option>
                    <option value="MP">MP</option>
                    <option value="GD">GD</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button type="submit" className={theme.button}>
                  Add product
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/products")}
                  className={theme.button}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddProduct;

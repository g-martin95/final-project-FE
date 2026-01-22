import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useParams, useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import NotFound from "./NotFoundPage";

function ModifyPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const products = useSelector((state) => state.productsReducer.products);
  const product = products.find((p) => p.id === Number(id) || p.id === id);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageLink, setImageLink] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    if (product) {
      setTitle(product.title ?? "");
      setDescription(product.description ?? "");
      setImageLink(product.image ?? "");
      setPrice(product.price ?? "");
      setCategory(product.category ?? "");
    }
  }, [product]);

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );
    if (!confirmDelete) return;

    const response = await fetch(`http://localhost:3001/products/${id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      toast.success("Product deleted successfully!");
      navigate("/products");
    } else {
      toast.error("Failed to delete product, try later");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!product) return; // safety

    // ✅ Preserve stock (and every other existing field) on PUT
    const modifiedProduct = {
      ...product,
      title,
      description,
      price,
      category,
      image: imageLink,
    };

    const response = await fetch(`http://localhost:3001/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(modifiedProduct),
    });

    if (response.ok) {
      toast.success("Product modified successfully!");
      navigate(`/products/${id}`);
    } else {
      toast.error("Failed to modify product, try later");
      navigate("/products");
    }
  };

  if (!product) return <NotFound />;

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
    danger:
      "bg-red-500/15 border border-red-500/30 text-red-200 rounded-xl px-5 py-3 hover:bg-red-500/20 transition",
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
                <h1 className={`${theme.title} text-3xl`}>Edit Product</h1>
                <p className={theme.text}>
                  Update fields and save changes. Deletion is permanent.
                </p>
              </div>

              <Link className={theme.link} to={`/products/${id}`}>
                Back to details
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
                />
              </div>

              <div className="grid gap-2">
                <p className={theme.label}>Description</p>
                <textarea
                  className={`${theme.input} min-h-[120px]`}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="grid gap-2">
                <p className={theme.label}>Image (link only)</p>
                <input
                  className={theme.input}
                  type="text"
                  value={imageLink}
                  onChange={(e) => setImageLink(e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <p className={theme.label}>Price</p>
                  <input
                    className={theme.input}
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>

                <div className="grid gap-2">
                  <p className={theme.label}>Category</p>
                  <input
                    className={theme.input}
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button type="submit" className={theme.button}>
                  Save changes
                </button>

                <button
                  type="button"
                  onClick={handleDelete}
                  className={theme.danger}
                >
                  Delete item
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

export default ModifyPage;

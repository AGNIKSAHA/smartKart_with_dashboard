import React, { useEffect, useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { fetchProducts, addToCart } from "../api";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();
  const qparams = new URLSearchParams(location.search);
  const initialSearch = qparams.get("search") || "";
  const initialPage = parseInt(qparams.get("page") || "1", 10);
  const initialLimit = parseInt(qparams.get("limit") || "12", 10);
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(initialPage);
  const [perPage, setPerPage] = useState(initialLimit);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState(initialSearch);
  const load = useCallback(
    async (opts = {}) => {
      setLoading(true);
      const currentSearch = opts.search !== undefined ? opts.search : search;
      const currentPage = opts.page !== undefined ? opts.page : page;
      const requestedLimit = opts.limit !== undefined ? opts.limit : perPage;
      try {
        const data = await fetchProducts({
          search: currentSearch,
          page: currentPage,
          limit: requestedLimit,
        });
        setProducts(data.products || []);
        setTotal(data.total || 0);
        setPages(data.pages || 1);
        setPage(data.page || currentPage);
        setPerPage(data.perPage || requestedLimit);
      } catch (err) {
        console.error(err);
        setProducts([]);
        setTotal(0);
        setPages(1);
      } finally {
        setLoading(false);
      }
    },
    [search, page, perPage]
  );
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlSearch = params.get("search") || "";
    const urlPage = parseInt(params.get("page") || "1", 10);
    const urlLimit = parseInt(params.get("limit") || String(perPage), 10);
    setSearch(urlSearch);
    setPage(urlPage);
    load({ search: urlSearch, page: urlPage, limit: urlLimit });
  }, [location.search]);
  const onSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    navigate({ pathname: "/", search: params.toString() });
  };
  const onPerPageChange = (e) => {
    const val = Number(e.target.value) || 12;
    const params = new URLSearchParams(location.search);
    if (search) params.set("search", search);
    if (val !== 12) params.set("limit", String(val));
    else params.delete("limit");
    params.delete("page");
    navigate({ pathname: "/", search: params.toString() });
  };
  const goToPage = (p) => {
    const params = new URLSearchParams(location.search);
    if (search) params.set("search", search);
    if (perPage && perPage !== 12) params.set("limit", String(perPage));
    if (p > 1) params.set("page", String(p));
    else params.delete("page");
    navigate({ pathname: "/", search: params.toString() });
  };
  const handleAdd = async (productId) => {
    await addToCart({ sessionId: "guest", productId, qty: 1 });
    alert("Added to cart");
  };
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <form onSubmit={onSearchSubmit} className="flex-1 flex gap-2">
          <input
            className="flex-1 px-3 py-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-indigo-300"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            type="submit"
            className="px-4 bg-indigo-600 text-white rounded-r-md"
          >
            Search
          </button>
        </form>
        <div className="flex items-center gap-3">
          <label className="text-sm text-gray-700">Per page</label>
          <select
            value={perPage}
            onChange={onPerPageChange}
            className="px-2 py-1 border rounded-md bg-white"
          >
            <option value={6}>6</option>
            <option value={8}>8</option>
            <option value={12}>12</option>
            <option value={24}>24</option>
          </select>
        </div>
      </div>
      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm text-gray-700">
          Showing <strong>{products.length}</strong> of <strong>{total}</strong>{" "}
          (per page: <strong>{perPage}</strong>)
        </div>
        <div className="text-sm text-gray-600">
          Page {page} of {pages}
        </div>
      </div>
      {loading ? (
        <div>Loading...</div>
      ) : products.length === 0 ? (
        <div className="p-8 bg-white rounded shadow text-center text-gray-600">
          No products found.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <ProductCard key={p._id} product={p} onAdd={handleAdd} />
            ))}
          </div>
          <div className="mt-6 flex items-center justify-center">
            <Pagination
              page={page}
              pages={pages}
              onPageChange={(p) => goToPage(p)}
              maxButtons={7}
            />
          </div>
        </>
      )}
    </div>
  );
}

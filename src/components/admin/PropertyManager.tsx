"use client";

import { useState, useRef, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";

type Property = {
  id: number;
  title: string;
  location: string;
  size: string;
  price: string;
  description: string;
  imageUrl: string;
  featured: boolean;
  propertyType: string;
  createdAt: string;
};

type PropertyManagerProps = {
  properties: Property[];
  setProperties: (properties: Property[]) => void;
};

const sizeOptions = ["3 Marla", "5 Marla", "7 Marla", "10 Marla", "1 Kanal", "2 Kanal", "Custom"];

const emptyForm = {
  title: "",
  location: "",
  size: "",
  price: "",
  description: "",
  imageUrl: "",
  featured: false,
  propertyType: "residential",
};

function resizeImage(file: File): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const MAX_WIDTH = 1200;
      const MAX_HEIGHT = 900;
      let { width, height } = img;

      if (width > MAX_WIDTH) {
        height = (height * MAX_WIDTH) / width;
        width = MAX_WIDTH;
      }
      if (height > MAX_HEIGHT) {
        width = (width * MAX_HEIGHT) / height;
        height = MAX_HEIGHT;
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error("Canvas toBlob failed"));
        },
        "image/jpeg",
        0.8
      );
    };
    img.onerror = reject;
    img.src = url;
  });
}

export default function PropertyManager({ properties, setProperties }: PropertyManagerProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredProperties = properties.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
    setImagePreview(null);
    setUploadedUrl(null);
    setUploadStatus("idle");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleEdit = (property: Property) => {
    setFormData({
      title: property.title,
      location: property.location,
      size: property.size,
      price: property.price,
      description: property.description,
      imageUrl: property.imageUrl,
      featured: property.featured,
      propertyType: property.propertyType,
    });
    setImagePreview(property.imageUrl || null);
    setUploadedUrl(property.imageUrl || null);
    setUploadStatus(property.imageUrl ? "done" : "idle");
    setEditingId(property.id);
    setShowForm(true);
  };

  const doUpload = useCallback(async (file: File) => {
    setUploadStatus("uploading");
    setUploadedUrl(null);

    try {
      const resized = await resizeImage(file);
      const supabase = createClient();
      const ext = "jpg";
      const filePath = `properties/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

      const { error } = await supabase.storage
        .from("property-images")
        .upload(filePath, resized, {
          contentType: "image/jpeg",
          upsert: false,
        });

      if (error) {
        const msg = error.message || "";
        if (msg.includes("Bucket not found") || msg.includes("not found") || msg.includes("does not exist")) {
          setMessage({
            type: "error",
            text: 'Storage bucket "property-images" not found. Create it in Supabase Dashboard → Storage.',
          });
        } else {
          setMessage({ type: "error", text: `Upload failed: ${msg}` });
        }
        setUploadStatus("error");
        return;
      }

      const { data: urlData } = supabase.storage
        .from("property-images")
        .getPublicUrl(filePath);

      setUploadedUrl(urlData.publicUrl);
      setUploadStatus("done");
    } catch {
      setMessage({ type: "error", text: "Image processing failed." });
      setUploadStatus("error");
    }
  }, []);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setMessage({ type: "error", text: "Image must be smaller than 5MB." });
      return;
    }

    setMessage(null);
    setImagePreview(URL.createObjectURL(file));
    doUpload(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      if (uploadStatus === "uploading") {
        setMessage({ type: "error", text: "Please wait for the image to finish uploading." });
        setLoading(false);
        return;
      }

      const imageUrl = uploadedUrl || formData.imageUrl;

      if (!imageUrl) {
        setMessage({ type: "error", text: "Please upload a property image." });
        setLoading(false);
        return;
      }

      const payload = { ...formData, imageUrl };
      const url = editingId ? `/api/admin/properties/${editingId}` : "/api/admin/properties";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        if (editingId) {
          setProperties(properties.map(p => p.id === editingId ? { ...p, ...payload } : p));
          setMessage({ type: "success", text: "Property updated successfully!" });
        } else {
          const data = await res.json();
          setProperties([{ ...payload, id: data.id, createdAt: new Date().toISOString() }, ...properties]);
          setMessage({ type: "success", text: "Property added successfully!" });
        }
        resetForm();
      } else {
        setMessage({ type: "error", text: "Failed to save property. Please try again." });
      }
    } catch {
      setMessage({ type: "error", text: "An error occurred. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this property?")) return;

    try {
      const res = await fetch(`/api/admin/properties/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProperties(properties.filter(p => p.id !== id));
        setMessage({ type: "success", text: "Property deleted successfully!" });
      } else {
        setMessage({ type: "error", text: "Failed to delete property." });
      }
    } catch {
      setMessage({ type: "error", text: "An error occurred." });
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Property Management</h2>
          <p className="text-gray-500 text-sm">Add, edit, and manage your property listings</p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="bg-brand-green hover:bg-brand-green-dark text-white px-5 py-2.5 rounded-lg font-semibold text-sm transition-all flex items-center gap-2"
        >
          <span>+</span> Add Property
        </button>
      </div>

      {/* Message */}
      {message && (
        <div className={`mb-4 px-4 py-3 rounded-lg text-sm ${
          message.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
        }`}>
          {message.text}
        </div>
      )}

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search properties by title or location..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-green outline-none text-sm"
        />
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="mb-8 bg-gray-50 rounded-xl p-6 border border-gray-200">
          <h3 className="font-bold text-gray-800 mb-4">{editingId ? "Edit Property" : "Add New Property"}</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-green outline-none text-sm"
                  placeholder="e.g., Luxury Villa in DHA Phase 10"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-green outline-none text-sm"
                  placeholder="e.g., DHA Phase 10, Lahore"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Size *</label>
                <select
                  required
                  value={formData.size}
                  onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-green outline-none text-sm bg-white"
                >
                  <option value="">Select Size</option>
                  {sizeOptions.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price *</label>
                <input
                  type="text"
                  required
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-green outline-none text-sm"
                  placeholder="e.g., Rs. 95 Lac"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                <select
                  required
                  value={formData.propertyType}
                  onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-green outline-none text-sm bg-white"
                >
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Property Image *</label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-brand-green transition-colors"
              >
                {imagePreview ? (
                  <div className="relative inline-block">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="max-h-48 rounded-lg object-cover mx-auto"
                    />
                    {uploadStatus === "uploading" && (
                      <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                        <div className="flex items-center gap-2 text-white text-sm font-medium">
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Uploading...
                        </div>
                      </div>
                    )}
                    {uploadStatus === "done" && (
                      <div className="absolute top-2 left-2 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">✓</div>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setImagePreview(null);
                        setUploadedUrl(null);
                        setUploadStatus("idle");
                        setFormData({ ...formData, imageUrl: "" });
                        if (fileInputRef.current) fileInputRef.current.value = "";
                      }}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="text-4xl mb-2">📷</div>
                    <p className="text-gray-500 text-sm font-medium">Click to upload an image</p>
                    <p className="text-gray-400 text-xs mt-1">JPEG, PNG, WebP or GIF (max 5MB)</p>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageSelect}
                className="hidden"
              />
              {editingId && !imagePreview && (
                <p className="text-gray-400 text-xs mt-1">Leave empty to keep the current image</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
              <textarea
                required
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-green outline-none text-sm resize-none"
                placeholder="Property description..."
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="featured"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-4 h-4 text-brand-green border-gray-300 rounded"
              />
              <label htmlFor="featured" className="text-sm text-gray-700">Featured Property (shown on homepage)</label>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={loading || uploadStatus === "uploading"}
                className="bg-brand-green hover:bg-brand-green-dark text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-all disabled:opacity-50"
              >
                {loading ? "Saving..." : uploadStatus === "uploading" ? "Uploading image..." : (editingId ? "Update Property" : "Add Property")}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2.5 rounded-lg font-semibold text-sm transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Properties List */}
      <div className="space-y-4">
        {filteredProperties.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <div className="text-4xl mb-2">🏠</div>
            <p>No properties found</p>
          </div>
        ) : (
          filteredProperties.map((property) => (
            <div key={property.id} className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row gap-4">
              <img
                src={property.imageUrl}
                alt={property.title}
                className="w-full sm:w-32 h-24 object-cover rounded-lg"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-gray-800">{property.title}</h3>
                    <p className="text-gray-500 text-sm">{property.location}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {property.featured && (
                      <span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded text-xs font-medium">Featured</span>
                    )}
                    <span className="bg-brand-green/10 text-brand-green px-2 py-0.5 rounded text-xs font-medium capitalize">{property.propertyType}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                  <span>📐 {property.size}</span>
                  <span className="font-semibold text-brand-green">{property.price}</span>
                </div>
                <p className="text-gray-600 text-sm mt-2 line-clamp-1">{property.description}</p>
              </div>
              <div className="flex sm:flex-col gap-2 sm:justify-center">
                <button
                  onClick={() => handleEdit(property)}
                  className="flex-1 sm:flex-none bg-blue-50 hover:bg-blue-100 text-blue-600 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(property.id)}
                  className="flex-1 sm:flex-none bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

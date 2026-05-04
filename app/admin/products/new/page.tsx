"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { ArrowLeft, Upload, X, Plus, Save } from "lucide-react";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { productCategories } from "@/config/categories";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

type ProductFormData = {
  name: string;
  slug: string;
  description: string;
  base_price: number;
  sale_price?: number;
  category_slug: string;
  is_active: boolean;
  is_featured: boolean;
  is_new: boolean;
  fit_type: string;
  collar_type: string;
  variants: {
    color: string;
    size: string;
    stock: number;
  }[];
};

export default function AddProductPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [files, setFiles] = React.useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = React.useState<string[]>([]);

  const { register, control, handleSubmit, watch, setValue, formState: { errors } } = useForm<ProductFormData>({
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      category_slug: productCategories[0]?.slug || "t-shirts",
      is_active: true,
      is_featured: false,
      is_new: true,
      fit_type: "oversized",
      collar_type: "round",
      variants: [{ color: "Black", size: "M", stock: 10 }]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "variants"
  });

  // Auto-generate slug from name
  const nameValue = watch("name");
  React.useEffect(() => {
    if (nameValue) {
      const generatedSlug = nameValue
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
      setValue("slug", generatedSlug);
    }
  }, [nameValue, setValue]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...selectedFiles]);
      
      const newPreviews = selectedFiles.map(file => URL.createObjectURL(file));
      setPreviewUrls(prev => [...prev, ...newPreviews]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
    setPreviewUrls(prev => {
      const newUrls = [...prev];
      URL.revokeObjectURL(newUrls[index]);
      newUrls.splice(index, 1);
      return newUrls;
    });
  };

  const uploadImagesToSupabase = async (productSlug: string): Promise<string[]> => {
    const uploadedUrls: string[] = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const fileExt = file.name.split('.').pop();
      const fileName = `${productSlug}-${Date.now()}-${i}.${fileExt}`;
      const filePath = `products/${fileName}`;

      const { data, error } = await supabase.storage
        .from('product-images')
        .upload(filePath, file, { cacheControl: '3600', upsert: false });

      if (error) {
        throw new Error(`Failed to upload image ${i+1}: ${error.message}`);
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('product-images')
        .getPublicUrl(filePath);

      uploadedUrls.push(publicUrl);
    }

    return uploadedUrls;
  };

  const onSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      // Because we use Row Level Security, and we are an admin (but not signed in via Supabase Auth here),
      // we need a secure API route to do the database insertion using the service role key.
      // 1. First, upload images directly (Storage policies should allow this for the bucket if public, 
      // but if not, we must send files to API route or get signed URLs. 
      // Let's assume the bucket allows public uploads or we have to use an API route.)
      // Since setting up bucket policies takes manual UI effort, we will send data to an API route.

      // Convert files to base64 to send via JSON, or use FormData
      const formData = new FormData();
      formData.append("productData", JSON.stringify(data));
      files.forEach(file => {
        formData.append("images", file);
      });

      const res = await fetch("/api/admin/products", {
        method: "POST",
        body: formData, // Sending FormData
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to create product");
      }

      router.push("/admin/products");
      router.refresh();

    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred while saving the product");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/products" className="p-2 bg-[#111] rounded-full text-white">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold font-heading uppercase tracking-wide text-white">Add New Product</h1>
          <p className="text-sm text-brand-gray-400">Create a new t-shirt listing.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {error && (
          <div className="bg-error/10 border border-error/50 text-error p-4 rounded-md">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Main Details */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-brand-gray-50 border border-brand-border-primary rounded-lg p-6 space-y-6">
              <h2 className="text-lg font-bold font-heading uppercase tracking-wide text-white">Basic Information</h2>
              
              <Input 
                label="Product Name" 
                placeholder="Neon Volt Oversized Tee" 
                {...register("name", { required: "Name is required" })}
                error={errors.name?.message}
              />

              <Input 
                label="Slug (URL)" 
                placeholder="neon-volt-oversized-tee" 
                {...register("slug", { required: "Slug is required" })}
                error={errors.slug?.message}
              />

              <div>
                <label className="block text-sm font-medium text-white mb-2">Description</label>
                <textarea 
                  className="w-full h-32 rounded-sm border border-brand-border-secondary bg-transparent px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
                  placeholder="Describe the product..."
                  {...register("description")}
                />
              </div>
            </div>

            {/* Images */}
            <div className="bg-brand-gray-50 border border-brand-border-primary rounded-lg p-6 space-y-6">
              <h2 className="text-lg font-bold font-heading uppercase tracking-wide text-white">Product Images</h2>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {previewUrls.map((url, index) => (
                  <div key={index} className="relative aspect-[3/4] rounded-md overflow-hidden bg-[#111] border border-brand-border-secondary">
                    <img src={url} alt={`Preview ${index}`} className="w-full h-full object-cover" />
                    <button 
                      type="button" 
                      onClick={() => removeFile(index)}
                      className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                
                <label className="aspect-[3/4] flex flex-col items-center justify-center border-2 border-dashed border-brand-border-secondary rounded-md cursor-pointer">
                  <Upload className="w-8 h-8 text-brand-gray-500 mb-2" />
                  <span className="text-xs text-brand-gray-400 font-medium">Upload Image</span>
                  <input type="file" multiple accept="image/*" className="hidden" onChange={handleFileChange} />
                </label>
              </div>
            </div>

            {/* Variants */}
            <div className="bg-brand-gray-50 border border-brand-border-primary rounded-lg p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold font-heading uppercase tracking-wide text-white">Variants (Inventory)</h2>
                <Button type="button" variant="outline" size="sm" onClick={() => append({ color: "Black", size: "L", stock: 10 })}>
                  <Plus className="w-4 h-4 mr-2" /> Add Variant
                </Button>
              </div>

              <div className="space-y-4">
                {fields.map((field, index) => (
                  <div key={field.id} className="flex items-end gap-4 p-4 border border-brand-border-secondary rounded-md bg-[#111]">
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-brand-gray-400 mb-1">Color</label>
                      <input 
                        {...register(`variants.${index}.color`)}
                        className="w-full rounded-sm border border-brand-border-secondary bg-transparent px-3 py-2 text-sm text-white"
                        placeholder="e.g. Neon Green"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-brand-gray-400 mb-1">Size</label>
                      <select 
                        {...register(`variants.${index}.size`)}
                        className="w-full rounded-sm border border-brand-border-secondary bg-[#111] px-3 py-2 text-sm text-white"
                      >
                        {["S", "M", "L", "XL", "XXL"].map(size => (
                          <option key={size} value={size}>{size}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-brand-gray-400 mb-1">Stock</label>
                      <input 
                        type="number"
                        {...register(`variants.${index}.stock`, { valueAsNumber: true })}
                        className="w-full rounded-sm border border-brand-border-secondary bg-transparent px-3 py-2 text-sm text-white"
                      />
                    </div>
                    <button 
                      type="button" 
                      onClick={() => remove(index)}
                      className="p-2 text-brand-gray-500"
                      disabled={fields.length === 1}
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-brand-gray-50 border border-brand-border-primary rounded-lg p-6 space-y-6">
              <h2 className="text-lg font-bold font-heading uppercase tracking-wide text-white">Pricing</h2>
              
              <Input 
                type="number"
                label="Base Price (₹)" 
                placeholder="1999" 
                {...register("base_price", { valueAsNumber: true, required: true })}
              />

              <Input 
                type="number"
                label="Sale Price (₹)" 
                placeholder="999" 
                {...register("sale_price", { valueAsNumber: true })}
              />
            </div>

            <div className="bg-brand-gray-50 border border-brand-border-primary rounded-lg p-6 space-y-6">
              <h2 className="text-lg font-bold font-heading uppercase tracking-wide text-white">Organization</h2>
              
              <div>
                <label className="block text-sm font-medium text-white mb-2">Category</label>
                <select 
                  {...register("category_slug")}
                  className="w-full rounded-sm border border-brand-border-secondary bg-[#111] px-4 py-2 text-sm text-white"
                >
                  {productCategories.map(cat => (
                    <option key={cat.slug} value={cat.slug}>{cat.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">Fit Type</label>
                <select 
                  {...register("fit_type")}
                  className="w-full rounded-sm border border-brand-border-secondary bg-[#111] px-4 py-2 text-sm text-white"
                >
                  <option value="oversized">Oversized Fit</option>
                  <option value="slim">Slim Fit</option>
                  <option value="regular">Regular Fit</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">Collar</label>
                <select 
                  {...register("collar_type")}
                  className="w-full rounded-sm border border-brand-border-secondary bg-[#111] px-4 py-2 text-sm text-white"
                >
                  <option value="round">Round Neck</option>
                  <option value="polo">Polo Neck</option>
                  <option value="v-neck">V-Neck</option>
                </select>
              </div>
            </div>

            <div className="bg-brand-gray-50 border border-brand-border-primary rounded-lg p-6 space-y-4">
              <h2 className="text-lg font-bold font-heading uppercase tracking-wide text-white">Status</h2>
              
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" {...register("is_active")} className="w-4 h-4 accent-brand-primary" />
                <span className="text-sm text-white">Active (Visible on store)</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" {...register("is_featured")} className="w-4 h-4 accent-brand-primary" />
                <span className="text-sm text-white">Featured Product</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" {...register("is_new")} className="w-4 h-4 accent-brand-primary" />
                <span className="text-sm text-white">Mark as "New"</span>
              </label>
            </div>

            <Button 
              type="submit" 
              className="w-full text-[#09090b]" 
              size="lg"
              isLoading={isSubmitting}
            >
              <Save className="w-5 h-5 mr-2" />
              Save Product
            </Button>
          </div>

        </div>
      </form>
    </div>
  );
}

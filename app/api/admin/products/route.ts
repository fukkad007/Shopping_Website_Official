import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    // Basic auth check
    const cookieStore = await cookies();
    const adminToken = cookieStore.get("fukkad_admin_session");
    if (!adminToken || adminToken.value !== "authenticated") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const productDataStr = formData.get("productData") as string;
    
    if (!productDataStr) {
      return NextResponse.json({ error: "Missing product data" }, { status: 400 });
    }

    const productData = JSON.parse(productDataStr);
    const images = formData.getAll("images") as File[];

    const uploadedImageUrls: string[] = [];

    // Upload images using service role
    for (let i = 0; i < images.length; i++) {
      const file = images[i];
      const buffer = await file.arrayBuffer();
      const fileExt = file.name.split('.').pop();
      const fileName = `${productData.slug}-${Date.now()}-${i}.${fileExt}`;
      const filePath = `products/${fileName}`;

      const { data, error } = await supabaseAdmin.storage
        .from('product-images')
        .upload(filePath, buffer, {
          contentType: file.type,
          upsert: false
        });

      if (error) {
        throw new Error(`Failed to upload image: ${error.message}`);
      }

      const { data: { publicUrl } } = supabaseAdmin.storage
        .from('product-images')
        .getPublicUrl(filePath);

      uploadedImageUrls.push(publicUrl);
    }

    // Insert Product into Supabase
    const { data: insertedProduct, error: productError } = await supabaseAdmin
      .from("products")
      .insert({
        name: productData.name,
        slug: productData.slug,
        description: productData.description,
        base_price: productData.base_price,
        sale_price: productData.sale_price || null,
        category_slug: productData.category_slug,
        images: uploadedImageUrls,
        is_active: productData.is_active,
        is_featured: productData.is_featured,
        is_new: productData.is_new,
        fit_type: productData.fit_type,
        collar_type: productData.collar_type,
      })
      .select()
      .single();

    if (productError) {
      console.error("Product insert error:", productError);
      throw new Error("Failed to save product to database");
    }

    // Insert Variants
    if (productData.variants && productData.variants.length > 0) {
      const variantInserts = productData.variants.map((v: any) => ({
        product_id: insertedProduct.id,
        sku: `${productData.slug}-${v.color.substring(0, 3)}-${v.size}`.toUpperCase(),
        size: v.size,
        color: v.color,
        stock_quantity: v.stock,
      }));

      const { error: variantError } = await supabaseAdmin
        .from("product_variants")
        .insert(variantInserts);

      if (variantError) {
        console.error("Variant insert error:", variantError);
        // We might want to handle rollback here in production
      }
    }

    return NextResponse.json({ success: true, product: insertedProduct });

  } catch (error: any) {
    console.error("Product Creation Error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}

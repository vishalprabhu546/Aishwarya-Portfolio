import os
import glob
from PIL import Image

# Configuration
SOURCE_DIR = r"d:\Pictures\Aishu\Pictures\Dam (Half Saree)\Graded"
OUTPUT_IMAGES_DIR = r"d:\Pictures\Aishu\Portfolio\assets\images"
OUTPUT_THUMBS_DIR = r"d:\Pictures\Aishu\Portfolio\assets\thumbnails"

# Ensure output directories exist
os.makedirs(OUTPUT_IMAGES_DIR, exist_ok=True)
os.makedirs(OUTPUT_THUMBS_DIR, exist_ok=True)

# Find all JPG images in source directory
source_images = sorted(glob.glob(os.path.join(SOURCE_DIR, "*.jpg")))

if not source_images:
    print(f"No JPG files found in: {SOURCE_DIR}")
    exit(1)

print(f"Found {len(source_images)} raw images. Starting optimization...")

def process_image(img_path, output_name, img_type, max_dim, quality=85):
    """
    Resizes and compresses an image to fit target specs.
    img_type: 'hero', 'portfolio', or 'thumbnail'
    """
    try:
        with Image.open(img_path) as img:
            # Handle EXIF orientation tags if present
            try:
                # Pillow's transpose method resolves orientation problems automatically
                from PIL import ImageOps
                img = ImageOps.exif_transpose(img)
            except Exception as e:
                pass

            # Original dimensions
            w, h = img.size
            
            # Keep aspect ratio
            if w > h:
                new_w = max_dim
                new_h = int(h * (max_dim / w))
            else:
                new_h = max_dim
                new_w = int(w * (max_dim / h))
                
            img_resized = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
            
            # Save format is progressive JPEG for faster load
            img_resized.save(
                output_name, 
                format="JPEG", 
                quality=quality, 
                optimize=True, 
                progressive=True
            )
            
            size_kb = os.path.getsize(output_name) / 1024
            print(f"  [{img_type.upper()}] Saved {os.path.basename(output_name)} - {new_w}x{new_h} - {size_kb:.1f} KB (quality={quality})")
            return size_kb
    except Exception as e:
        print(f"  Error processing {img_path}: {e}")
        return None

# We'll process a subset of 12-15 images to build a rich, diverse website layout
# Let's map specific sequential names: aish_01.jpg, aish_02.jpg, etc.
# We will create Hero copies, Portfolio copies, and Thumbnail copies for them.

for i, img_path in enumerate(source_images[:15]):
    index_str = f"{i+1:02d}"
    print(f"\nProcessing Photo {index_str}: {os.path.basename(img_path)}")
    
    # 1. Generate Hero Image (max dimension 1920px)
    hero_path = os.path.join(OUTPUT_IMAGES_DIR, f"aish_{index_str}_hero.jpg")
    process_image(img_path, hero_path, 'hero', max_dim=1920, quality=82)
    
    # 2. Generate Portfolio Gallery Image (max dimension 1200px)
    port_path = os.path.join(OUTPUT_IMAGES_DIR, f"aish_{index_str}_port.jpg")
    process_image(img_path, port_path, 'portfolio', max_dim=1200, quality=80)
    
    # 3. Generate Thumbnail Image (max dimension 600px)
    thumb_path = os.path.join(OUTPUT_THUMBS_DIR, f"aish_{index_str}_thumb.jpg")
    process_image(img_path, thumb_path, 'thumbnail', max_dim=600, quality=75)

print("\nImage processing completed successfully!")

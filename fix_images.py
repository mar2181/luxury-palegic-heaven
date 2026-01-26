import re

# Read the file
with open('src/data/spi_reefs.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# List of images to cycle through
images = [
    '/assets/images/reef/reef-dive-1.jpg',
    '/assets/images/reef/reef-dive-4.jpg',
    '/assets/images/reef/reef-dive-9.jpg',
    '/assets/images/reef/underwater-coral-reef.webp',
    '/assets/images/reef/fish-school-underwater.webp',
    '/assets/images/reef/diver-underwater-coral.webp',
    '/assets/images/reef/vibrant-coral.webp',
    '/assets/images/reef/underwater-structure.webp',
    '/assets/images/reef/underwater-fish-wreck.webp',
    '/assets/images/reef/underwater-shipwreck.webp',
    '/assets/images/reef/red-fish-reef.webp',
    '/assets/images/reef/fish-swimming.webp',
    '/assets/images/reef/yellow-fish-wreck.webp'
]

# Counter for cycling through images
counter = [0]

def replace_empty_photos(match):
    img = images[counter[0] % len(images)]
    counter[0] += 1
    return f"photos: ['{img}']"

# Replace all empty photo arrays
new_content = re.sub(r'photos: \[\]', replace_empty_photos, content)

# Write back
with open('src/data/spi_reefs.ts', 'w', encoding='utf-8') as f:
    f.write(new_content)

print(f"Replaced {counter[0]} empty photo arrays")

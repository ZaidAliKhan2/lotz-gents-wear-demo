# LOTZ Gents Wear image and logo update

Three transparent garment cut-outs now use the existing catalog cards and quick views. The existing hero frames use the black graphic tee and the burgundy shirt. The actual storefront photo fills the blurred hero background, the first shop-life slide and the Visit image. The interior and unsupported category tiles keep their existing placeholders. The catalog entries are samples, and all prices remain “Ask for price.”

## Intact originals and fidelity

The ten distinct Instagram post images and storefront sign photo were available. A second file for post 01 was byte-identical. Both copies are preserved under `originals/`, with all other upload bytes unchanged. A separate Instagram profile image, the previously mentioned screenshots and a shop interior photo were absent. The tiny branding overlaid in post 03 is unsuitable for letter-shape validation. The black sign lettering in the supplied storefront photo is the primary reference.

FSRCNN ×2, light non-local-means denoise and mild sharpening were tested locally. The long edge was capped at 2400 px. Review images in `image-proof/` compare the original, plain Lanczos with mild sharpening, and FSRCNN at 200% detail scale, in that order. The three catalog-specific proofs show original detail and final WebP at 200%. The cut-outs use rembg U²-Net garment masks, manually corrected where they leaked into skin, studio background or denim. Their crop adds about 8% transparent padding at each edge. No hidden material was synthesized. The full-frame WebP derivatives of all ten posts are included under `public/lotz/source-webp/`.

| Input | Classification | Processing and 200% result | Site placement |
| --- | --- | --- | --- |
| `logo.jpg` | Storefront and sign | 764 × 1020 WebP. Lanczos kept the sign edges and tiny lettering closer to the photo than the smoother FSRCNN candidate. Separate SVG tracing described below. | Hero background, shop-life first slide, Visit |
| `lotz_01_2026-08-14_feed(1).jpg` | Multi-garment flat-lay | 2072 × 2400 WebP. FSRCNN retained the green tee print outlines. Mask trial was rejected because the green hem is clipped and the other tees overlap. | Reference only |
| `lotz_01_2026-08-14_feed.jpg` | Duplicate multi-garment flat-lay | Byte-identical to post 01 above. Shares the processed file and comparison. | Reference only |
| `lotz_02_2026-08-12_feed.jpg` | Multi-garment folded flat-lay | 1988 × 2198 WebP. Lanczos kept fine zipper and seam detail closer to the original. The tops overlap and are folded or clipped. | Reference only |
| `lotz_03_2026-05-09_feed.jpg` | Multi-garment composite, people wearing trousers | 1800 × 2400 WebP. Lanczos better retained heather texture and drawstring detail. Trial masks have interrupted silhouettes. | Reference only |
| `lotz_04_2026-04-19_feed.jpg` | Multi-garment composite, people wearing shirts | Full 1800 × 2400 WebP plus 1254 × 1560 black and 1278 × 1616 burgundy transparent WebPs. Lanczos preserved the embroidery, button edges and seams more closely. Two corrected masks accepted. | Shop and quick view, burgundy also in hero and Shirts tile |
| `lotz_05_2026-04-19_feed.jpg` | Multi-garment composite, people wearing tees | 1800 × 2400 WebP. Lanczos used to preserve subtle outlines on the printed and dark-textile areas. Trial masks left clipped edges or leaked trousers. | Reference only |
| `lotz_06_2026-05-09_slide1.jpg` | Person wearing a garment | 1800 × 2072 WebP. FSRCNN retained the signal-shaped print. The upper shoulder is clipped and a chain crosses the fabric. | Reference only |
| `lotz_07_2026-05-09_slide2.jpg` | Person wearing a garment | 1800 × 2064 WebP. FSRCNN retained the lettering. The hand covers the folded tee edge. | Reference only |
| `lotz_08_2026-05-09_slide3.jpg` | Person wearing a garment | 1800 × 2064 WebP. Lanczos preserved the fine graphic outlines and lettering. The hand covers the hem edge. | Reference only |
| `lotz_09_2026-05-09_slide4.jpg` | Person wearing a garment | 1800 × 2070 full WebP and 1722 × 2038 transparent cut-out. Lanczos kept fine strokes in the back print. Removed only background and model pixels along visible garment edges and compared the final print against the original at 200%. | Hero, T-Shirts tile, shop, quick view |
| `lotz_10_2026-05-09_slide5.jpg` | Person wearing a garment | 1800 × 2068 WebP. Lanczos avoided smoothing the small chest mark. Some text was already illegible in the original. The hand breaks the lower-right silhouette. | Reference only |

See [needs-manual-extraction.md](needs-manual-extraction.md) for each excluded garment and the required source correction.

## Logo

Cropped and perspective-rectified the sign at 4×. Thresholded by the red-channel separation between black lettering and the yellow substrate. Traced with VTracer and manually fitted clean edges and radii to the paths. The final diagonal glyph follows the slanted **Z** in the sign. The 400% alignment proof shows the rectified source, overlay, and final logo. The vector and threshold masks overlap at approximately 95.2% by intersection over union. Small differences follow JPEG blur and the smoothed fit.

The full lockup and LOTZ-only mark are supplied for dark and light backgrounds and as single-fill currentColor SVGs. The 2000px-wide transparent PNG contains the full lockup. The favicon uses the traced Z at 16, 32 and 48px. Open Graph uses a PNG rendered from the SVG paths. The header and footer share the traced lockup, and the intro uses the traced wordmark. The hero has no separate typeset logo slot. Oswald, the existing display face, remains in running headline text such as “Visit LOTZ.” The dark/light and favicon proof is in `logo-proof/`.

## Verification

- Build, ESLint and the enquiry message unit test passed.
- Playwright exercised the production static build at widths of 375px and 1440px. It decoded the gallery and logo assets, checked the card aspect ratio and image fit, opened both new products, verified query formatting without sending a WhatsApp message, and captured hero, shop, bag, header and footer views.
- The hero held its initial height after the assets loaded. Measured CLS and horizontal overflow were both 0 at 375px and 1440px.
- Changes are limited to image and brand assets, their rendering and metadata, and the catalog entries required to use the supplied product photography. The GitHub repo for the public demo was not used.

## Gallery and category update

All ten supplied Instagram photos are visible in the collection gallery. Selected photos also appear in the hero, clothing category tiles, and shop-life strip. The storefront remains the location photo. The traced logo appears in the header, and a collection photo is used for link previews. Watches, Bags and Innerwear were removed from the category tiles and shop filters.

The Caps and Shoes categories use generated illustrations labeled “Style illustration.” They serve as category examples and open an enquiry about that category. They are not counted as inventory. The source assets are `public/lotz/cap-category.webp` and `public/lotz/shoes-category.webp`. The image briefs asked for a centered, unbranded olive six-panel cotton cap and unbranded off-white court sneakers, each on a matte charcoal studio backdrop with warm edge lighting and no text.

## Individual product photo update

The separate photo gallery was removed. Nine distinct studio portraits from the latest upload now appear as individual shop entries with product enquiries. The olive eagle-print photo was uploaded twice as identical files and appears once. The four trouser photos also appear under the Jeans and Joggers filter. Individual photos replace the collage art in the hero, clothing category tiles, shop-life frame, and link preview. The Polos tile uses a close crop focused on one burgundy zip collar because the latest upload contained tees and trousers.

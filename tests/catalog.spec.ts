import { expect, test } from "@playwright/test";
import { products } from "../data/products";
import { siteConfig } from "../lib/site-config";
import { assetPath } from "../lib/utils";

test("production assets load under the configured base path", async ({ page, request, baseURL }, info) => {
  const broken: string[] = [];
  const origin = new URL(baseURL!).origin;
  page.on("response", response => {
    if (response.url().startsWith(origin) && response.status() >= 400) {
      broken.push(`${response.status()} ${response.url()}`);
    }
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const response = await page.goto(assetPath("/"));
  expect(response?.status()).toBe(200);
  expect(new URL(page.url()).pathname).toBe(assetPath("/").replace(/\/$/, ""));
  await page.evaluate(() => document.fonts.ready);

  for (const photo of await page.locator("img").all()) {
    await photo.scrollIntoViewIfNeeded();
    await photo.evaluate(image => (image as HTMLImageElement).decode());
  }
  expect(broken).toEqual([]);

  const bundle = await page.locator(`script[src^="${assetPath("/_next/static/")}"]`).first().getAttribute("src");
  const assets = [
    bundle!,
    siteConfig.hero.background.src,
    siteConfig.logo.favicon,
    siteConfig.logo.lockup,
    siteConfig.logo.openGraph,
    assetPath("/placeholder.svg"),
    assetPath("/robots.txt"),
  ];
  for (const path of assets) {
    const asset = await request.get(new URL(path, origin).href);
    expect(asset.status(), path).toBe(200);
  }

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `test-results/base-path-${info.project.name}.png`, fullPage: true });
});

test("catalog, variant, mobile layout and enquiry flow", async ({ page }, info) => {
  const name = info.project.name;
  const prefix = `reference/screenshots/${name}`;
  const errors: string[] = [];
  const [teeProduct, shirtProduct] = products;
  page.on("pageerror", error => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    window.open = url => {
      document.documentElement.dataset.enquiryUrl = String(url);
      return null;
    };
  });
  await page.goto("./");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Dress sharp.");
  await expect(page.getByRole("button", { name: "Skip intro" })).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => window.innerWidth));
  await page.locator(".hero-frame img").evaluateAll(images => Promise.all(images.map(image => (image as HTMLImageElement).decode())));
  await expect(page.locator(".hero-bg img")).toHaveAttribute("src", siteConfig.hero.background.src);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", new URL(siteConfig.logo.openGraph, siteConfig.logo.origin).href);
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", siteConfig.logo.favicon);
  await page.screenshot({ path: `${prefix}-hero.png` });
  const header = page.locator("header");
  await header.locator(".wordmark img").evaluate(image => (image as HTMLImageElement).decode());
  await header.screenshot({ path: `${prefix}-header.png` });

  if (name === "mobile") {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Shop", exact: true }).click();
  } else {
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Shop", exact: true }).click();
  }
  await expect(page.locator(".product-card")).toHaveCount(products.length);
  const studioPhotos = page.locator(`.product-card img[src^="${assetPath("/lotz/studio/")}"]`);
  await expect(studioPhotos).toHaveCount(9);
  const sources = await studioPhotos.evaluateAll(images => images.map(image => image.getAttribute("src")));
  expect(new Set(sources).size).toBe(9);
  for (const photo of await studioPhotos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await photo.evaluate(image => (image as HTMLImageElement).decode());
  }
  const artwork = page.locator(".product-card .product-image").first();
  const bounds = (await artwork.boundingBox())!;
  expect(bounds.width / bounds.height).toBeCloseTo(4 / 5, 2);
  await expect(artwork.locator("img")).toHaveCSS("object-fit", "contain");
  await page.locator("#shop").scrollIntoViewIfNeeded();
  await page.getByRole("heading", { name: "Shop the collection." }).scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${prefix}-shop.png` });

  const tee = page.locator(".product-card").filter({ hasText: teeProduct.name });
  await tee.getByRole("button", { name: "Add to Enquiry" }).click();
  await expect(tee.getByRole("alert")).toBeVisible();
  await tee.getByRole("button", { name: "M", exact: true }).click();
  await tee.getByRole("button", { name: "Add to Enquiry" }).click();
  await page.getByRole("button", { name: `Quick view — ${shirtProduct.name}` }).click();
  const modal = page.getByRole("dialog", { name: shirtProduct.name });
  await modal.getByRole("button", { name: "XL", exact: true }).click();
  await modal.getByLabel("Quantity").fill("2");
  await modal.getByRole("button", { name: "Add to Enquiry" }).click();
  await expect(modal).toBeHidden();
  await page.reload();
  await page.getByRole("button", { name: "Open enquiry bag (3)" }).click();
  const bag = page.getByRole("dialog", { name: "Enquiry bag" });
  await expect(bag.getByText(`Size XL · Colour ${shirtProduct.colors?.[0].name} · Quantity 2`)).toBeVisible();
  await bag.getByRole("button", { name: "Send Enquiry on WhatsApp" }).click();
  await expect(page.locator("html")).not.toHaveAttribute("data-enquiry-url", /./);
  await bag.getByLabel("Your name").fill("Demo Customer");
  await bag.getByLabel("Area or delivery address").fill("International City & nearby");
  await bag.getByLabel("Pickup or delivery").selectOption("Delivery");
  await page.screenshot({ path: `${prefix}-bag.png` });
  await bag.getByRole("button", { name: "Send Enquiry on WhatsApp" }).click();
  const url = new URL((await page.locator("html").getAttribute("data-enquiry-url"))!);
  expect(url.hostname).toBe("wa.me");
  expect(url.pathname).toBe("/" + siteConfig.business.orderWhatsappNumber);
  expect(url.searchParams.get("text")).toContain("International City & nearby");
  expect(url.searchParams.get("text")).toContain(teeProduct.name);
  expect(url.searchParams.get("text")).toContain(shirtProduct.name);
  await bag.getByRole("button", { name: `Remove ${teeProduct.name}, M` }).click();
  await expect(bag.getByText(teeProduct.name)).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(bag).toBeHidden();

  const visit = page.locator("#visit");
  await visit.scrollIntoViewIfNeeded();
  await expect(visit.getByRole("link", { name: "Get Directions" })).toHaveAttribute("href", siteConfig.business.googleMapsUrl);
  await page.screenshot({ path: `${prefix}-visit.png` });
  const footer = page.locator("footer");
  await expect(footer.locator("img")).toHaveCount(0);
  await expect(page.locator(".wordmark img")).toHaveCount(1);
  await footer.screenshot({ path: `${prefix}-footer.png` });
  await expect(page.locator('main img[src*="collage"], main img[src*="flatlay"]')).toHaveCount(0);
  await expect(page.locator(".collection-gallery")).toHaveCount(0);

  const filters = page.locator("#shop .filter-row");
  await expect(filters.getByRole("button", { name: /watches|bags|innerwear/i })).toHaveCount(0);
  await filters.getByRole("button", { name: "Jeans and Joggers", exact: true }).click();
  await expect(page.locator(".product-card")).toHaveCount(4);
  await filters.getByRole("button", { name: "Caps", exact: true }).click();
  const categoryPreview = page.locator(".empty-products");
  await expect(categoryPreview.locator("img")).toHaveAttribute("src", assetPath("/lotz/cap-category.webp"));
  await expect(categoryPreview.getByText("Style illustration")).toBeVisible();
  await expect(categoryPreview.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", /caps/);
  expect(errors).toEqual([]);
});

test("intro can be skipped with motion enabled", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./");
  await expect(page.locator(".intro-word")).toHaveText(siteConfig.business.tagline.split("\n")[0]);
  await page.getByRole("button", { name: "Skip intro" }).click();
  await expect(page.getByRole("button", { name: "Skip intro" })).toBeHidden();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

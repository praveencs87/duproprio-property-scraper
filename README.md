# DuProprio Property Scraper

**Scrape DuProprio.com to extract commission-free (FSBO) real estate listings, pricing, and precise property characteristics across Canada.**

The DuProprio Property Scraper is an enterprise-grade data extraction tool built for real estate investors, property flipping agencies, and market analysts who need to monitor the For Sale By Owner market in Quebec and surrounding provinces.

## What can this Crawler do?

- ✅ **Property Details** - Extract full property titles, precise addresses, cities, and regions.
- ✅ **Pricing Intelligence** - Capture the exact asking price set by the owner.
- ✅ **Physical Characteristics** - Pulls structured data for total rooms, bathrooms, living area square footage, and lot dimensions.
- ✅ **Bilingual Support** - Robust selectors designed to handle DuProprio's English (`/en/`) and French (`/fr/`) localization seamlessly.
- ✅ **Export formats** - JSON, CSV, Excel, HTML.

## Why scrape DuProprio?

DuProprio is the dominant commission-free real estate network in Canada. Scraping this database provides high-value intelligence:

- 🎯 **FSBO Lead Generation** - Traditional real estate agencies use this data to identify home sellers who are struggling to sell independently and pitch their services.
- 💰 **Investment & Flipping** - Identify undervalued properties or "fixer-uppers" directly from the owner, avoiding agent markups.
- 📊 **Market Analytics** - Monitor price-per-square-foot trends and inventory volume in specific Quebec neighborhoods.

## What data can you extract?

| Data Field | Description | Example |
|------------|-------------|---------|
| **url** | Link to property | "https://duproprio.com/en/..." |
| **title** | Listing Title | "Bungalow for sale in Laval" |
| **price** | Asking Price | "$450,000" |
| **address** | Street Address | "123 Rue de la Montagne" |
| **city** | City/Municipality | "Laval (Chomedey)" |
| **rooms** | Total Rooms | "12" |
| **livingArea**| Square Footage| "1,200 sq. ft." |

## How to use

1. **Click "Try for free"** to start.
2. **Enter your input** - Provide DuProprio search URLs (e.g. `https://duproprio.com/en/search/list?search=true&is_for_sale=1&city_id=89&subtype=1`).
3. **Configure options** - Set the maximum number of properties to extract.
4. **Proxy Settings** - **Crucial:** Canadian (CA) Datacenter or Residential proxies are highly recommended to bypass real estate anti-scraping measures.
5. **Start the scraper** - Click Start.

## Cost to scrape

This actor operates on a Pay-Per-Event (PPE) model:
- You pay **$0.05 per 1,000 runs** (Start event).
- You pay **$5.00 per 1,000 properties** extracted. (Priced to reflect the extremely high B2B value of direct FSBO real estate leads).

## Is it legal?

Yes, scraping publicly available real estate listings is legal. However, real estate portals employ strict rate limiting. Ensure you utilize Apify's proxy rotation and respect concurrency limits.

---

**License**: Apache-2.0 | **Version**: 1.0

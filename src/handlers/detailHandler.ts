import { Actor } from 'apify';
import { ScraperInput, OutputData, SELECTORS } from '../config.js';

export async function handleDetailPage(
    context: any,
    input: ScraperInput,
    state: { extractedCount: number }
): Promise<void> {
    const { page, request, log } = context;

    log.info(`Extracting property data from: ${request.url}`);

    if (input.maxItems && state.extractedCount >= input.maxItems) {
        log.info('Max items reached. Skipping extraction.');
        return;
    }

    try {
        await page.waitForSelector(SELECTORS.DETAIL_TITLE, { timeout: 15000 });
    } catch (e) {
        log.warning(`Timeout waiting for property title on ${request.url}`);
    }

    const title = await page.locator(SELECTORS.DETAIL_TITLE).first().textContent().catch(() => '') || '';
    const price = await page.locator(SELECTORS.DETAIL_PRICE).first().textContent().catch(() => '') || '';
    const address = await page.locator(SELECTORS.DETAIL_ADDRESS).first().textContent().catch(() => '') || '';
    const city = await page.locator(SELECTORS.DETAIL_CITY).first().textContent().catch(() => '') || '';
    const region = await page.locator(SELECTORS.DETAIL_REGION).first().textContent().catch(() => '') || '';
    
    // Parse characteristics (These are usually in a list format, so we get text and clean it)
    const extractFeature = async (selector: string) => {
        const text = await page.locator(selector).first().textContent().catch(() => '');
        // Example: "Rooms: 12" -> "12"
        return text ? text.replace(/^[^:]+:\s*/, '').trim() : '';
    };

    const rooms = await extractFeature(SELECTORS.DETAIL_ROOMS);
    const bathrooms = await extractFeature(SELECTORS.DETAIL_BATHROOMS);
    const livingArea = await extractFeature(SELECTORS.DETAIL_LIVING_AREA);
    const lotSize = await extractFeature(SELECTORS.DETAIL_LOT_SIZE);

    const data: OutputData = {
        url: request.url,
        title: title.replace(/\s+/g, ' ').trim(),
        price: price.replace(/\s+/g, ' ').trim(),
        address: address.replace(/\s+/g, ' ').trim(),
        city: city.replace(/\s+/g, ' ').trim(),
        region: region.replace(/\s+/g, ' ').trim(),
        rooms,
        bathrooms,
        livingArea,
        lotSize,
        scrapedAt: new Date().toISOString(),
    };

    if (data.title || data.price) {
        await Actor.pushData(data);
        await Actor.charge({ eventName: 'property-extracted', count: 1 });
        state.extractedCount++;
        log.info(`✅ SAVED: Property at ${data.city} for ${data.price} (${state.extractedCount}/${input.maxItems || 'unlimited'})`);
    } else {
        log.warning(`Failed to extract core data from: ${request.url}`);
    }
}

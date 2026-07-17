export interface ScraperInput {
    startUrls: Array<{ url: string }>;
    maxItems?: number;
    proxyConfiguration?: {
        useApifyProxy?: boolean;
        apifyProxyGroups?: string[];
        apifyProxyCountry?: string;
    };
}

export interface OutputData {
    url: string;
    title: string;
    price: string;
    address: string;
    city: string;
    region: string;
    rooms: string;
    bathrooms: string;
    livingArea: string;
    lotSize: string;
    scrapedAt: string;
}

export const SELECTORS = {
    // DuProprio uses a mix of English/French classes, often standardized on 'listing' or 'search-results'
    LISTING_LINK: 'a.search-results-listings-list__item-image-link',
    DETAIL_TITLE: 'h1.listing-location__title',
    DETAIL_PRICE: '.listing-price__amount',
    DETAIL_ADDRESS: '.listing-location__address',
    DETAIL_CITY: '.listing-location__city',
    DETAIL_REGION: '.listing-location__region',
    
    // Characteristics are often in a list
    DETAIL_ROOMS: '.listing-features__list-item:has-text("Rooms"), .listing-features__list-item:has-text("Pièces")',
    DETAIL_BATHROOMS: '.listing-features__list-item:has-text("Bathrooms"), .listing-features__list-item:has-text("Salles de bain")',
    DETAIL_LIVING_AREA: '.listing-features__list-item:has-text("Living area"), .listing-features__list-item:has-text("Aire habitable")',
    DETAIL_LOT_SIZE: '.listing-features__list-item:has-text("Lot dimensions"), .listing-features__list-item:has-text("Dimensions du terrain")',
    
    PAGINATION_NEXT: 'a.pagination__link--next'
};

export const CONFIG = {
    MAX_RETRIES: 3,
    REQUEST_TIMEOUT: 60000,
    MAX_CONCURRENCY: 3, // Real estate sites often have aggressive anti-scraping
};

# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\test_locators_codegen.spec.js >> Best Buy guest checkout - declined payment shows error
- Location: tests\UI\test_locators_codegen.spec.js:6:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('div[role="tabpanel"][id="Value-Deals-DOLLAR 100 TO 200"]')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('div[role="tabpanel"][id="Value-Deals-DOLLAR 100 TO 200"]') with timeout 5000ms
  - waiting for locator('div[role="tabpanel"][id="Value-Deals-DOLLAR 100 TO 200"]')

```

```yaml
- paragraph:
  - text: Cyber Monday 24-Hour Flash Sale
  - link "Shop now":
    - /url: /cyber-monday
- banner:
  - link "Skip to content":
    - /url: "#headerskip"
  - link "Go to Product Search":
    - /url: "#autocomplete-search-bar"
  - link "best buy home":
    - /url: https://www.bestbuy.com
    - img "best buy home"
  - textbox "What can we help you find? Suggestions appear below":
    - /placeholder: Search Best Buy
  - button "Submit search"
  - link "cart, 0 items":
    - /url: /cart
  - navigation "utility":
    - button "Shop"
    - button "Deals"
    - button "Support & Services"
    - button "Discover"
    - link "Gift Ideas":
      - /url: /site/electronics/gift-ideas/abcat0010000.c?id=abcat0010000
    - link "Cyber Monday Deals":
      - /url: /cyber-monday
    - link "Deal of the Day":
      - /url: /site/misc/deal-of-the-day/pcmcat248000050016.c?id=pcmcat248000050016
    - link "My Best Buy Memberships":
      - /url: /site/electronics/best-buy-membership/pcmcat1679668833285.c?id=pcmcat1679668833285
    - link "Credit Cards":
      - /url: /site/misc/financing-rewards/pcmcat102500050032.c?id=pcmcat102500050032
    - link "Gift Cards":
      - /url: /site/electronics/gift-cards/cat09000.c?id=cat09000
    - link "Trade-In":
      - /url: /site/best-buy-trade-in/trade-in-offers/pcmcat1774297472214.c?id=pcmcat1774297472214
    - link "Best Buy Business":
      - /url: /site/electronics/bestbuy-business/pcmcat230900050001.c?id=pcmcat230900050001
    - link "Best Buy Gamers":
      - /url: /gamers
- region "skip target": Main Content
- main:
  - heading "TV & Home Theater Deals" [level=1]
  - region "Best Buy Promotion"
  - link "Best Buy":
    - /url: https://www.bestbuy.com/
  - paragraph: /
  - link "Best Buy Top Deals":
    - /url: https://www.bestbuy.com/site/electronics/top-deals/pcmcat1720730285046.c?id=pcmcat1720730285046
  - paragraph: /
  - link "All Electronics Deals":
    - /url: https://www.bestbuy.com/site/top-deals/all-electronics-on-sale/pcmcat1674241939957.c?id=pcmcat1674241939957
  - paragraph: /
  - text: TV & Home Theater Deals
  - heading "TV & Home Theater Deals (4053)" [level=2]
  - button "previous"
  - list
  - button "next"
  - heading "Don’t-miss deals on TVs" [level=3]
  - text: Save up to
  - strong: 50%
  - text: Save up to 50% on select 65" class or larger TVs
  - link "Shop now":
    - /url: /site/promo/select-tv-savings
    - button "Shop now"
  - button "View disclaimer"
  - strong: Free
  - text: Party speaker Save up to 50% on select Hisense mini-LED TVs and get a free party speaker The speaker has a $399.99 value.
  - link "Shop now":
    - /url: /site/promo/free-party-speaker-with-select-tvs-offer
    - button "Shop now"
  - button "View disclaimer"
  - strong: Save 50%
  - text: And free $50 e-gift card $599.99 for LG 48" class B6 Series OLED TV after 50% savings, and free $50 Best Buy e-Gift Card
  - link "Shop now":
    - /url: /site/promo/free-50-gc-with-lg48b6-offer
    - button "Shop now"
  - button "View disclaimer"
  - text: Under
  - strong: $500
  - text: TVs under $500 after savings
  - link "Shop now":
    - /url: /site/searchpage.jsp?browsedCategory=pcmcat1539183860210&id=pcat17071&qp=currentoffers_facet%3DCurrent+Deals~On+Sale%5Esoldby_facet%3DFeatures~Best+Buy&st=pcmcat1539183860210_categoryid%24abcat0101001
    - button "Shop now"
  - button "previous"
  - list
  - button "next"
  - heading "More great deals on TVs" [level=3]
  - text: Save up to
  - strong: 50%
  - text: Save up to 50% on select OLED and other premium TVs
  - link "Shop now":
    - /url: /site/promo/select-tvs-savings
    - button "Shop now"
  - strong: Free
  - text: Same-day delivery Free same-day or scheduled parcel delivery with select 50" class or smaller TVs
  - link "Shop now":
    - /url: /site/clp/free-same-day-delivery-50-inch-and-below-tvs-offer/pcmcat1772039200227.c?id=pcmcat1772039200227
    - button "Shop now"
  - button "View disclaimer"
  - text: Save up to
  - strong: 50%
  - text: Save up to 50% on select lifestyle TVs
  - link "Shop now":
    - /url: /site/promo/select-lifestyle-tv-savings
    - button "Shop now"
  - text: Save up to
  - strong: $250
  - text: Save up to $250 on select Sonos audio products
  - link "Shop now":
    - /url: /site/promo/select-sonos-product-savings
    - button "Shop now"
  - heading "Filters" [level=2]
  - link "Skip To Results":
    - /url: "#promo-title"
  - group "Get it fast":
    - heading "Get it fast" [level=2]
    - checkbox "Pickup · Ready today" [disabled]
    - text: Pickup · Ready today
    - link "Select Store":
      - /url: "#"
    - checkbox "Shipping · Get it today" [disabled]
    - text: Shipping · Get it today
    - link "55423":
      - /url: "#"
  - group "Sold & shipped by":
    - heading "Sold & shipped by" [level=2]
    - checkbox "Best Buy"
    - text: Best Buy
  - group "Category":
    - heading "Category" [level=2]
    - link "Blu-ray & DVD Player Deals":
      - /url: https://www.bestbuy.com/site/all-tv-home-theater-on-sale/blu-ray-dvd-players-on-sale/pcmcat1777905480073.c?id=pcmcat1777905480073
    - link "Premium TV & Home Theater Deals":
      - /url: https://www.bestbuy.com/site/all-tv-home-theater-on-sale/premium-tv-home-theater-on-sale/pcmcat1720704418035.c?id=pcmcat1720704418035
    - link "Projector & Screen Deals":
      - /url: https://www.bestbuy.com/site/all-tv-home-theater-on-sale/projectors-screens-on-sale/pcmcat1720647783271.c?id=pcmcat1720647783271
    - link "Show all (7)":
      - /url: "#"
  - group "Current Deals":
    - heading "Current Deals" [level=2]
    - checkbox "On Sale" [checked] [disabled]
    - text: On Sale
    - checkbox "Cyber Deal"
    - text: Cyber Deal
    - checkbox "Package Deals"
    - text: Package Deals
    - checkbox "Clearance"
    - text: Clearance
  - group "TV Screen Size":
    - heading "TV Screen Size" [level=2]
    - checkbox "32\" and Under 32\" and Under"
    - text: 32" and Under
    - checkbox "33\" - 44\" 33\" - 44\""
    - text: 33" - 44"
    - checkbox "45\" - 54\" 45\" - 54\""
    - text: 45" - 54"
    - checkbox "55\" - 64\" 55\" - 64\""
    - text: 55" - 64"
    - checkbox "65\" - 74\" 65\" - 74\""
    - text: 65" - 74"
    - checkbox "75\" - 84\" 75\" - 84\""
    - text: 75" - 84"
    - checkbox "85\" - 94\""
    - text: 85" - 94"
    - checkbox "95\" or More"
    - text: 95" or More
  - group "Brand":
    - heading "Brand" [level=2]
    - textbox "Search Brand"
    - checkbox "Best Buy Brands"
    - text: Best Buy Brands
    - checkbox "Samsung"
    - text: Samsung
    - checkbox "LG"
    - text: LG
    - checkbox "Sony"
    - text: Sony
    - checkbox "TCL"
    - text: TCL
    - checkbox "Hisense"
    - text: Hisense
    - checkbox "Roku"
    - text: Roku
    - checkbox "Insignia™"
    - text: Insignia™
    - button "Show all (100)"
  - group "Television type":
    - heading "Television type" [level=2]
    - textbox "Search Television type"
    - checkbox "RGB LED"
    - text: RGB LED
    - checkbox "OLED"
    - text: OLED
    - checkbox "Mini-LED QLED"
    - text: Mini-LED QLED
    - checkbox "Mini-LED"
    - text: Mini-LED
    - checkbox "QLED"
    - text: QLED
    - checkbox "Neo QLED"
    - text: Neo QLED
    - checkbox "Mini-LED QNED"
    - text: Mini-LED QNED
    - checkbox "Smart"
    - text: Smart
    - button "Show all (16)"
  - group "Price":
    - heading "Price" [level=2]
    - spinbutton "Minimum Price"
    - text: to
    - spinbutton "Maximum Price"
    - button "Set" [disabled]
    - checkbox "Less than $25"
    - text: Less than $25
    - checkbox "$25 - $49.99"
    - text: $25 - $49.99
    - checkbox "$50 - $74.99"
    - text: $50 - $74.99
    - checkbox "$75 - $99.99"
    - text: $75 - $99.99
    - checkbox "$100 - $149.99"
    - text: $100 - $149.99
    - checkbox "$150 - $199.99"
    - text: $150 - $199.99
    - checkbox "$200 - $249.99"
    - text: $200 - $249.99
    - checkbox "$250 - $499.99"
    - text: $250 - $499.99
    - button "Show all (16)"
  - group "Refresh rate":
    - heading "Refresh rate" [level=2]
    - checkbox "120Hz"
    - text: 120Hz
    - checkbox "144Hz"
    - text: 144Hz
    - checkbox "165Hz"
    - text: 165Hz
    - checkbox "180Hz"
    - text: 180Hz
    - checkbox "60Hz"
    - text: 60Hz
  - group "TV Size Compatibility":
    - heading "TV Size Compatibility" [level=2]
    - checkbox
    - text: 55" - 64"
    - checkbox
    - text: 45" - 54"
    - checkbox
    - text: 33" - 44"
    - checkbox
    - text: 65" - 74"
    - checkbox
    - text: 75" - 84"
    - checkbox
    - text: 32" and Under
    - checkbox "85\" or More"
    - text: 85" or More
  - group "Smart Platform":
    - heading "Smart Platform" [level=2]
    - textbox "Search Smart Platform"
    - checkbox "Roku TV"
    - text: Roku TV
    - checkbox "Android TV"
    - text: Android TV
    - checkbox "Fire TV"
    - text: Fire TV
    - checkbox "Google TV"
    - text: Google TV
    - checkbox "None"
    - text: None
    - checkbox "Smart TV"
    - text: Smart TV
    - checkbox "Tizen"
    - text: Tizen
    - checkbox "VIDAA"
    - text: VIDAA
    - button "Show all (10)"
  - group "Resolution":
    - heading "Resolution" [level=2]
    - checkbox "HD (720p)"
    - text: HD (720p)
    - checkbox "Full HD (1080p)"
    - text: Full HD (1080p)
    - checkbox "4K (2160p)"
    - text: 4K (2160p)
    - checkbox "8K (4320p)"
    - text: 8K (4320p)
    - checkbox "480p"
    - text: 480p
  - group "Condition":
    - heading "Condition" [level=2]
    - button "New Brand new in the original packaging."
    - button "Open-Box Customer returns that are resold at a discount."
    - button "Refurbished Second life, lower price Previously owned products priced by condition."
  - group "Features":
    - heading "Features" [level=2]
    - textbox "Search Features"
    - checkbox "Glare Resistant"
    - text: Glare Resistant
    - checkbox "High Dynamic Range (HDR)"
    - text: High Dynamic Range (HDR)
    - checkbox "Dolby Atmos"
    - text: Dolby Atmos
    - checkbox "Bluetooth"
    - text: Bluetooth
    - checkbox "Built-In Speakers"
    - text: Built-In Speakers
    - checkbox "Smart Capable"
    - text: Smart Capable
    - checkbox "Weather Resistant"
    - text: Weather Resistant
    - checkbox "ENERGY STAR Certified"
    - text: ENERGY STAR Certified
    - button "Show all (69)"
  - group "Customer Rating":
    - heading "Customer Rating" [level=2]
    - checkbox "Top-Rated"
    - text: Top-Rated
    - checkbox "5"
    - text: "5"
    - checkbox "4 & Up"
    - text: 4 & Up
  - group "Backlight Type":
    - heading "Backlight Type" [level=2]
    - checkbox "Edge Lit"
    - text: Edge Lit
    - checkbox "Direct Lit"
    - text: Direct Lit
    - checkbox "Full Array Local Dimming"
    - text: Full Array Local Dimming
  - group "Indoor/Outdoor Use":
    - heading "Indoor/Outdoor Use" [level=2]
    - checkbox "Indoor"
    - text: Indoor
    - checkbox "Outdoor"
    - text: Outdoor
    - checkbox "Indoor/Outdoor"
    - text: Indoor/Outdoor
  - group "Inputs Outputs":
    - heading "Inputs Outputs" [level=2]
    - textbox "Search Inputs Outputs"
    - checkbox "1 x HDMI 2.1"
    - text: 1 x HDMI 2.1
    - checkbox "3 x HDMI 2.1"
    - text: 3 x HDMI 2.1
    - checkbox "2 x HDMI 2.1"
    - text: 2 x HDMI 2.1
    - checkbox "Component Video Output(s)"
    - text: Component Video Output(s)
    - checkbox "1 x Composite video"
    - text: 1 x Composite video
    - checkbox "Headphone Jack"
    - text: Headphone Jack
    - checkbox "USB Port(s)"
    - text: USB Port(s)
    - checkbox "3 x HDMI 2.0"
    - text: 3 x HDMI 2.0
    - button "Show all (26)"
  - group "Voice Assistant Built-in":
    - heading "Voice Assistant Built-in" [level=2]
    - checkbox "Amazon Alexa Amazon Alexa"
    - text: Amazon Alexa
    - checkbox "Google Assistant"
    - text: Google Assistant
    - checkbox "Gemini"
    - text: Gemini
    - checkbox "Bixby"
    - text: Bixby
    - checkbox "Other"
    - text: Other
    - checkbox "Siri"
    - text: Siri
  - group "Wireless Networking Standard":
    - heading "Wireless Networking Standard" [level=2]
    - checkbox "Wi-Fi 6E"
    - text: Wi-Fi 6E
    - checkbox "Wi-Fi 5"
    - text: Wi-Fi 5
    - checkbox "Wi-Fi 6"
    - text: Wi-Fi 6
    - checkbox "Wi-Fi 4"
    - text: Wi-Fi 4
    - checkbox "No Wi-Fi standard"
    - text: No Wi-Fi standard
  - group "Works With":
    - heading "Works With" [level=2]
    - checkbox "Google Home"
    - text: Google Home
    - checkbox "Apple Home"
    - text: Apple Home
    - checkbox
    - text: Amazon Alexa
    - checkbox "SmartThings"
    - text: SmartThings
    - checkbox "Ring"
    - text: Ring
    - checkbox "Nest"
    - text: Nest
    - checkbox "Cortana"
    - text: Cortana
  - group "Voltage":
    - heading "Voltage" [level=2]
    - textbox "Search Voltage"
    - checkbox "120 volts"
    - text: 120 volts
    - checkbox "125 volts"
    - text: 125 volts
    - checkbox "240 volts"
    - text: 240 volts
    - checkbox "110 volts"
    - text: 110 volts
    - checkbox "220 volts"
    - text: 220 volts
    - checkbox "12 volts"
    - text: 12 volts
    - checkbox "100 volts"
    - text: 100 volts
    - checkbox "230 volts"
    - text: 230 volts
    - button "Show all (20)"
  - group "Collection":
    - heading "Collection" [level=2]
    - checkbox "Premium Audio & Video"
    - text: Premium Audio & Video
    - checkbox "Only at Best Buy"
    - text: Only at Best Buy
    - checkbox "Business Series"
    - text: Business Series
  - group "Number of Speakers":
    - heading "Number of Speakers" [level=2]
    - textbox "Search Number of Speakers"
    - checkbox "1"
    - text: "1"
    - checkbox "2"
    - text: "2"
    - checkbox "3"
    - text: "3"
    - checkbox "4"
    - text: "4"
    - checkbox "5"
    - text: "5"
    - checkbox "6"
    - text: "6"
    - checkbox "7"
    - text: "7"
    - checkbox "8"
    - text: "8"
    - button "Show all (9)"
  - group "Color":
    - heading "Color" [level=2]
    - textbox "Search Color"
    - checkbox "Black"
    - text: Black
    - checkbox "White"
    - text: White
    - checkbox "Gold"
    - text: Gold
    - checkbox "Yellow"
    - text: Yellow
    - checkbox "Brown"
    - text: Brown
    - checkbox "Multi"
    - text: Multi
    - checkbox "Gray"
    - text: Gray
    - checkbox "Blue"
    - text: Blue
    - button "Show all (16)"
  - link "WiiM. Find amazing deals on gear to upgrade how you live. Shop now.":
    - /url: https://www.bestbuy.com/site/searchpage.jsp?id=pcat17071&qp=bbyonly_facet%3DSold+%26+shipped+by%7EBest+Buy%5Esoldby_facet%3DFeatures~Best+Buy&st=6684568%0A6684570%0A6684566%0A6684942%0A6685219
    - img "WiiM. Find amazing deals on gear to upgrade how you live. Shop now."
  - list
  - text: "Sponsored 4053 results Sort by:"
  - combobox "Best Selling"
  - list:
    - listitem:
      - button "Best Selling"
      - button "Save"
      - text: Sponsored
      - link "Epson - Lifestudio Pop Plus 4K PRO-UHD Portable Smart Projector, Sound by Bose, 700 Lumens Color & White Brightness, 3LCD, HDR - Navy":
        - /url: https://www.bestbuy.com/product/epson-lifestudio-pop-plus-4k-pro-uhd-portable-smart-projector-sound-by-bose-700-lumens-color-white-brightness-3lcd-hdr-navy/JJG9Q2PXS9/sku/6643633
        - heading "Epson - Lifestudio Pop Plus 4K PRO-UHD Portable Smart Projector, Sound by Bose, 700 Lumens Color & White Brightness, 3LCD, HDR - Navy" [level=3]
      - link "Rating 4.6 out of 5 stars with 65 reviews":
        - /url: https://www.bestbuy.com/product/epson-lifestudio-pop-plus-4k-pro-uhd-portable-smart-projector-sound-by-bose-700-lumens-color-white-brightness-3lcd-hdr-navy/JJG9Q2PXS9/sku/6643633#tabbed-customerreviews
        - paragraph: Rating 4.6 out of 5 stars with 65 reviews
      - button "Add to cart"
      - checkbox "Compare"
      - text: Compare
    - listitem:
      - text: A Best Buy Brand
      - button "Save"
      - link "Insignia™ - 40\" Class F40 Series LED Full HD (1080p) Smart Fire TV":
        - /url: https://www.bestbuy.com/product/insignia-40-class-f40-series-led-full-hd-1080p-smart-fire-tv/J2FPJK67CQ
        - heading "Insignia™ - 40\" Class F40 Series LED Full HD (1080p) Smart Fire TV" [level=3]
      - link "Rating 4.4 out of 5 stars with 2289 reviews":
        - /url: https://www.bestbuy.com/product/insignia-40-class-f40-series-led-full-hd-1080p-smart-fire-tv/J2FPJK67CQ#tabbed-customerreviews
        - paragraph: Rating 4.4 out of 5 stars with 2289 reviews
      - button "Add to cart"
      - checkbox "Compare"
      - text: Compare
    - listitem:
      - button "Best Selling"
      - button "Save"
      - link "Insignia™ - 55\" Class F50 Series LED 4K UHD Smart Fire TV":
        - /url: https://www.bestbuy.com/product/insignia-55-class-f50-series-led-4k-uhd-smart-fire-tv/J2FPJKSV76
        - heading "Insignia™ - 55\" Class F50 Series LED 4K UHD Smart Fire TV" [level=3]
      - link "Rating 4.6 out of 5 stars with 4146 reviews":
        - /url: https://www.bestbuy.com/product/insignia-55-class-f50-series-led-4k-uhd-smart-fire-tv/J2FPJKSV76#tabbed-customerreviews
        - paragraph: Rating 4.6 out of 5 stars with 4146 reviews
      - button "Add to cart"
      - checkbox "Compare"
      - text: Compare
    - listitem:
      - button "Save"
      - text: Sponsored
      - link "Hisense - 85\" Class S7 Canvas Series Smart Google TV 4K QLED Smart Google TV with Hi-Matte Display and UltraSlim Wall Mount (2026)":
        - /url: https://www.bestbuy.com/product/hisense-85-class-s7-canvas-series-smart-google-tv-4k-qled-smart-google-tv-with-hi-matte-display-and-ultraslim-wall-mount-2026/J3Z9Z42HKG/sku/6673872
        - heading "Hisense - 85\" Class S7 Canvas Series Smart Google TV 4K QLED Smart Google TV with Hi-Matte Display and UltraSlim Wall Mount (2026)" [level=3]
      - link "Rating 4.9 out of 5 stars with 8 reviews":
        - /url: https://www.bestbuy.com/product/hisense-85-class-s7-canvas-series-smart-google-tv-4k-qled-smart-google-tv-with-hi-matte-display-and-ultraslim-wall-mount-2026/J3Z9Z42HKG/sku/6673872#tabbed-customerreviews
        - paragraph: Rating 4.9 out of 5 stars with 8 reviews
      - button "Add to cart"
      - checkbox "Compare"
      - text: Compare
  - list:
    - listitem
    - listitem
    - listitem
    - listitem
  - text: Sponsored
  - list:
    - listitem
    - listitem
    - listitem
    - listitem
  - list:
    - listitem
    - listitem
    - listitem
    - listitem
  - text: Sponsored
  - list:
    - listitem
    - listitem
    - listitem
    - listitem
  - list:
    - listitem
    - listitem
    - listitem
    - listitem
- alert
```

# Test source

```ts
  1   | const { test, expect } = require('@playwright/test');
  2   | test.use({ baseURL: 'https://www.bestbuy.com' });
  3   | 
  4   | test.beforeEach(async ({ baseURL }) => console.log('baseURL =', baseURL));
  5   | 
  6   | test('Best Buy guest checkout - declined payment shows error', async ({ page }) => {
  7   |     test.setTimeout(90000);
  8   |     await test.step('Open Top Deals', async () => {
  9   |         await page.goto('https://www.bestbuy.com/top-deals', { waitUntil: 'domcontentloaded' });
  10  |         await expect(page).toHaveURL(/top-deals/);
  11  |     });
  12  |     await test.step('Go to TV & Home Theater deals', async () => {
  13  |         // await page.getByRole('link', { name: /TV & Home Theater/i }).first().click({ timeout: 15_000 });
  14  |         await Promise.all([page.waitForURL(/all-tv-home-theater-on-sale/,
  15  |             { timeout: 30000 }),
  16  |         page.getByRole('link', { name: /TV & Home Theater/i }).first().click()
  17  |         ]);
  18  |         console.log("Current URL:", page.url());
  19  |         const valueDealsPanel = page.locator(
  20  |             'div[role="tabpanel"][id="Value-Deals-DOLLAR 100 TO 200"]'
  21  |         );
> 22  |         await expect(valueDealsPanel).toBeVisible();   // no separate toBeAttached needed
      |                                       ^ Error: expect(locator).toBeVisible() failed
  23  |     });
  24  | 
  25  |     await test.step('Add first available product to cart', async () => {
  26  |         const valueDealsPanel = page.locator('div[role="tabpanel"][id="Value-Deals-DOLLAR 100 TO 200"]');
  27  | 
  28  |         // Dynamic: first enabled "Add to cart" button, not a hard-coded SKU
  29  |         const addToCart = valueDealsPanel
  30  |             .locator('[data-testid^="plp-add-to-cart-"]:not([disabled])')
  31  |             .first();
  32  | 
  33  |         await expect(addToCart).toBeVisible();
  34  |         await addToCart.click();
  35  |     });
  36  | 
  37  |     await test.step('Open cart', async () => {
  38  |         const goToCart = page.getByRole('link', { name: /Go to cart/i });
  39  |         await expect(goToCart).toBeVisible();          // appears only after add succeeds
  40  |         await goToCart.click({ timeout: 15_000 });
  41  |         await expect(page).toHaveURL(/\/cart/);
  42  |     });
  43  | 
  44  |     await test.step('Checkout as guest', async () => {
  45  |         await page.getByTestId('checkout__btn').click({ timeout: 15_000 });
  46  |         await page.getByRole('button', { name: /Continue as Guest/i }).click({ timeout: 15_000 });
  47  |     });
  48  | 
  49  |     await test.step('Contact info (invalid phone, then valid)', async () => {
  50  |         const email = page.getByRole('textbox', { name: /Email address/i });
  51  |         const phone = page.getByRole('textbox', { name: /Phone number/i });
  52  |         const continueBtn = page.getByRole('button', { name: /^Continue$/ });
  53  | 
  54  |         await expect(email).toBeVisible();
  55  |         await email.fill('test432@bestbuy.com');
  56  | 
  57  |         await phone.fill('763-422-377');               // invalid on purpose
  58  |         await continueBtn.click({ timeout: 15_000 });
  59  |         // Add an assertion here for the validation message / that you're still on this step
  60  | 
  61  |         await phone.fill('763-422-3777');
  62  |         await continueBtn.click({ timeout: 15_000 });
  63  |     });
  64  | 
  65  |     await test.step('Shipping address', async () => {
  66  |         const firstName = page.getByRole('textbox', { name: /First name/i });
  67  |         await expect(firstName).toBeVisible();         // wait for the step to render
  68  | 
  69  |         await firstName.fill('Dan');
  70  |         await page.getByRole('textbox', { name: /Last name/i }).fill('Jon');
  71  | 
  72  |         const address = page.getByRole('textbox', { name: /Address/i });
  73  |         await address.fill('7601 Penn Ave');
  74  | 
  75  |         const suggestion = page.getByRole('button', { name: /Penn Ave S Minneapolis/i });
  76  |         await expect(suggestion).toBeVisible();        // autocomplete is async
  77  |         await suggestion.click({ timeout: 15_000 });
  78  | 
  79  |         await page.getByRole('button', { name: /^Continue$/ }).click();
  80  |     });
  81  | 
  82  |     await test.step('Payment details', async () => {
  83  |         const card = page.getByRole('textbox', { name: /Card number/i });
  84  |         await expect(card).toBeVisible();
  85  | 
  86  |         await card.fill('4012000077777777');
  87  |         await page.getByRole('textbox', { name: /Expiration date/i }).fill('12/30');
  88  |         await page.getByRole('textbox', { name: /Security code/i }).fill('511');
  89  |     });
  90  | 
  91  |     await test.step('Place order and verify error', async () => {
  92  |         await page.getByTestId('SideColumn')
  93  |             .getByRole('button', { name: /Place order/i })
  94  |             .click({ timeout: 15_000 });
  95  | 
  96  |         // Payment processing is slower, so allow more time than the default
  97  |         await expect(
  98  |             page.getByRole('button').filter({ hasText: /Unfortunately, we were unable/i })
  99  |         ).toBeVisible({ timeout: 30_000 });
  100 |     });
  101 | });
```
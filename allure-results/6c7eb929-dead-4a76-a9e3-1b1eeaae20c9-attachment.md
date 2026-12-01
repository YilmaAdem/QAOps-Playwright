# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\test_locators_codegen.spec.js >> Test Best Buy ecommerce
- Location: tests\UI\test_locators_codegen.spec.js:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://www.bestbuy.com/top-deals?", waiting until "load"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e6]:
      - link "Skip to content" [ref=e7] [cursor=pointer]:
        - /url: "#headerskip"
      - link "Go to Product Search" [ref=e8] [cursor=pointer]:
        - /url: "#autocomplete-search-bar"
      - generic [ref=e10]:
        - link "best buy home" [ref=e12] [cursor=pointer]:
          - /url: https://www.bestbuy.com
          - img "best buy home" [ref=e13]
        - generic [ref=e22]:
          - textbox "What can we help you find? Suggestions appear below" [ref=e23]:
            - /placeholder: Search Best Buy
          - button "Submit search" [ref=e26] [cursor=pointer]
        - link "cart, 0 items" [ref=e32] [cursor=pointer]:
          - /url: /cart
      - navigation "utility" [ref=e38]:
        - generic [ref=e41]:
          - button "Shop" [ref=e42] [cursor=pointer]
          - button "Deals" [ref=e46] [cursor=pointer]
          - button "Support & Services" [ref=e50] [cursor=pointer]
          - button "Discover" [ref=e54] [cursor=pointer]
        - generic [ref=e59]:
          - link "Gift Ideas" [ref=e61] [cursor=pointer]:
            - /url: /site/electronics/gift-ideas/abcat0010000.c?id=abcat0010000
          - link "Cyber Monday Deals" [ref=e67] [cursor=pointer]:
            - /url: /cyber-monday
          - link "Deal of the Day" [ref=e69] [cursor=pointer]:
            - /url: /site/misc/deal-of-the-day/pcmcat248000050016.c?id=pcmcat248000050016
          - link "My Best Buy Memberships" [ref=e71] [cursor=pointer]:
            - /url: /site/electronics/best-buy-membership/pcmcat1679668833285.c?id=pcmcat1679668833285
          - link "Credit Cards" [ref=e73] [cursor=pointer]:
            - /url: /site/misc/financing-rewards/pcmcat102500050032.c?id=pcmcat102500050032
          - link "Gift Cards" [ref=e75] [cursor=pointer]:
            - /url: /site/electronics/gift-cards/cat09000.c?id=cat09000
          - link "Trade-In" [ref=e77] [cursor=pointer]:
            - /url: /site/best-buy-trade-in/trade-in-offers/pcmcat1774297472214.c?id=pcmcat1774297472214
          - link "Best Buy Business" [ref=e79] [cursor=pointer]:
            - /url: /site/electronics/bestbuy-business/pcmcat230900050001.c?id=pcmcat230900050001
          - link "Best Buy Gamers" [ref=e81] [cursor=pointer]:
            - /url: /gamers
    - region "skip target":
      - generic [ref=e82]: Main Content
  - main [ref=e83]:
    - heading "Top Deals" [level=1] [ref=e85]
    - generic [ref=e91]:
      - generic [ref=e92]:
        - generic [ref=e93]: Cyber Monday
        - heading "24-Hour Flash Sale" [level=2] [ref=e94]
        - generic [ref=e95]: Also, save up to 50% and 1-day-only Apple Doorbusters
        - generic [ref=e96]: Ends today
      - generic [ref=e97]:
        - link "Shop now" [ref=e98] [cursor=pointer]:
          - /url: /cyber-monday
        - paragraph [ref=e100]: Limited quantities. No rainchecks. Exclusions apply. See below for full details.
    - generic [ref=e104]:
      - button "previous" [ref=e106] [cursor=pointer]
      - list [ref=e111]:
        - listitem [aria-hidden] [ref=e112]:
          - link [ref=e114] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-apple-on-sale/pcmcat1688758488330.c?id=pcmcat1688758488330
            - paragraph [ref=e118]: Apple
        - listitem [aria-hidden] [ref=e119]:
          - link [ref=e121] [cursor=pointer]:
            - /url: /site/best-buy-membership/member-deals/pcmcat1679678876400.c?id=pcmcat1679678876400
            - paragraph [ref=e126]: Exclusive Member Deals
        - listitem [aria-hidden] [ref=e127]:
          - link [ref=e129] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-tv-home-theater-on-sale/pcmcat1690836748285.c?id=pcmcat1690836748285
            - paragraph [ref=e133]: TV & Home Theater
        - listitem [aria-hidden] [ref=e134]:
          - link [ref=e136] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-computers-tablets-on-sale/pcmcat1632941704767.c?id=pcmcat1632941704767
            - paragraph [ref=e140]: Computers & Tablets
        - listitem [aria-hidden] [ref=e141]:
          - link [ref=e143] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-video-games-on-sale/pcmcat1690896520374.c?id=pcmcat1690896520374
            - paragraph [ref=e147]: All Video Games
        - listitem [aria-hidden] [ref=e148]:
          - link [ref=e150] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-appliances-on-sale/pcmcat1637009144989.c?id=pcmcat1637009144989
            - paragraph [ref=e154]: Appliances
        - listitem [aria-hidden] [ref=e155]:
          - link [ref=e157] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/headphones-on-sale/pcmcat1720706915460.c?id=pcmcat1720706915460
            - paragraph [ref=e161]: Headphones
        - listitem [aria-hidden] [ref=e162]:
          - link [ref=e164] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-cameras-camcorders-drones-on-sale/pcmcat1690896703916.c?id=pcmcat1690896703916
            - paragraph [ref=e168]: Cameras, Camcorders & Drones
        - listitem [aria-hidden] [ref=e169]:
          - link [ref=e171] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-wearable-technology-on-sale/pcmcat1690897435393.c?id=pcmcat1690897435393
            - paragraph [ref=e175]: Wearable Technology
        - listitem [aria-hidden] [ref=e176]:
          - link [ref=e178] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-cell-phones-on-sale/pcmcat1690895861552.c?id=pcmcat1690895861552
            - paragraph [ref=e182]: Cell Phones
        - listitem [aria-hidden] [ref=e183]:
          - link [ref=e185] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-toys-games-crafts-on-sale/pcmcat1690897771006.c?id=pcmcat1690897771006
            - paragraph [ref=e189]: Toys, Games & Crafts
        - listitem [aria-hidden] [ref=e190]:
          - link [ref=e192] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/collectibles-memorabilia-on-sale/pcmcat1755032684116.c?id=pcmcat1755032684116
            - paragraph [ref=e196]: Collectibles & Memorabilia
        - listitem [aria-hidden] [ref=e197]:
          - link [ref=e199] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-home-furniture-office-on-sale/pcmcat1690896963820.c?id=pcmcat1690896963820
            - paragraph [ref=e203]: Home, Furniture & Office
        - listitem [aria-hidden] [ref=e204]:
          - link [ref=e206] [cursor=pointer]:
            - /url: /site/all-appliances-on-sale/small-kitchen-appliances-on-sale/pcmcat1637009319946.c?id=pcmcat1637009319946
            - paragraph [ref=e210]: Small Kitchen Appliances
        - listitem [aria-hidden] [ref=e211]:
          - link [ref=e213] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-smart-home-security-wi-fi-on-sale/pcmcat1508178961713.c?id=pcmcat1508178961713
            - paragraph [ref=e217]: Smart Home, Security & Wi-Fi
        - listitem [aria-hidden] [ref=e218]:
          - link [ref=e220] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-audio-on-sale/pcmcat1690896188531.c?id=pcmcat1690896188531
            - paragraph [ref=e224]: Home Audio & Speakers
        - listitem [aria-hidden] [ref=e225]:
          - link [ref=e227] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-outdoor-living-on-sale/pcmcat1690897999431.c?id=pcmcat1690897999431
            - paragraph [ref=e231]: Outdoor Living
        - listitem [aria-hidden] [ref=e232]:
          - link [ref=e234] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-car-electronics-on-sale/pcmcat1690897115106.c?id=pcmcat1690897115106
            - paragraph [ref=e238]: Car Electronics
        - listitem [aria-hidden] [ref=e239]:
          - link [ref=e241] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/fitness-sports-outdoor-on-sale/pcmcat1755013297396.c?id=pcmcat1755013297396
            - paragraph [ref=e245]: Fitness, Sports & Outdoor
        - listitem [aria-hidden] [ref=e246]:
          - link [ref=e248] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-electric-transportation-on-sale/pcmcat1685730627041.c?id=pcmcat1685730627041
            - paragraph [ref=e252]: Electric Transportation
        - listitem [aria-hidden] [ref=e253]:
          - link [ref=e255] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-health-wellness-on-sale/pcmcat1690897564372.c?id=pcmcat1690897564372
            - paragraph [ref=e259]: Health, Wellness & Personal Care
        - listitem [aria-hidden] [ref=e260]:
          - link [ref=e262] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/music-movie-tv-show-on-sale/pcmcat1754506119933.c?id=pcmcat1754506119933
            - paragraph [ref=e266]: Music, Movies & TV Shows
        - listitem [aria-hidden] [ref=e267]:
          - link [ref=e269] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/sports-fan-shop-on-sale/pcmcat1755105197432.c?id=pcmcat1755105197432
            - paragraph [ref=e273]: Sports Fan Shop
        - listitem [aria-hidden] [ref=e274]:
          - link [ref=e276] [cursor=pointer]:
            - /url: /site/electronics/outlet-refurbished-clearance/pcmcat142300050026.c?id=pcmcat142300050026
            - paragraph [ref=e280]: Outlet Deals
        - listitem [aria-hidden] [ref=e281]:
          - link [ref=e283] [cursor=pointer]:
            - /url: /site/all-electronics-on-sale/all-gift-cards-subscriptions-on-sale/pcmcat1778005301190.c?id=pcmcat1778005301190
            - paragraph [ref=e287]: Gift Cards & Subscriptions
        - listitem [aria-hidden] [ref=e288]:
          - link [ref=e290] [cursor=pointer]:
            - /url: /site/top-deals/all-electronics-on-sale/pcmcat1674241939957.c?id=pcmcat1674241939957
            - paragraph [ref=e294]: Shop All
      - button "next" [ref=e296] [cursor=pointer]
    - generic [ref=e301]:
      - generic [ref=e303]:
        - img "Credit cards" [ref=e304]
        - paragraph [ref=e305]: Plus and Total members earn 2% back in rewards
        - paragraph [ref=e306]: Offer ends 12/6/26. Exclusions, terms and conditions apply.
        - link "Learn more" [ref=e307] [cursor=pointer]:
          - /url: /site/clp-membership/member-rewards-offer/pcmcat1793895421830.c?id=pcmcat1793895421830
      - generic [ref=e309]:
        - img "Credit cards" [ref=e311]
        - generic [ref=e312]:
          - heading [level=2] [ref=e313]:
            - paragraph [ref=e314]: "Limited time:"
            - paragraph [ref=e315]: Up to 24 month financing or choose rewards
          - paragraph [ref=e316]: As a Plus or Total member, earn 7% in rewards when you shop with your Card and choose rewards.
          - paragraph [ref=e317]: Financing offer ends 12/25/26. Member rewards offer ends 12/6/26.
          - link "Learn more" [ref=e318] [cursor=pointer]:
            - /url: /site/misc/financing-rewards/pcmcat102500050032.c?id=pcmcat102500050032
    - generic [ref=e365]:
      - generic [ref=e367]:
        - heading [level=3] [ref=e368]:
          - generic [ref=e369]:
            - text: "Cyber Monday:"
            - strong
        - generic [ref=e371]:
          - text: Event ends 11/30/26 at 11:59 p.m. CT. Doorbusters end 11/29/26 at 11:59 p.m. CT. Limited quantities. No rainchecks. Offers subject to change. Prices valid during, but may start before and end after, the event.
          - link "See Holiday FAQs" [ref=e372] [cursor=pointer]:
            - /url: https://www.bestbuy.com/site/help-topics/best-buy-holiday-faqs/pcmcat748300621076.c?id=pcmcat748300621076
          - text: .
      - generic [ref=e375]:
        - heading "Top Deals details:" [level=3] [ref=e376]
        - generic [ref=e378]:
          - text: Prices and offers represent BestBuy.com pricing and are subject to change. Product quantities are limited. Rainchecks are not available. In-store pricing may vary.
          - link "Learn more about Top Deals" [ref=e379] [cursor=pointer]:
            - /url: /site/top-deals/terms-conditions-top-deals/pcmcat1563549567856.c?id=pcmcat1563549567856
          - text: .
    - generic [ref=e381]:
      - heading "Scoring top deals and saving big with Best Buy" [level=2] [ref=e384]
      - generic [ref=e385]:
        - generic [ref=e386]:
          - heading [level=3] [ref=e387]:
            - strong [ref=e389]: Why pay more when the best deals are here?
          - generic [ref=e391]:
            - paragraph [ref=e392]: Shopping smart starts with knowing where savings live, and Best Buy top deals bring together standout pricing across categories people rely on every day. From the best deals in electronics to limited-time bundles, it becomes easier to upgrade without overspending, whether you are planning a full refresh or just adding one key item.
            - paragraph [ref=e393]:
              - text: Finding value also means exploring variety, including the best
              - link "cell phone deals" [ref=e394] [cursor=pointer]:
                - /url: https://www.bestbuy.com/site/all-electronics-on-sale/all-cell-phones-on-sale/pcmcat1690895861552.c?id=pcmcat1690895861552
              - text: ", best computer deals and even unexpected savings across"
              - link "outdoor living" [ref=e395] [cursor=pointer]:
                - /url: https://www.bestbuy.com/site/all-electronics-on-sale/all-outdoor-living-on-sale/pcmcat1690897999431.c?id=pcmcat1690897999431
              - text: selections. Instead of hopping between retailers, you can compare options in one place, making it simpler to spot worthwhile price drops and special offers that align with your needs.
            - paragraph [ref=e396]:
              - text: For home setups, savings extend beyond gadgets into essentials like
              - link "home, furniture and office" [ref=e397] [cursor=pointer]:
                - /url: https://www.bestbuy.com/site/all-electronics-on-sale/all-home-furniture-office-on-sale/pcmcat1690896963820.c?id=pcmcat1690896963820
              - text: upgrades and even
              - link "TV and home theater" [ref=e398] [cursor=pointer]:
                - /url: https://www.bestbuy.com/site/all-electronics-on-sale/all-tv-home-theater-on-sale/pcmcat1690836748285.c?id=pcmcat1690836748285
              - text: packages. With options that balance quality and price, you can invest in comfort, productivity and entertainment without stretching your budget more than necessary.
        - generic [ref=e399]:
          - heading [level=3] [ref=e400]:
            - strong [ref=e402]: Getting the most from the top deals at Best Buy
          - generic [ref=e404]:
            - paragraph [ref=e405]:
              - text: Taking full advantage of these offers means looking beyond headline discounts and exploring categories like
              - link "computer and tablet deals" [ref=e406] [cursor=pointer]:
                - /url: https://www.bestbuy.com/site/all-electronics-on-sale/all-computers-tablets-on-sale/pcmcat1632941704767.c?id=pcmcat1632941704767
              - text: ", where performance and price intersect. It is also worth looking into the"
              - link "best deals on open-box items" [ref=e407] [cursor=pointer]:
                - /url: https://www.bestbuy.com/discover-learn/the-best-deals-on-open-box-items-at-best-buy/pcmcat1742219922111
              - text: ", which often deliver like-new quality at a noticeably reduced cost."
            - paragraph [ref=e408]:
              - text: When it comes to exploring top deals, it helps to stay focused on priority upgrades, whether that means scoring top furniture deals for a workspace refresh or browsing the best deals in appliances for a kitchen update. From everyday essentials to
              - link "major appliances" [ref=e409] [cursor=pointer]:
                - /url: https://www.bestbuy.com/site/all-appliances-on-sale/major-appliances-on-sale/pcmcat1637009256299.c?id=pcmcat1637009256299
              - text: ", consistent deal tracking can lead to significant savings over time."
            - paragraph [ref=e410]:
              - text: For entertainment and innovation, savings span from
              - link "video games" [ref=e411] [cursor=pointer]:
                - /url: https://www.bestbuy.com/site/all-electronics-on-sale/all-video-games-on-sale/pcmcat1690896520374.c?id=pcmcat1690896520374
              - text: to
              - link "home audio" [ref=e412] [cursor=pointer]:
                - /url: https://www.bestbuy.com/site/all-electronics-on-sale/all-audio-on-sale/pcmcat1690896188531.c?id=pcmcat1690896188531
              - text: setups and even newer categories like
              - link "electric transportation" [ref=e413] [cursor=pointer]:
                - /url: https://www.bestbuy.com/site/all-electronics-on-sale/all-electric-transportation-on-sale/pcmcat1685730627041.c?id=pcmcat1685730627041
              - text: . If you’re interested in
              - link "finding the best iPhone deals" [ref=e414] [cursor=pointer]:
                - /url: https://www.bestbuy.com/discover-learn/how-to-find-the-best-iphone-deals/pcmcat1634846395135
              - text: or upgrading multiple devices, you can plan purchases around promotions, ensuring each dollar goes further while still getting the features you want.
  - contentinfo [ref=e419]:
    - list [ref=e420]:
      - listitem [ref=e421]:
        - link [ref=e423] [cursor=pointer]:
          - /url: /support
          - strong [ref=e424]: Visit our Support Center
      - listitem [ref=e425]:
        - link [ref=e427] [cursor=pointer]:
          - /url: /profile/ss/orderlookup
          - strong [ref=e428]: Check your Order Status
      - listitem [ref=e429]:
        - link [ref=e431] [cursor=pointer]:
          - /url: /site/help-topics/shipping-delivery-store-pickup/pcmcat316000050003.c?id=pcmcat316000050003
          - strong [ref=e432]: Shipping, Delivery & Store Pickup
      - listitem [ref=e433]:
        - link [ref=e435] [cursor=pointer]:
          - /url: /site/help-topics/return-exchange-policy/pcmcat260800050014.c?id=pcmcat260800050014
          - strong [ref=e436]: Returns & Exchanges
      - listitem [ref=e437]:
        - link [ref=e439] [cursor=pointer]:
          - /url: /site/help-topics/price-match-guarantee/pcmcat290300050002.c?id=pcmcat290300050002
          - strong [ref=e440]: Price Match Guarantee
    - generic [ref=e441]:
      - generic [ref=e442]:
        - generic [ref=e443]:
          - heading "Order & Purchases" [level=2] [ref=e444]
          - list [ref=e445]:
            - listitem [ref=e446]:
              - link "Check Order Status" [ref=e447] [cursor=pointer]:
                - /url: /profile/ss/orderlookup
            - listitem [ref=e448]:
              - link "Shipping, Delivery & Pickup" [ref=e449] [cursor=pointer]:
                - /url: /site/help-topics/shipping-delivery-store-pickup/pcmcat316000050003.c?id=pcmcat316000050003
            - listitem [ref=e450]:
              - link "Returns & Exchanges" [ref=e451] [cursor=pointer]:
                - /url: /site/help-topics/return-exchange-policy/pcmcat260800050014.c?id=pcmcat260800050014
            - listitem [ref=e452]:
              - link "Price Match Guarantee" [ref=e453] [cursor=pointer]:
                - /url: /site/help-topics/price-match-guarantee/pcmcat290300050002.c?id=pcmcat290300050002
            - listitem [ref=e454]:
              - link "Product Recalls" [ref=e455] [cursor=pointer]:
                - /url: /site/help-topics/product-recalls/pcmcat114800050015.c?id=pcmcat114800050015
            - listitem [ref=e456]:
              - link "Trade-In Program" [ref=e457] [cursor=pointer]:
                - /url: https://www.bestbuy.com/trade-in
            - listitem [ref=e458]:
              - link "Gift Cards" [ref=e459] [cursor=pointer]:
                - /url: /site/electronics/gift-cards/cat09000.c?id=cat09000
        - generic [ref=e460]:
          - heading "Payment Options" [level=2] [ref=e461]
          - list [ref=e462]:
            - listitem [ref=e463]:
              - link "My Best Buy® Credit Card" [ref=e464] [cursor=pointer]:
                - /url: /site/misc/financing-rewards/pcmcat102500050032.c?id=pcmcat102500050032
            - listitem [ref=e465]:
              - link "Pay Your Bill at Citibank" [ref=e466] [cursor=pointer]:
                - /url: /identity/sso/signin?contextId=sso-visa&processIndicator=dashboard&source=fT4TCYlhM%2FBHt4GYEIyTpUXh8eOIYXDjvQ8brdIq%2BgjFKp0ZC2Aq%2BH81O%2Futk9NoztIKhuI3FqmuRt1rZid1%2Bw%3D%3D
            - listitem [ref=e467]:
              - link "Lease to Own" [ref=e468] [cursor=pointer]:
                - /url: /site/financing-rewards/progressive-leasing/pcmcat1535574988808.c?id=pcmcat1535574988808
            - listitem [ref=e469]:
              - link "Buy Now, Pay Later" [ref=e470] [cursor=pointer]:
                - /url: /site/financing-rewards/zip/pcmcat1727878406362.c?id=pcmcat1727878406362
            - listitem [ref=e471]:
              - link "Best Buy Business Financing" [ref=e472] [cursor=pointer]:
                - /url: /site/bestbuy-business/best-buy-business-financing/pcmcat1556029048796.c?id=pcmcat1556029048796
        - generic [ref=e473]:
          - heading "Support & Services" [level=2] [ref=e474]
          - list [ref=e475]:
            - listitem [ref=e476]:
              - link "Visit our Support Center" [ref=e477] [cursor=pointer]:
                - /url: /support
            - listitem [ref=e478]:
              - link "Schedule a Service" [ref=e479] [cursor=pointer]:
                - /url: /services/triage/home
            - listitem [ref=e480]:
              - link "Manage an Appointment" [ref=e481] [cursor=pointer]:
                - /url: /dossier/service/appointmentfinder
            - listitem [ref=e482]:
              - link "Protection & Support Plans" [ref=e483] [cursor=pointer]:
                - /url: /site/electronics/services/pcmcat1528819595254.c?id=pcmcat1528819595254
            - listitem [ref=e484]:
              - link "Haul Away & Recycling" [ref=e485] [cursor=pointer]:
                - /url: /site/services/recycling/pcmcat149900050025.c?id=pcmcat149900050025
            - listitem [ref=e486]:
              - link "Contact Us" [ref=e487] [cursor=pointer]:
                - /url: /contact-us
        - generic [ref=e488]:
          - heading "Rewards & Membership" [level=2] [ref=e489]
          - list [ref=e490]:
            - listitem [ref=e491]:
              - link "My Best Buy Memberships" [ref=e492] [cursor=pointer]:
                - /url: /site/electronics/best-buy-membership/pcmcat1679668833285.c?id=pcmcat1679668833285
            - listitem [ref=e493]:
              - link "View Points & Certificates" [ref=e494] [cursor=pointer]:
                - /url: /profile/c/rwz/overview
            - listitem [ref=e495]:
              - link "Member Offers" [ref=e496] [cursor=pointer]:
                - /url: /loyalty/catalog
        - generic [ref=e497]:
          - heading "Partnerships" [level=2] [ref=e498]
          - list [ref=e499]:
            - listitem [ref=e500]:
              - link "Sell on Best Buy Marketplace" [ref=e501] [cursor=pointer]:
                - /url: /site/electronics/marketplace/pcmcat248200050007.c?id=pcmcat248200050007
            - listitem [ref=e502]:
              - link "Advertise with Us" [ref=e503] [cursor=pointer]:
                - /url: https://www.bestbuyads.com/
            - listitem [ref=e504]:
              - 'link "Affiliates: Creators & Publishers" [ref=e505] [cursor=pointer]':
                - /url: /site/misc/best-buy-affiliate-program/pcmcat198500050002.c?id=pcmcat198500050002
            - listitem [ref=e506]:
              - link "Best Buy Health" [ref=e507] [cursor=pointer]:
                - /url: https://healthcare.bestbuy.com/?ref=bestbuy-site&loc=footer
            - listitem [ref=e508]:
              - link "Best Buy Education" [ref=e509] [cursor=pointer]:
                - /url: /site/bestbuy-business/bestbuy-education/pcmcat356600050000.c?id=pcmcat356600050000
            - listitem [ref=e510]:
              - link "Best Buy Business" [ref=e511] [cursor=pointer]:
                - /url: /site/electronics/bestbuy-business/pcmcat230900050001.c?id=pcmcat230900050001
            - listitem [ref=e512]:
              - link "Partner+" [ref=e513] [cursor=pointer]:
                - /url: /site/clp-bbfb/partner-plus/pcmcat1715699845027.c?id=pcmcat1715699845027
        - generic [ref=e514]:
          - heading "About Best Buy" [level=2] [ref=e515]
          - list [ref=e516]:
            - listitem [ref=e517]:
              - link "Corporate Information" [ref=e518] [cursor=pointer]:
                - /url: https://corporate.bestbuy.com/
            - listitem [ref=e519]:
              - link "Careers" [ref=e520] [cursor=pointer]:
                - /url: https://jobs.bestbuy.com/bby
            - listitem [ref=e521]:
              - link "Corporate Responsibility" [ref=e522] [cursor=pointer]:
                - /url: https://corporate.bestbuy.com/our-goals/
            - listitem [ref=e523]:
              - link "Sustainability" [ref=e524] [cursor=pointer]:
                - /url: https://corporate.bestbuy.com/sustainability/
      - generic [ref=e525]:
        - link "Sign in or Create Account" [ref=e526] [cursor=pointer]:
          - /url: /identity/global/signin
        - separator [aria-hidden] [ref=e527]
        - generic [ref=e528]:
          - heading "Get the latest deals and more." [level=2] [ref=e529]
          - generic [ref=e530]:
            - generic [ref=e531]:
              - generic [ref=e532] [cursor=pointer]: Email Address
              - textbox "Email Address" [ref=e533]:
                - /placeholder: Enter email address
            - button "Sign Up" [ref=e534] [cursor=pointer]
        - separator [aria-hidden] [ref=e535]
        - generic [ref=e539]:
          - generic [ref=e540]: Best Buy app
          - link "Learn more about Best Buy App" [ref=e541] [cursor=pointer]:
            - /url: /site/misc/mobile-app/pcmcat208500050016.c?id=pcmcat208500050016
            - text: Learn more ›
        - separator [aria-hidden] [ref=e542]
        - generic [ref=e543]:
          - link "Share on YouTube" [ref=e544] [cursor=pointer]:
            - /url: https://www.youtube.com/user/bestbuy
            - img "Share on YouTube" [ref=e545]
          - link "Share on Instagram" [ref=e546] [cursor=pointer]:
            - /url: https://instagram.com/bestbuy
            - img "Share on Instagram" [ref=e547]
          - link "Share on TikTok" [ref=e548] [cursor=pointer]:
            - /url: https://www.tiktok.com/@bestbuy?lang=en
            - img "Share on TikTok" [ref=e549]
          - link "Share on Facebook" [ref=e550] [cursor=pointer]:
            - /url: https://www.facebook.com/bestbuy
            - img "Share on Facebook" [ref=e551]
          - link "Share on Pinterest" [ref=e552] [cursor=pointer]:
            - /url: https://www.pinterest.com/bestbuy/
            - img "Share on Pinterest" [ref=e553]
          - link "Share on X" [ref=e554] [cursor=pointer]:
            - /url: https://www.x.com/BestBuy
            - img "Share on X" [ref=e555]
        - separator [aria-hidden] [ref=e556]
    - generic [ref=e557]:
      - generic [ref=e559]:
        - button "Mobile Site" [ref=e560] [cursor=pointer]
        - link "Best Buy Canada" [ref=e562] [cursor=pointer]:
          - /url: https://www.bestbuy.ca/
      - separator [aria-hidden] [ref=e563]
      - generic [ref=e564]:
        - link "Accessibility" [ref=e565] [cursor=pointer]:
          - /url: /site/help-topics/accessibility/pcmcat1496336482680.c?id=pcmcat1496336482680
        - link "Terms & Conditions" [ref=e566] [cursor=pointer]:
          - /url: /site/help-topics/terms-and-conditions/pcmcat204400050067.c?id=pcmcat204400050067
        - link "Privacy" [ref=e567] [cursor=pointer]:
          - /url: /site/help-topics/privacy-policy/pcmcat204400050062.c?id=pcmcat204400050062
        - link "Interest-Based Ads" [ref=e568] [cursor=pointer]:
          - /url: /site/privacy-policy/interest-based-ads/pcmcat204400050066.c?id=pcmcat204400050066
        - link "State Privacy Rights" [ref=e569] [cursor=pointer]:
          - /url: /site/privacy-policy/state-privacy-rights/pcmcat204400050063.c?id=pcmcat204400050063
        - link "Health Data Privacy" [ref=e570] [cursor=pointer]:
          - /url: /site/privacy-policy/health-data-privacy/pcmcat1709131468002.c?id=pcmcat1709131468002
        - link "Do Not Sell/Share My Personal Information" [ref=e571] [cursor=pointer]:
          - /url: /sentry/landing?type=ca_donotsell
        - link "Limit Use of My Sensitive Personal Information" [ref=e572] [cursor=pointer]:
          - /url: /sentry/landing?type=optout
        - link "Targeted Advertising Opt Out" [ref=e573] [cursor=pointer]:
          - /url: /sentry/landing?type=donottarget
        - link "CA Supply Chain Transparency Act" [ref=e574] [cursor=pointer]:
          - /url: /site/help-topics/ca-transparency-act/pcmcat263000050003.c?id=pcmcat263000050003
      - generic [ref=e575]: In-store pricing may vary. Prices and offers are subject to change. © 2026 Best Buy. All rights reserved. BEST BUY, the BEST BUY logo, the tag design, and MY BEST BUY are trademarks of Best Buy and its affiliated companies.
```

# Test source

```ts
  1  | const { test, expect } = require ('@playwright/test');
  2  | 
  3  | test('Test Best Buy ecommerce', async ({ page }) => {
> 4  |   await page.goto('https://www.bestbuy.com/top-deals?');
     |              ^ Error: page.goto: Test timeout of 30000ms exceeded.
  5  |   await page.getByRole('link', { name: 'TV & Home Theater TV & Home' }).click();
  6  |   await page.goto('https://www.bestbuy.com/site/all-electronics-on-sale/all-tv-home-theater-on-sale/pcmcat1690836748285.c?id=pcmcat1690836748285');
  7  |   await page.getByRole('link', { name: 'TVs TVs' }).click();
  8  |   await page.getByTestId('plp-add-to-cart-6673078').click();
  9  |   await page.getByRole('link', { name: 'cart, 0 items' }).click();
  10 |   await expect(page.getByText("Roku - 50 Class Select Series 4K QLED Smart RokuTV (2026)")).isVisible();
  11 |   await page.getByTestId('checkout__btn').click();
  12 |   await page.getByRole('button', { name: 'Continue as Guest' }).click();
  13 |   await page.getByRole('textbox', { name: 'Email address' }).click();
  14 |   await page.getByRole('textbox', { name: 'Email address' }).fill('7634223777');
  15 |   await page.locator('div').filter({ hasText: /^Email address$/ }).click();
  16 |   await page.getByRole('textbox', { name: 'Email address' }).fill('test123@bestbuy.com');
  17 |   await page.getByRole('textbox', { name: 'Phone number' }).fill('763-422-3777');
  18 |   await page.getByRole('button', { name: 'Continue' }).click();
  19 |   await page.getByRole('textbox', { name: 'First name' }).fill('Dan');
  20 |   await page.getByRole('textbox', { name: 'Last name' }).fill('John');
  21 |   await page.getByRole('textbox', { name: 'Address' }).fill('7601 Penn Ave S');
  22 |   await page.getByRole('button', { name: 'Penn Ave S Minneapolis, MN 55423' }).click();
  23 |   await page.getByRole('button', { name: 'Continue' }).click();
  24 | });
```
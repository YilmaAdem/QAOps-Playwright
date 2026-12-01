# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\test_locators_codegen.spec.js >> Test Best Buy ecommerce
- Location: tests\UI\test_locators_codegen.spec.js:3:1

# Error details

```
Test timeout of 120000ms exceeded.
```

```
Error: page.waitForLoadState: Test timeout of 120000ms exceeded.
=========================== logs ===========================
  "domcontentloaded" event fired
  "load" event fired
============================================================
```

# Page snapshot

```yaml
- generic [active] [ref=f9e1]:
  - generic [ref=f9e2]:
    - generic [ref=f9e4]:
      - paragraph [ref=f9e5]:
        - generic [ref=f9e6]:
          - text: Cyber Monday 24-Hour Flash Sale
          - link "Shop now" [ref=f9e8] [cursor=pointer]:
            - /url: /cyber-monday
      - banner [ref=f9e11]:
        - link "Skip to content" [ref=f9e12] [cursor=pointer]:
          - /url: "#headerskip"
        - link "Go to Product Search" [ref=f9e13] [cursor=pointer]:
          - /url: "#autocomplete-search-bar"
        - 'button "Open survey: Assistive Survey" [ref=f9e14] [cursor=pointer]': Assistive Survey
        - generic [ref=f9e16]:
          - link "best buy home" [ref=f9e18] [cursor=pointer]:
            - /url: https://www.bestbuy.com
            - img "best buy home" [ref=f9e19]
          - generic [ref=f9e28]:
            - textbox "What can we help you find? Suggestions appear below" [ref=f9e29]:
              - /placeholder: Search Best Buy
            - button "Submit search" [ref=f9e32] [cursor=pointer]
          - button "Your store Find a store" [ref=f9e37] [cursor=pointer]:
            - generic [ref=f9e42]:
              - generic [ref=f9e43]: Your store
              - generic [ref=f9e44]: Find a store
          - button "Account Sign in" [ref=f9e49] [cursor=pointer]:
            - generic [ref=f9e53]:
              - generic [ref=f9e54]: Account
              - generic [ref=f9e55]: Sign in
          - link "cart, 0 items" [ref=f9e60] [cursor=pointer]:
            - /url: /cart
        - navigation "utility" [ref=f9e66]:
          - generic [ref=f9e69]:
            - button "Shop" [ref=f9e70] [cursor=pointer]
            - button "Deals" [ref=f9e76] [cursor=pointer]
            - button "Support & Services" [ref=f9e82] [cursor=pointer]
            - button "Discover" [ref=f9e88] [cursor=pointer]
          - generic [ref=f9e95]:
            - link "Gift Ideas" [ref=f9e97] [cursor=pointer]:
              - /url: /site/electronics/gift-ideas/abcat0010000.c?id=abcat0010000
            - link "Cyber Monday Deals" [ref=f9e103] [cursor=pointer]:
              - /url: /cyber-monday
            - link "Deal of the Day" [ref=f9e105] [cursor=pointer]:
              - /url: /site/misc/deal-of-the-day/pcmcat248000050016.c?id=pcmcat248000050016
            - link:
              - /url: /site/electronics/best-buy-membership/pcmcat1679668833285.c?id=pcmcat1679668833285
              - text: My Best Buy Memberships
            - link:
              - /url: /site/misc/financing-rewards/pcmcat102500050032.c?id=pcmcat102500050032
              - text: Credit Cards
            - link:
              - /url: /site/electronics/gift-cards/cat09000.c?id=cat09000
              - text: Gift Cards
            - link:
              - /url: /site/best-buy-trade-in/trade-in-offers/pcmcat1774297472214.c?id=pcmcat1774297472214
              - text: Trade-In
            - link:
              - /url: /site/electronics/bestbuy-business/pcmcat230900050001.c?id=pcmcat230900050001
              - text: Best Buy Business
            - link:
              - /url: /gamers
              - text: Best Buy Gamers
            - button "More" [ref=f9e108] [cursor=pointer]
      - region "skip target":
        - generic [ref=f9e112]: Main Content
    - main [ref=f9e114]:
      - heading "TV & Home Theater Deals" [level=1] [ref=f9e115]
      - region "Best Buy Promotion" [ref=f9e121]:
        - iframe [ref=f9e125]:
          - generic:
            - link [ref=f48e2] [cursor=pointer]:
              - /url: https://googleads.g.doubleclick.net/pcs/click?xai=AKAOjsvw0Jmsvizqcu4GCXp6vmoHnR2u_bnRH0bUamdhjOYAktzDsL7g1RR63s43-eqIr_3nmXNh9E_UZfivB0x14PutGZXb1c9zw-UHANCnGo0PVHrSBebir306ZBLIWyPIs8FpnDn315U7KnyzjCes5h_6F3GFtouRvqduocDl1EyYKaTYFqZ4bTaBUas__QfLjg82y3VL3MsrA0X3dNGfHJcrluAlN86LL5DkFjgg376imxIbIZzoGkKz_15giWpUopetSnBuXXMI364I0kHq1duAL97gV9zQ0GC6lg2RgYR3FC1HHD598RFZ1YYMPXYAgOH2FeqIBPTGpXHw_Ebtm5nsRNDxp0hpYQteOWMS_iOtp2nzzE2pj6tVsmgkbOOvev-PhcsQF5IhE6aL8aGJfeWWYh-OoO9L54PG7lTKz9XLoSepQzyk9PMtEvg4vxVnZZJzUqaBORSHnhwbnsRLM532UU9HU5G5UPOcCQ&sai=AMfl-YTC9C1ZJwMsSBkxPIi-Ote5h8ZLj75FmENwshgsVE5qqf23pWb7r5scSIe4__PNYDweQ-vIii3h22S0lIJzy6rlW19jQIsXSLL_K61vjiyn3NcBX7NX8glKRq8B3Th_HALyuDe7k41HmqC-m-Tf-_jJvbfLcJVggQkPF3vVNli1ucioa27PUENbgotrf8ALQDQM_hMXiNDLX1eescA3hstDElqS0VHnaro4oFrArcgE9UrOZdmUdNZs26HMUdm8CZxNwqDVIjoJ-f2ug9gdvCPKqmLaO68YCxTuVTaX3B3AIQtatLt2kwjG-2djRqeuLgHlD_tQ9yQxfY8JNGBLwrTAvQd-tHFHQItlI3g3jTy6cydZugjcABe9KG1eUI7fhdCj2LjYxbc6ktu-BtbvPABtzwDwLwvmIMdq58-hy7XX_Hc&sig=Cg0ArKJSzCN2PIfidEH2&fbs_aeid=%5Bgw_fbsaeid%5D&adurl=https://www.bestbuy.com/site/searchpage.jsp%3Fid%3Dpcat17071%26qp%3Dbbyonly_facet%253DSold%2B%2526%2Bshipped%2Bby%257EBest%2BBuy%255Ebrand_facet%253DBrand%257ELG%255Econdition_facet%253DCondition%257ENew%255Everticalresolution_facet%253DResolution%257E4K%2B%25282160p%2529%255Ecurrentoffers_facet%253DCurrent%2BDeals%257EOn%2BSale%26st%3Dtv
            - iframe
      - generic [ref=f9e126]:
        - generic [ref=f9e129]:
          - generic [ref=f9e130]:
            - link "Best Buy" [ref=f9e131] [cursor=pointer]:
              - /url: https://www.bestbuy.com/
            - paragraph [ref=f9e132]: /
          - generic [ref=f9e133]:
            - link "Best Buy Top Deals" [ref=f9e134] [cursor=pointer]:
              - /url: https://www.bestbuy.com/site/electronics/top-deals/pcmcat1720730285046.c?id=pcmcat1720730285046
            - paragraph [ref=f9e135]: /
          - generic [ref=f9e136]:
            - link "All Electronics Deals" [ref=f9e137] [cursor=pointer]:
              - /url: https://www.bestbuy.com/site/top-deals/all-electronics-on-sale/pcmcat1674241939957.c?id=pcmcat1674241939957
            - paragraph [ref=f9e138]: /
          - generic [ref=f9e139]: TV & Home Theater Deals
        - heading "TV & Home Theater Deals (4052)" [level=2] [ref=f9e143]:
          - text: TV & Home Theater Deals
          - generic [ref=f9e144]: (4052)
        - generic [ref=f9e145]:
          - generic [ref=f9e148]:
            - button "previous" [disabled] [ref=f9e150]
            - list [ref=f9e155]:
              - listitem [ref=f9e156]:
                - link [ref=f9e158] [cursor=pointer]:
                  - /url: /site/all-tv-home-theater-on-sale/tvs-on-sale/pcmcat1720647543741.c?id=pcmcat1720647543741
                  - img "TVs" [ref=f9e160]
                  - paragraph [ref=f9e162]: TVs
              - listitem [ref=f9e163]:
                - link [ref=f9e165] [cursor=pointer]:
                  - /url: /site/all-tv-home-theater-on-sale/projectors-screens-on-sale/pcmcat1720647783271.c?id=pcmcat1720647783271
                  - img "Projectors & Screens" [ref=f9e167]
                  - paragraph [ref=f9e169]: Projectors & Screens
              - listitem [ref=f9e170]:
                - link [ref=f9e172] [cursor=pointer]:
                  - /url: /site/all-tv-home-theater-on-sale/sound-bars-on-sale/pcmcat1720704120164.c?id=pcmcat1720704120164
                  - img "Sound Bars" [ref=f9e174]
                  - paragraph [ref=f9e176]: Sound Bars
              - listitem [ref=f9e177]:
                - link [ref=f9e179] [cursor=pointer]:
                  - /url: /site/all-tv-home-theater-on-sale/blu-ray-dvd-players-on-sale/pcmcat1777905480073.c?id=pcmcat1777905480073
                  - img "Blu-ray & DVD Players" [ref=f9e181]
                  - paragraph [ref=f9e183]: Blu-ray & DVD Players
              - listitem [ref=f9e184]:
                - link [ref=f9e186] [cursor=pointer]:
                  - /url: /site/all-tv-home-theater-on-sale/premium-tv-home-theater-on-sale/pcmcat1720704418035.c?id=pcmcat1720704418035
                  - img "Premium TV & Home Theater" [ref=f9e188]
                  - paragraph [ref=f9e190]: Premium TV & Home Theater
              - listitem [ref=f9e191]:
                - link [ref=f9e193] [cursor=pointer]:
                  - /url: /site/all-tv-home-theater-on-sale/tv-home-theater-accessories-on-sale/pcmcat1720704315842.c?id=pcmcat1720704315842
                  - img "TV & Home Theater Accessories" [ref=f9e195]
                  - paragraph [ref=f9e197]: TV & Home Theater Accessories
              - listitem [aria-hidden] [ref=f9e198]:
                - link [ref=f9e200] [cursor=pointer]:
                  - /url: /site/all-tv-home-theater-on-sale/streaming-media-players-on-sale/pcmcat1720704210294.c?id=pcmcat1720704210294
                  - paragraph [ref=f9e204]: Streaming Devices
            - button "next" [ref=f9e206] [cursor=pointer]
          - generic [ref=f9e208]:
            - heading "Don’t-miss deals on TVs" [level=3] [ref=f9e216]
            - generic [ref=f9e221]:
              - generic [ref=f9e222]:
                - generic [ref=f9e224]:
                  - generic [ref=f9e225]:
                    - generic [ref=f9e226]:
                      - text: Save up to
                      - strong [ref=f9e227]: 50%
                    - generic [ref=f9e229]: Save up to 50% on select 65" class or larger TVs
                    - link [ref=f9e232] [cursor=pointer]:
                      - /url: /site/promo/select-tv-savings
                      - button "Shop now" [ref=f9e233]
                  - button "View disclaimer" [ref=f9e237] [cursor=pointer]
                - generic [ref=f9e243]:
                  - generic [ref=f9e244]:
                    - generic [ref=f9e245]:
                      - strong [ref=f9e246]: Free
                      - text: Party speaker
                    - generic [ref=f9e248]: Save up to 50% on select Hisense mini-LED TVs and get a free party speakerThe speaker has a $399.99 value.
                    - link [ref=f9e252] [cursor=pointer]:
                      - /url: /site/promo/free-party-speaker-with-select-tvs-offer
                      - button "Shop now" [ref=f9e253]
                  - button "View disclaimer" [ref=f9e257] [cursor=pointer]
                - generic [ref=f9e263]:
                  - generic [ref=f9e264]:
                    - generic [ref=f9e265]:
                      - strong [ref=f9e266]: Save 50%
                      - text: And free $50 e-gift card
                    - generic [ref=f9e268]: $599.99 for LG 48" class B6 Series OLED TV after 50% savings, and free $50 Best Buy e-Gift Card
                    - link [ref=f9e271] [cursor=pointer]:
                      - /url: /site/promo/free-50-gc-with-lg48b6-offer
                      - button "Shop now" [ref=f9e272]
                  - button "View disclaimer" [ref=f9e276] [cursor=pointer]
                - generic [ref=f9e283]:
                  - generic [ref=f9e284]:
                    - text: Under
                    - strong [ref=f9e285]: $500
                  - generic [ref=f9e287]: TVs under $500 after savings
                  - link [ref=f9e290] [cursor=pointer]:
                    - /url: /site/searchpage.jsp?browsedCategory=pcmcat1539183860210&id=pcat17071&qp=currentoffers_facet%3DCurrent+Deals~On+Sale%5Esoldby_facet%3DFeatures~Best+Buy&st=pcmcat1539183860210_categoryid%24abcat0101001
                    - button "Shop now" [ref=f9e291]
              - generic [ref=f9e295]:
                - button "previous" [disabled] [ref=f9e297]
                - list [ref=f9e302]:
                  - listitem [ref=f9e303]:
                    - generic [ref=f9e305]:
                      - generic [ref=f9e306]: 48% off
                      - link "LG - 65\" Class C6 OLED evo AI 4K Smart webOS TV with Perfect Black, Perfect Color and Brightness Booster (2026)" [ref=f9e321] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/lg-65-class-c6-oled-evo-ai-4k-smart-webos-tv-with-perfect-black-perfect-color-and-brightness-booster-2026/JJ8VPZKZ8H/sku/6673112
                        - img "LG OLED evo AI Perfect Black Perfect Color" [ref=f9e322]
                      - generic [ref=f9e323]:
                        - link "LG - 65\" Class C6 OLED evo AI 4K Smart webOS TV with Perfect Black, Perfect Color and Brightness Booster (2026)" [ref=f9e325] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/lg-65-class-c6-oled-evo-ai-4k-smart-webos-tv-with-perfect-black-perfect-color-and-brightness-booster-2026/JJ8VPZKZ8H/sku/6673112
                        - button "Unavailable" [disabled] [ref=f9e332]
                  - listitem [ref=f9e335]:
                    - generic [ref=f9e337]:
                      - generic [ref=f9e338]: 33% off
                      - link "Samsung - 75\" Class U7900 Series UHD 4K Smart Tizen TV" [ref=f9e353] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/samsung-75-class-u7900-series-uhd-4k-smart-tizen-tv/JJGRF3V3L2/sku/6688397
                        - img "SAMSUNG Crystal UHD" [ref=f9e354]
                      - generic [ref=f9e355]:
                        - link "Samsung - 75\" Class U7900 Series UHD 4K Smart Tizen TV" [ref=f9e357] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/samsung-75-class-u7900-series-uhd-4k-smart-tizen-tv/JJGRF3V3L2/sku/6688397
                        - button "Unavailable" [disabled] [ref=f9e364]
                  - listitem [ref=f9e367]:
                    - generic [ref=f9e369]:
                      - generic [ref=f9e370]: 51% off
                      - link "Insignia™ - 55\" Class F50 Series LED 4K UHD Smart Fire TV" [ref=f9e385] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/insignia-55-class-f50-series-led-4k-uhd-smart-fire-tv/J2FPJKSV76/sku/6607832
                        - img "INSIGNIA™ Fire TV 4K Ultra High Definition" [ref=f9e386]
                      - generic [ref=f9e387]:
                        - link "Insignia™ - 55\" Class F50 Series LED 4K UHD Smart Fire TV" [ref=f9e389] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/insignia-55-class-f50-series-led-4k-uhd-smart-fire-tv/J2FPJKSV76/sku/6607832
                        - button "Unavailable" [disabled] [ref=f9e396]
                  - listitem [ref=f9e399]:
                    - generic [ref=f9e401]:
                      - generic [ref=f9e402]: 43% off
                      - link "Samsung - 65” Class LS03FA The Frame Series QLED 4K UHD Art Mode SamsungVision AI Smart TV w/ Wall Mount (2025)" [ref=f9e417] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/samsung-65-class-ls03fa-the-frame-series-qled-4k-uhd-art-mode-samsungvision-ai-smart-tv-w-wall-mount-2025/J3ZYGXCV3T/sku/6622819
                        - img "SAMSUNG The Frame" [ref=f9e418]
                      - generic [ref=f9e419]:
                        - link "Samsung - 65” Class LS03FA The Frame Series QLED 4K UHD Art Mode SamsungVision AI Smart TV w/ Wall Mount (2025)" [ref=f9e421] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/samsung-65-class-ls03fa-the-frame-series-qled-4k-uhd-art-mode-samsungvision-ai-smart-tv-w-wall-mount-2025/J3ZYGXCV3T/sku/6622819
                        - button "Unavailable" [disabled] [ref=f9e428]
                  - listitem [aria-hidden] [ref=f9e431]:
                    - generic [ref=f9e433]:
                      - generic [ref=f9e434]: 50% off
                      - link [ref=f9e449] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/hisense-50-class-m7-miniled-series-hi-qled-4k-uhd-smart-roku-tv-2026/J3Z9Z42FSR/sku/6685540
                      - generic [ref=f9e451]:
                        - link [ref=f9e453] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/hisense-50-class-m7-miniled-series-hi-qled-4k-uhd-smart-roku-tv-2026/J3Z9Z42FSR/sku/6685540
                          - generic [ref=f9e454]: Hisense - 50" Class M7 MiniLED Series Hi-QLED 4K UHD Smart Roku TV (2026)
                        - button [disabled] [ref=f9e460]:
                          - generic [ref=f9e461]: Unavailable
                  - listitem [aria-hidden] [ref=f9e463]:
                    - generic [ref=f9e465]:
                      - generic [ref=f9e466]: 50% off
                      - link [ref=f9e481] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/tcl-98-class-qm7l-series-4k-uhd-hdr-sqd-mini-led-smart-tv-with-google-tv-with-gemini-2026/J36QYTH8GG/sku/6672673
                      - generic [ref=f9e483]:
                        - link [ref=f9e485] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/tcl-98-class-qm7l-series-4k-uhd-hdr-sqd-mini-led-smart-tv-with-google-tv-with-gemini-2026/J36QYTH8GG/sku/6672673
                          - generic [ref=f9e486]: TCL - 98" Class QM7L Series 4K UHD HDR SQD-Mini LED Smart TV with Google TV with Gemini (2026)
                        - button [disabled] [ref=f9e492]:
                          - generic [ref=f9e493]: Unavailable
                  - listitem [aria-hidden] [ref=f9e495]:
                    - generic [ref=f9e497]:
                      - generic [ref=f9e498]: 40% off
                      - link [ref=f9e513] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/insignia-43-class-f50-series-led-4k-uhd-smart-fire-tv/J2FPJK9F8G/sku/6610605
                      - generic [ref=f9e515]:
                        - link [ref=f9e517] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/insignia-43-class-f50-series-led-4k-uhd-smart-fire-tv/J2FPJK9F8G/sku/6610605
                          - generic [ref=f9e518]: Insignia™ - 43" Class F50 Series LED 4K UHD Smart Fire TV
                        - button [disabled] [ref=f9e524]:
                          - generic [ref=f9e525]: Unavailable
                  - listitem [aria-hidden] [ref=f9e527]:
                    - generic [ref=f9e529]:
                      - generic [ref=f9e530]: 37% off
                      - link [ref=f9e545] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/samsung-85-class-r85h-series-micro-rgb-4k-uhd-samsungvisionai-smart-tizen-tv-2026/JJGRF3HYRK/sku/6671642
                      - generic [ref=f9e547]:
                        - link [ref=f9e549] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/samsung-85-class-r85h-series-micro-rgb-4k-uhd-samsungvisionai-smart-tizen-tv-2026/JJGRF3HYRK/sku/6671642
                          - generic [ref=f9e550]: Samsung - 85" Class R85H Series Micro RGB 4K UHD SamsungVisionAI Smart Tizen TV (2026)
                        - button [disabled] [ref=f9e556]:
                          - generic [ref=f9e557]: Unavailable
                  - listitem [aria-hidden] [ref=f9e559]:
                    - generic [ref=f9e561]:
                      - generic [ref=f9e562]: 50% off
                      - link [ref=f9e577] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/hisense-55-class-qd5-hi-qled-series-4k-uhd-smart-roku-tv-2026/J3Z9Z424FK/sku/6685581
                      - generic [ref=f9e579]:
                        - link [ref=f9e581] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/hisense-55-class-qd5-hi-qled-series-4k-uhd-smart-roku-tv-2026/J3Z9Z424FK/sku/6685581
                          - generic [ref=f9e582]: Hisense - 55" Class QD5 Hi-QLED Series 4K UHD Smart Roku TV (2026)
                        - button [disabled] [ref=f9e588]:
                          - generic [ref=f9e589]: Unavailable
                  - listitem [aria-hidden] [ref=f9e591]:
                    - generic [ref=f9e593]:
                      - generic [ref=f9e594]: 25% off
                      - link [ref=f9e609] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/samsung-65-class-u8000h-series-crystal-uhd-4k-smart-tizen-tv-2026/JJGRF3QTGR/sku/6670835
                      - generic [ref=f9e611]:
                        - link [ref=f9e613] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/samsung-65-class-u8000h-series-crystal-uhd-4k-smart-tizen-tv-2026/JJGRF3QTGR/sku/6670835
                          - generic [ref=f9e614]: Samsung - 65” Class U8000H Series Crystal UHD 4K Smart Tizen TV (2026)
                        - button [disabled] [ref=f9e620]:
                          - generic [ref=f9e621]: Unavailable
                  - listitem [aria-hidden] [ref=f9e623]:
                    - generic [ref=f9e625]:
                      - generic [ref=f9e626]: 22% off
                      - link [ref=f9e641] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/lg-77-class-g6-oled-evo-ai-4k-smart-webos-tv-with-reflection-free-premium-and-flush-fit-gallery-design-2026/JJ8VPZKZ6L/sku/6673143
                      - generic [ref=f9e643]:
                        - link [ref=f9e645] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/lg-77-class-g6-oled-evo-ai-4k-smart-webos-tv-with-reflection-free-premium-and-flush-fit-gallery-design-2026/JJ8VPZKZ6L/sku/6673143
                          - generic [ref=f9e646]: LG - 77" Class G6 OLED evo AI 4K Smart webOS TV with Reflection-Free Premium and Flush Fit Gallery Design (2026)
                        - button [disabled] [ref=f9e652]:
                          - generic [ref=f9e653]: Unavailable
                  - listitem [aria-hidden] [ref=f9e655]:
                    - generic [ref=f9e657]:
                      - generic [ref=f9e658]: 50% off
                      - link [ref=f9e673] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/roku-43-class-4k-led-smart-rokutv-2026/J3PFCJQHVW/sku/6693110
                      - generic [ref=f9e675]:
                        - link [ref=f9e677] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/roku-43-class-4k-led-smart-rokutv-2026/J3PFCJQHVW/sku/6693110
                          - generic [ref=f9e678]: Roku - 43" Class 4K LED Smart RokuTV (2026)
                        - button [disabled] [ref=f9e684]:
                          - generic [ref=f9e685]: Unavailable
                  - listitem [aria-hidden] [ref=f9e687]:
                    - generic [ref=f9e689]:
                      - generic [ref=f9e690]: 40% off
                      - link [ref=f9e705] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/insignia-65-class-qf-series-qled-4k-uhd-smart-fire-tv/J2FPJK97V2/sku/6616641
                      - generic [ref=f9e707]:
                        - link [ref=f9e709] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/insignia-65-class-qf-series-qled-4k-uhd-smart-fire-tv/J2FPJK97V2/sku/6616641
                          - generic [ref=f9e710]: Insignia™ - 65" Class QF Series QLED 4K UHD Smart Fire TV
                        - button [disabled] [ref=f9e716]:
                          - generic [ref=f9e717]: Unavailable
                  - listitem [aria-hidden] [ref=f9e719]:
                    - generic [ref=f9e721]:
                      - generic [ref=f9e722]: 50% off
                      - link [ref=f9e737] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/hisense-65-class-u6-miniled-qled-uhd-4k-hdr-glare-free-smart-fire-tv-with-alexa-2026/J3Z9Z42Q5J/sku/6673654
                      - generic [ref=f9e739]:
                        - link [ref=f9e741] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/hisense-65-class-u6-miniled-qled-uhd-4k-hdr-glare-free-smart-fire-tv-with-alexa-2026/J3Z9Z42Q5J/sku/6673654
                          - generic [ref=f9e742]: Hisense - 65" Class U6 MiniLED QLED UHD 4K HDR Glare-Free Smart Fire TV with Alexa+ (2026)
                        - button [disabled] [ref=f9e748]:
                          - generic [ref=f9e749]: Unavailable
                  - listitem [aria-hidden] [ref=f9e751]:
                    - generic [ref=f9e753]:
                      - generic [ref=f9e754]: 60% off
                      - link [ref=f9e769] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/amazon-fire-tv-stick-2nd-gen-hd-free-live-tv-alexa-voice-remote-powered-by-the-tv-effortless-setup-8gb-2026-black/J39TLSP338/sku/6674516
                      - generic [ref=f9e771]:
                        - link [ref=f9e773] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/amazon-fire-tv-stick-2nd-gen-hd-free-live-tv-alexa-voice-remote-powered-by-the-tv-effortless-setup-8gb-2026-black/J39TLSP338/sku/6674516
                          - generic [ref=f9e774]: Amazon - Fire TV Stick 2nd Gen HD, free & live TV, Alexa Voice Remote, powered by the TV, effortless setup, 8GB (2026) - Black
                        - button [disabled] [ref=f9e780]:
                          - generic [ref=f9e781]: Unavailable
                - button "next" [ref=f9e784] [cursor=pointer]
          - generic [ref=f9e786]:
            - heading "More great deals on TVs" [level=3] [ref=f9e791]
            - generic [ref=f9e793]:
              - generic [ref=f9e796]:
                - generic [ref=f9e797]:
                  - text: Save up to
                  - strong [ref=f9e798]: 50%
                - generic [ref=f9e800]: Save up to 50% on select OLED and other premium TVs
                - link [ref=f9e803] [cursor=pointer]:
                  - /url: /site/promo/select-tvs-savings
                  - button "Shop now" [ref=f9e804]
              - generic [ref=f9e808]:
                - generic [ref=f9e809]:
                  - generic [ref=f9e810]:
                    - strong [ref=f9e811]: Free
                    - text: Same-day delivery
                  - generic [ref=f9e813]: Free same-day or scheduled parcel delivery with select 50" class or smaller TVs
                  - link [ref=f9e816] [cursor=pointer]:
                    - /url: /site/clp/free-same-day-delivery-50-inch-and-below-tvs-offer/pcmcat1772039200227.c?id=pcmcat1772039200227
                    - button "Shop now" [ref=f9e817]
                - button "View disclaimer" [ref=f9e821] [cursor=pointer]
              - generic [ref=f9e828]:
                - generic [ref=f9e829]:
                  - text: Save up to
                  - strong [ref=f9e830]: 50%
                - generic [ref=f9e832]: Save up to 50% on select lifestyle TVs
                - link [ref=f9e835] [cursor=pointer]:
                  - /url: /site/promo/select-lifestyle-tv-savings
                  - button "Shop now" [ref=f9e836]
              - generic [ref=f9e841]:
                - generic [ref=f9e842]:
                  - text: Save up to
                  - strong [ref=f9e843]: $250
                - generic [ref=f9e845]: Save up to $250 on select Sonos audio products
                - link [ref=f9e848] [cursor=pointer]:
                  - /url: /site/promo/select-sonos-product-savings
                  - button "Shop now" [ref=f9e849]
      - generic [ref=f9e853]:
        - generic [ref=f9e854]:
          - heading "Filters" [level=2] [ref=f9e855]
          - link "Skip To Results" [ref=f9e856] [cursor=pointer]:
            - /url: "#promo-title"
          - group "Get it fast" [ref=f9e858]:
            - heading "Get it fast" [level=2] [ref=f9e860]
            - generic [ref=f9e861]:
              - generic [ref=f9e862]:
                - checkbox "Pickup · Ready today" [disabled] [ref=f9e864]
                - generic [ref=f9e865]:
                  - generic [ref=f9e866]: Pickup · Ready today
                  - link "Select Store" [ref=f9e867] [cursor=pointer]:
                    - /url: "#"
              - generic [ref=f9e868]:
                - checkbox "Shipping · Get it today" [disabled] [ref=f9e870]
                - generic [ref=f9e871]:
                  - generic [ref=f9e872]: Shipping · Get it today
                  - link "55423" [ref=f9e873] [cursor=pointer]:
                    - /url: "#"
          - group "Sold & shipped by" [ref=f9e875]:
            - heading "Sold & shipped by" [level=2] [ref=f9e877]
            - generic "Best Buy" [ref=f9e881]:
              - checkbox "Best Buy" [ref=f9e883]
          - group "Category" [ref=f9e885]:
            - heading "Category" [level=2] [ref=f9e887]
            - generic [ref=f9e888]:
              - link "Blu-ray & DVD Player Deals" [ref=f9e890] [cursor=pointer]:
                - /url: https://www.bestbuy.com/site/all-tv-home-theater-on-sale/blu-ray-dvd-players-on-sale/pcmcat1777905480073.c?id=pcmcat1777905480073
              - link "Premium TV & Home Theater Deals" [ref=f9e892] [cursor=pointer]:
                - /url: https://www.bestbuy.com/site/all-tv-home-theater-on-sale/premium-tv-home-theater-on-sale/pcmcat1720704418035.c?id=pcmcat1720704418035
              - link "Projector & Screen Deals" [ref=f9e894] [cursor=pointer]:
                - /url: https://www.bestbuy.com/site/all-tv-home-theater-on-sale/projectors-screens-on-sale/pcmcat1720647783271.c?id=pcmcat1720647783271
              - link "Show all (7)" [ref=f9e896] [cursor=pointer]:
                - /url: "#"
          - group "Current Deals" [ref=f9e898]:
            - heading "Current Deals" [level=2] [ref=f9e900]
            - generic [ref=f9e901]:
              - generic "On Sale" [ref=f9e904]:
                - checkbox "On Sale" [checked] [disabled] [ref=f9e906]
              - generic "Cyber Deal" [ref=f9e909]:
                - checkbox "Cyber Deal" [ref=f9e911]
              - generic "Package Deals" [ref=f9e914]:
                - checkbox "Package Deals" [ref=f9e916]
              - generic "Clearance" [ref=f9e919]:
                - checkbox "Clearance" [ref=f9e921]
          - group "TV Screen Size" [ref=f9e923]:
            - heading "TV Screen Size" [level=2] [ref=f9e925]
            - generic [ref=f9e926]:
              - generic "32\" and Under" [ref=f9e929]:
                - checkbox "32\" and Under 32\" and Under" [ref=f9e931]
              - generic "33\" - 44\"" [ref=f9e934]:
                - checkbox "33\" - 44\" 33\" - 44\"" [ref=f9e936]
              - generic "45\" - 54\"" [ref=f9e939]:
                - checkbox "45\" - 54\" 45\" - 54\"" [ref=f9e941]
              - generic "55\" - 64\"" [ref=f9e944]:
                - checkbox "55\" - 64\" 55\" - 64\"" [ref=f9e946]
              - generic "65\" - 74\"" [ref=f9e949]:
                - checkbox "65\" - 74\" 65\" - 74\"" [ref=f9e951]
              - generic "75\" - 84\"" [ref=f9e954]:
                - checkbox "75\" - 84\" 75\" - 84\"" [ref=f9e956]
              - generic "85\" - 94\"" [ref=f9e959]:
                - checkbox "85\" - 94\"" [ref=f9e961]
              - generic "95\" or More" [ref=f9e964]:
                - checkbox "95\" or More" [ref=f9e966]
          - group "Brand" [ref=f9e968]:
            - heading "Brand" [level=2] [ref=f9e970]
            - generic [ref=f9e971]:
              - textbox "Search Brand" [ref=f9e973]
              - generic "Best Buy Brands" [ref=f9e976]:
                - checkbox "Best Buy Brands" [ref=f9e978]
              - generic "Samsung" [ref=f9e981]:
                - checkbox "Samsung" [ref=f9e983]
              - generic "LG" [ref=f9e986]:
                - checkbox "LG" [ref=f9e988]
              - generic "Sony" [ref=f9e991]:
                - checkbox "Sony" [ref=f9e993]
              - generic "TCL" [ref=f9e996]:
                - checkbox "TCL" [ref=f9e998]
              - generic "Hisense" [ref=f9e1001]:
                - checkbox "Hisense" [ref=f9e1003]
              - generic "Roku" [ref=f9e1006]:
                - checkbox "Roku" [ref=f9e1008]
              - generic "Insignia™" [ref=f9e1011]:
                - checkbox "Insignia™" [ref=f9e1013]
              - button "Show all (100)" [ref=f9e1014] [cursor=pointer]
          - group "Television type" [ref=f9e1018]:
            - heading "Television type" [level=2] [ref=f9e1020]
            - generic [ref=f9e1021]:
              - textbox "Search Television type" [ref=f9e1023]
              - generic "RGB LED" [ref=f9e1026]:
                - checkbox "RGB LED" [ref=f9e1028]
              - generic "OLED" [ref=f9e1031]:
                - checkbox "OLED" [ref=f9e1033]
              - generic "Mini-LED QLED" [ref=f9e1036]:
                - checkbox "Mini-LED QLED" [ref=f9e1038]
              - generic "Mini-LED" [ref=f9e1041]:
                - checkbox "Mini-LED" [ref=f9e1043]
              - generic "QLED" [ref=f9e1046]:
                - checkbox "QLED" [ref=f9e1048]
              - generic "Neo QLED" [ref=f9e1051]:
                - checkbox "Neo QLED" [ref=f9e1053]
              - generic "Mini-LED QNED" [ref=f9e1056]:
                - checkbox "Mini-LED QNED" [ref=f9e1058]
              - generic "Smart" [ref=f9e1061]:
                - checkbox "Smart" [ref=f9e1063]
              - button "Show all (16)" [ref=f9e1064] [cursor=pointer]
          - group "Price" [ref=f9e1068]:
            - heading "Price" [level=2] [ref=f9e1070]
            - generic [ref=f9e1071]:
              - generic [ref=f9e1072]:
                - generic [ref=f9e1073]:
                  - spinbutton "Minimum Price" [ref=f9e1076]
                  - generic [ref=f9e1077]: to
                  - spinbutton "Maximum Price" [ref=f9e1080]
                  - button "Set" [disabled] [ref=f9e1081]
                - generic "Less than $25" [ref=f9e1086]:
                  - checkbox "Less than $25" [ref=f9e1088]
                - generic "$25 - $49.99" [ref=f9e1091]:
                  - checkbox "$25 - $49.99" [ref=f9e1093]
                - generic "$50 - $74.99" [ref=f9e1096]:
                  - checkbox "$50 - $74.99" [ref=f9e1098]
                - generic "$75 - $99.99" [ref=f9e1101]:
                  - checkbox "$75 - $99.99" [ref=f9e1103]
                - generic "$100 - $149.99" [ref=f9e1106]:
                  - checkbox "$100 - $149.99" [ref=f9e1108]
                - generic "$150 - $199.99" [ref=f9e1111]:
                  - checkbox "$150 - $199.99" [ref=f9e1113]
                - generic "$200 - $249.99" [ref=f9e1116]:
                  - checkbox "$200 - $249.99" [ref=f9e1118]
                - generic "$250 - $499.99" [ref=f9e1121]:
                  - checkbox "$250 - $499.99" [ref=f9e1123]
              - button "Show all (16)" [ref=f9e1124] [cursor=pointer]
          - group "Refresh rate" [ref=f9e1128]:
            - heading "Refresh rate" [level=2] [ref=f9e1130]
            - generic [ref=f9e1131]:
              - generic "120Hz" [ref=f9e1134]:
                - checkbox "120Hz" [ref=f9e1136]
              - generic "144Hz" [ref=f9e1139]:
                - checkbox "144Hz" [ref=f9e1141]
              - generic "165Hz" [ref=f9e1144]:
                - checkbox "165Hz" [ref=f9e1146]
              - generic "180Hz" [ref=f9e1149]:
                - checkbox "180Hz" [ref=f9e1151]
              - generic "60Hz" [ref=f9e1154]:
                - checkbox "60Hz" [ref=f9e1156]
          - group "TV Size Compatibility" [ref=f9e1158]:
            - heading "TV Size Compatibility" [level=2] [ref=f9e1160]
            - generic [ref=f9e1161]:
              - generic "55\" - 64\"" [ref=f9e1164]:
                - checkbox [ref=f9e1166]
              - generic "45\" - 54\"" [ref=f9e1169]:
                - checkbox [ref=f9e1171]
              - generic "33\" - 44\"" [ref=f9e1174]:
                - checkbox [ref=f9e1176]
              - generic "65\" - 74\"" [ref=f9e1179]:
                - checkbox [ref=f9e1181]
              - generic "75\" - 84\"" [ref=f9e1184]:
                - checkbox [ref=f9e1186]
              - generic "32\" and Under" [ref=f9e1189]:
                - checkbox [ref=f9e1191]
              - generic "85\" or More" [ref=f9e1194]:
                - checkbox "85\" or More" [ref=f9e1196]
          - group "Smart Platform" [ref=f9e1198]:
            - heading "Smart Platform" [level=2] [ref=f9e1200]
            - generic [ref=f9e1201]:
              - textbox "Search Smart Platform" [ref=f9e1203]
              - generic "Roku TV" [ref=f9e1206]:
                - checkbox "Roku TV" [ref=f9e1208]
              - generic "Android TV" [ref=f9e1211]:
                - checkbox "Android TV" [ref=f9e1213]
              - generic "Fire TV" [ref=f9e1216]:
                - checkbox "Fire TV" [ref=f9e1218]
              - generic "Google TV" [ref=f9e1221]:
                - checkbox "Google TV" [ref=f9e1223]
              - generic "None" [ref=f9e1226]:
                - checkbox "None" [ref=f9e1228]
              - generic "Smart TV" [ref=f9e1231]:
                - checkbox "Smart TV" [ref=f9e1233]
              - generic "Tizen" [ref=f9e1236]:
                - checkbox "Tizen" [ref=f9e1238]
              - generic "VIDAA" [ref=f9e1241]:
                - checkbox "VIDAA" [ref=f9e1243]
              - button "Show all (10)" [ref=f9e1244] [cursor=pointer]
          - group "Resolution" [ref=f9e1248]:
            - heading "Resolution" [level=2] [ref=f9e1250]
            - generic [ref=f9e1251]:
              - generic "HD (720p)" [ref=f9e1254]:
                - checkbox "HD (720p)" [ref=f9e1256]
              - generic "Full HD (1080p)" [ref=f9e1259]:
                - checkbox "Full HD (1080p)" [ref=f9e1261]
              - generic "4K (2160p)" [ref=f9e1264]:
                - checkbox "4K (2160p)" [ref=f9e1266]
              - generic "8K (4320p)" [ref=f9e1269]:
                - checkbox "8K (4320p)" [ref=f9e1271]
              - generic "480p" [ref=f9e1274]:
                - checkbox "480p" [ref=f9e1276]
          - group "Condition" [ref=f9e1278]:
            - heading "Condition" [level=2] [ref=f9e1280]
            - generic [ref=f9e1282]:
              - button "New Brand new in the original packaging." [ref=f9e1283] [cursor=pointer]:
                - generic [ref=f9e1289]: New
                - generic [ref=f9e1290]: Brand new in the original packaging.
              - button "Open-Box Customer returns that are resold at a discount." [ref=f9e1291] [cursor=pointer]:
                - generic [ref=f9e1299]: Open-Box
                - generic [ref=f9e1300]: Customer returns that are resold at a discount.
              - button "Refurbished Second life, lower price Previously owned products priced by condition." [ref=f9e1301] [cursor=pointer]:
                - generic [ref=f9e1307]: Refurbished
                - generic [ref=f9e1308]: Second life, lower price
                - generic [ref=f9e1309]: Previously owned products priced by condition.
          - group "Features" [ref=f9e1311]:
            - heading "Features" [level=2] [ref=f9e1313]
            - generic [ref=f9e1314]:
              - textbox "Search Features" [ref=f9e1316]
              - generic "Glare Resistant" [ref=f9e1319]:
                - checkbox "Glare Resistant" [ref=f9e1321]
              - generic "High Dynamic Range (HDR)" [ref=f9e1324]:
                - checkbox "High Dynamic Range (HDR)" [ref=f9e1326]
              - generic "Dolby Atmos" [ref=f9e1329]:
                - checkbox "Dolby Atmos" [ref=f9e1331]
              - generic "Bluetooth" [ref=f9e1334]:
                - checkbox "Bluetooth" [ref=f9e1336]
              - generic "Built-In Speakers" [ref=f9e1339]:
                - checkbox "Built-In Speakers" [ref=f9e1341]
              - generic "Smart Capable" [ref=f9e1344]:
                - checkbox "Smart Capable" [ref=f9e1346]
              - generic "Weather Resistant" [ref=f9e1349]:
                - checkbox "Weather Resistant" [ref=f9e1351]
              - generic "ENERGY STAR Certified" [ref=f9e1354]:
                - checkbox "ENERGY STAR Certified" [ref=f9e1356]
              - button "Show all (69)" [ref=f9e1357] [cursor=pointer]
          - group "Customer Rating" [ref=f9e1361]:
            - heading "Customer Rating" [level=2] [ref=f9e1363]
            - generic [ref=f9e1365]:
              - generic [ref=f9e1366]:
                - checkbox "Top-Rated" [ref=f9e1368]
                - generic [ref=f9e1369]: Top-Rated
              - generic [ref=f9e1370]:
                - checkbox "5" [ref=f9e1372]
                - generic [ref=f9e1373]: "5"
              - generic [ref=f9e1374]:
                - checkbox "4 & Up" [ref=f9e1376]
                - generic [ref=f9e1377]: 4 & Up
          - group "Backlight Type" [ref=f9e1379]:
            - heading "Backlight Type" [level=2] [ref=f9e1381]
            - generic [ref=f9e1382]:
              - generic "Edge Lit" [ref=f9e1385]:
                - checkbox "Edge Lit" [ref=f9e1387]
              - generic "Direct Lit" [ref=f9e1390]:
                - checkbox "Direct Lit" [ref=f9e1392]
              - generic "Full Array Local Dimming" [ref=f9e1395]:
                - checkbox "Full Array Local Dimming" [ref=f9e1397]
          - group "Indoor/Outdoor Use" [ref=f9e1399]:
            - heading "Indoor/Outdoor Use" [level=2] [ref=f9e1401]
            - generic [ref=f9e1402]:
              - generic "Indoor" [ref=f9e1405]:
                - checkbox "Indoor" [ref=f9e1407]
              - generic "Outdoor" [ref=f9e1410]:
                - checkbox "Outdoor" [ref=f9e1412]
              - generic "Indoor/Outdoor" [ref=f9e1415]:
                - checkbox "Indoor/Outdoor" [ref=f9e1417]
          - group "Inputs Outputs" [ref=f9e1419]:
            - heading "Inputs Outputs" [level=2] [ref=f9e1421]
            - generic [ref=f9e1422]:
              - textbox "Search Inputs Outputs" [ref=f9e1424]
              - generic "1 x HDMI 2.1" [ref=f9e1427]:
                - checkbox "1 x HDMI 2.1" [ref=f9e1429]
              - generic "3 x HDMI 2.1" [ref=f9e1432]:
                - checkbox "3 x HDMI 2.1" [ref=f9e1434]
              - generic "2 x HDMI 2.1" [ref=f9e1437]:
                - checkbox "2 x HDMI 2.1" [ref=f9e1439]
              - generic "Component Video Output(s)" [ref=f9e1442]:
                - checkbox "Component Video Output(s)" [ref=f9e1444]
              - generic "1 x Composite video" [ref=f9e1447]:
                - checkbox "1 x Composite video" [ref=f9e1449]
              - generic "Headphone Jack" [ref=f9e1452]:
                - checkbox "Headphone Jack" [ref=f9e1454]
              - generic "USB Port(s)" [ref=f9e1457]:
                - checkbox "USB Port(s)" [ref=f9e1459]
              - generic "3 x HDMI 2.0" [ref=f9e1462]:
                - checkbox "3 x HDMI 2.0" [ref=f9e1464]
              - button "Show all (26)" [ref=f9e1465] [cursor=pointer]
          - group "Voice Assistant Built-in" [ref=f9e1469]:
            - heading "Voice Assistant Built-in" [level=2] [ref=f9e1471]
            - generic [ref=f9e1472]:
              - generic "Amazon Alexa" [ref=f9e1475]:
                - checkbox "Amazon Alexa Amazon Alexa" [ref=f9e1477]
              - generic "Google Assistant" [ref=f9e1480]:
                - checkbox "Google Assistant" [ref=f9e1482]
              - generic "Gemini" [ref=f9e1485]:
                - checkbox "Gemini" [ref=f9e1487]
              - generic "Bixby" [ref=f9e1490]:
                - checkbox "Bixby" [ref=f9e1492]
              - generic "Other" [ref=f9e1495]:
                - checkbox "Other" [ref=f9e1497]
              - generic "Siri" [ref=f9e1500]:
                - checkbox "Siri" [ref=f9e1502]
          - group "Wireless Networking Standard" [ref=f9e1504]:
            - heading "Wireless Networking Standard" [level=2] [ref=f9e1506]
            - generic [ref=f9e1507]:
              - generic "Wi-Fi 6E" [ref=f9e1510]:
                - checkbox "Wi-Fi 6E" [ref=f9e1512]
              - generic "Wi-Fi 5" [ref=f9e1515]:
                - checkbox "Wi-Fi 5" [ref=f9e1517]
              - generic "Wi-Fi 6" [ref=f9e1520]:
                - checkbox "Wi-Fi 6" [ref=f9e1522]
              - generic "Wi-Fi 4" [ref=f9e1525]:
                - checkbox "Wi-Fi 4" [ref=f9e1527]
              - generic "No Wi-Fi standard" [ref=f9e1530]:
                - checkbox "No Wi-Fi standard" [ref=f9e1532]
          - group "Works With" [ref=f9e1534]:
            - heading "Works With" [level=2] [ref=f9e1536]
            - generic [ref=f9e1537]:
              - generic "Google Home" [ref=f9e1540]:
                - checkbox "Google Home" [ref=f9e1542]
              - generic "Apple Home" [ref=f9e1545]:
                - checkbox "Apple Home" [ref=f9e1547]
              - generic "Amazon Alexa" [ref=f9e1550]:
                - checkbox [ref=f9e1552]
              - generic "SmartThings" [ref=f9e1555]:
                - checkbox "SmartThings" [ref=f9e1557]
              - generic "Ring" [ref=f9e1560]:
                - checkbox "Ring" [ref=f9e1562]
              - generic "Nest" [ref=f9e1565]:
                - checkbox "Nest" [ref=f9e1567]
              - generic "Cortana" [ref=f9e1570]:
                - checkbox "Cortana" [ref=f9e1572]
          - group "Voltage" [ref=f9e1574]:
            - heading "Voltage" [level=2] [ref=f9e1576]
            - generic [ref=f9e1577]:
              - textbox "Search Voltage" [ref=f9e1579]
              - generic "120 volts" [ref=f9e1582]:
                - checkbox "120 volts" [ref=f9e1584]
              - generic "125 volts" [ref=f9e1587]:
                - checkbox "125 volts" [ref=f9e1589]
              - generic "240 volts" [ref=f9e1592]:
                - checkbox "240 volts" [ref=f9e1594]
              - generic "110 volts" [ref=f9e1597]:
                - checkbox "110 volts" [ref=f9e1599]
              - generic "220 volts" [ref=f9e1602]:
                - checkbox "220 volts" [ref=f9e1604]
              - generic "12 volts" [ref=f9e1607]:
                - checkbox "12 volts" [ref=f9e1609]
              - generic "100 volts" [ref=f9e1612]:
                - checkbox "100 volts" [ref=f9e1614]
              - generic "230 volts" [ref=f9e1617]:
                - checkbox "230 volts" [ref=f9e1619]
              - button "Show all (20)" [ref=f9e1620] [cursor=pointer]
          - group "Collection" [ref=f9e1624]:
            - heading "Collection" [level=2] [ref=f9e1626]
            - generic [ref=f9e1627]:
              - generic "Premium Audio & Video" [ref=f9e1630]:
                - checkbox "Premium Audio & Video" [ref=f9e1632]
              - generic "Only at Best Buy" [ref=f9e1635]:
                - checkbox "Only at Best Buy" [ref=f9e1637]
              - generic "Business Series" [ref=f9e1640]:
                - checkbox "Business Series" [ref=f9e1642]
          - group "Number of Speakers" [ref=f9e1644]:
            - heading "Number of Speakers" [level=2] [ref=f9e1646]
            - generic [ref=f9e1647]:
              - textbox "Search Number of Speakers" [ref=f9e1649]
              - generic "1" [ref=f9e1652]:
                - checkbox "1" [ref=f9e1654]
              - generic "2" [ref=f9e1657]:
                - checkbox "2" [ref=f9e1659]
              - generic "3" [ref=f9e1662]:
                - checkbox "3" [ref=f9e1664]
              - generic "4" [ref=f9e1667]:
                - checkbox "4" [ref=f9e1669]
              - generic "5" [ref=f9e1672]:
                - checkbox "5" [ref=f9e1674]
              - generic "6" [ref=f9e1677]:
                - checkbox "6" [ref=f9e1679]
              - generic "7" [ref=f9e1682]:
                - checkbox "7" [ref=f9e1684]
              - generic "8" [ref=f9e1687]:
                - checkbox "8" [ref=f9e1689]
              - button "Show all (9)" [ref=f9e1690] [cursor=pointer]
          - group "Color" [ref=f9e1694]:
            - heading "Color" [level=2] [ref=f9e1696]
            - generic [ref=f9e1697]:
              - textbox "Search Color" [ref=f9e1699]
              - generic "Black" [ref=f9e1702]:
                - checkbox "Black" [ref=f9e1704]
              - generic "White" [ref=f9e1707]:
                - checkbox "White" [ref=f9e1709]
              - generic "Gold" [ref=f9e1712]:
                - checkbox "Gold" [ref=f9e1714]
              - generic "Yellow" [ref=f9e1717]:
                - checkbox "Yellow" [ref=f9e1719]
              - generic "Brown" [ref=f9e1722]:
                - checkbox "Brown" [ref=f9e1724]
              - generic "Multi" [ref=f9e1727]:
                - checkbox "Multi" [ref=f9e1729]
              - generic "Gray" [ref=f9e1732]:
                - checkbox "Gray" [ref=f9e1734]
              - generic "Blue" [ref=f9e1737]:
                - checkbox "Blue" [ref=f9e1739]
              - button "Show all (16)" [ref=f9e1740] [cursor=pointer]
        - generic [ref=f9e1743]:
          - generic [ref=f9e1749]:
            - generic [ref=f9e1750]:
              - link [ref=f9e1752] [cursor=pointer]:
                - /url: https://www.bestbuy.com/site/searchpage.jsp?browsedCategory=pcmcat1496260127778&id=pcat17071&qp=bbyonly_facet%3DSold+%26+shipped+by%7EBest+Buy&st=pcmcat1496260127778_categoryid%24abcat0205007
                - img "Enhance your home theater with deals on soundbars." [ref=f9e1753]
              - generic [ref=f9e1755]:
                - list [ref=f9e1759]:
                  - listitem [ref=f9e1760]:
                    - generic [ref=f9e1762]:
                      - link [aria-hidden] [ref=f9e1763] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/samsung-b-series-hw-b650f-3-1-ch-dts-virtualx-soundbar-black/J3ZYG2FV28/sku/6619391
                      - generic [ref=f9e1765]:
                        - link "Samsung - B-series HW-B650F 3.1 Ch DTS Virtual:X Soundbar - Black" [ref=f9e1766] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/samsung-b-series-hw-b650f-3-1-ch-dts-virtualx-soundbar-black/J3ZYG2FV28/sku/6619391
                        - link [ref=f9e1770] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/samsung-b-series-hw-b650f-3-1-ch-dts-virtualx-soundbar-black/J3ZYG2FV28/sku/6619391#tabbed-customerreviews
                          - generic [ref=f9e1771]:
                            - paragraph [ref=f9e1772]: Rating 4.7 out of 5 stars with 908 reviews
                            - generic [aria-hidden] [ref=f9e1777]: (908)
                        - generic [ref=f9e1784]:
                          - generic [ref=f9e1785]: Cyber Deal
                          - generic [ref=f9e1793]:
                            - generic [ref=f9e1794]: $199.99
                            - generic [aria-hidden] [ref=f9e1795]: $
                            - generic [aria-hidden] [ref=f9e1796]: "199"
                            - generic [aria-hidden] [ref=f9e1797]: "99"
                  - listitem [ref=f9e1798]:
                    - generic [ref=f9e1800]:
                      - link [aria-hidden] [ref=f9e1801] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/samsung-q-series-soundbar-hw-q930h-za-9-1-4-ch-subwoofer-with-rear-speaker-2026-titan-black/JJGRF3Q879/sku/6670433
                      - generic [ref=f9e1803]:
                        - link "Samsung - Q-Series Soundbar HW-Q930H/ZA 9.1.4 ch Subwoofer with Rear Speaker (2026) - Titan Black" [ref=f9e1804] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/samsung-q-series-soundbar-hw-q930h-za-9-1-4-ch-subwoofer-with-rear-speaker-2026-titan-black/JJGRF3Q879/sku/6670433
                        - link [ref=f9e1808] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/samsung-q-series-soundbar-hw-q930h-za-9-1-4-ch-subwoofer-with-rear-speaker-2026-titan-black/JJGRF3Q879/sku/6670433#tabbed-customerreviews
                          - generic [ref=f9e1809]:
                            - paragraph [ref=f9e1810]: Rating 4.8 out of 5 stars with 16 reviews
                            - generic [aria-hidden] [ref=f9e1815]: (16)
                        - generic [ref=f9e1822]:
                          - generic [ref=f9e1823]: Cyber Deal
                          - generic [ref=f9e1831]:
                            - generic [ref=f9e1832]: $999.99
                            - generic [aria-hidden] [ref=f9e1833]: $
                            - generic [aria-hidden] [ref=f9e1834]: "999"
                            - generic [aria-hidden] [ref=f9e1835]: "99"
                  - listitem [aria-hidden] [ref=f9e1836]:
                    - generic [ref=f9e1838]:
                      - link [aria-hidden] [ref=f9e1839] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/samsung-hw-s60d-5-0-channel-s-series-all-in-one-soundbar-dolby-atmos-and-q-symphony-black/J3ZYG2HWGP/sku/6577565
                      - generic [ref=f9e1841]:
                        - link [ref=f9e1842] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/samsung-hw-s60d-5-0-channel-s-series-all-in-one-soundbar-dolby-atmos-and-q-symphony-black/J3ZYG2HWGP/sku/6577565
                          - generic [ref=f9e1843]: Samsung - HW-S60D 5.0 Channel S-Series All-in-one Soundbar, Dolby Atmos and Q-Symphony - Black
                        - link [ref=f9e1846] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/samsung-hw-s60d-5-0-channel-s-series-all-in-one-soundbar-dolby-atmos-and-q-symphony-black/J3ZYG2HWGP/sku/6577565#tabbed-customerreviews
                          - generic [ref=f9e1847]:
                            - paragraph [ref=f9e1848]: Rating 4.6 out of 5 stars with 665 reviews
                            - generic [aria-hidden] [ref=f9e1853]: (665)
                        - generic [ref=f9e1860]:
                          - generic [ref=f9e1861]: Cyber Deal
                          - generic [ref=f9e1869]:
                            - generic [ref=f9e1870]: $279.99
                            - generic [aria-hidden] [ref=f9e1871]: $
                            - generic [aria-hidden] [ref=f9e1872]: "279"
                            - generic [aria-hidden] [ref=f9e1873]: "99"
                  - listitem [aria-hidden] [ref=f9e1874]:
                    - generic [ref=f9e1876]:
                      - link [aria-hidden] [ref=f9e1877] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/samsung-q-series-hw-qs750f-5-1-2-ch-soundbar-with-subwoofer-and-rear-speakers-titan-black/J3ZYGX7CYL/sku/6610063
                      - generic [ref=f9e1879]:
                        - link [ref=f9e1880] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/samsung-q-series-hw-qs750f-5-1-2-ch-soundbar-with-subwoofer-and-rear-speakers-titan-black/J3ZYGX7CYL/sku/6610063
                          - generic [ref=f9e1881]: Samsung - Q-Series HW-QS750F 5.1.2 Ch Soundbar with Subwoofer and Rear Speakers - Titan Black
                        - link [ref=f9e1884] [cursor=pointer]:
                          - /url: https://www.bestbuy.com/product/samsung-q-series-hw-qs750f-5-1-2-ch-soundbar-with-subwoofer-and-rear-speakers-titan-black/J3ZYGX7CYL/sku/6610063#tabbed-customerreviews
                          - generic [ref=f9e1885]:
                            - paragraph [ref=f9e1886]: Rating 4.5 out of 5 stars with 198 reviews
                            - generic [aria-hidden] [ref=f9e1891]: (198)
                        - generic [ref=f9e1898]:
                          - generic [ref=f9e1899]: Cyber Deal
                          - generic [ref=f9e1907]:
                            - generic [ref=f9e1908]: $599.99
                            - generic [aria-hidden] [ref=f9e1909]: $
                            - generic [aria-hidden] [ref=f9e1910]: "599"
                            - generic [aria-hidden] [ref=f9e1911]: "99"
                - button "Get next slide" [ref=f9e1913] [cursor=pointer]
            - generic [ref=f9e1915]: Sponsored
          - generic [ref=f9e1917]:
            - generic [ref=f9e1918]: 4052 results
            - generic [ref=f9e1920]:
              - generic [ref=f9e1921]: "Sort by:"
              - combobox "Best Selling" [ref=f9e1923] [cursor=pointer]
          - generic [ref=f9e1931]:
            - list [ref=f9e1933]:
              - listitem [ref=f9e1934]:
                - generic [ref=f9e1938]:
                  - generic [ref=f9e1939]:
                    - generic [ref=f9e1940]:
                      - button "Overall Pick" [ref=f9e1944] [cursor=pointer]
                      - button "Save" [ref=f9e1950] [cursor=pointer]
                    - link [aria-hidden] [ref=f9e1955] [cursor=pointer]:
                      - /url: https://www.bestbuy.com/product/roku-50-class-select-series-4k-qled-smart-rokutv-2026/J3PFCJQR5Q/sku/6673078
                  - generic [ref=f9e1957]:
                    - generic [ref=f9e1958]:
                      - generic [ref=f9e1959]: Sponsored
                      - link [ref=f9e1964] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/roku-50-class-select-series-4k-qled-smart-rokutv-2026/J3PFCJQR5Q/sku/6673078
                        - heading "Roku - 50\" Class Select Series 4K QLED Smart RokuTV (2026)" [level=3] [ref=f9e1965]
                    - link [ref=f9e1971] [cursor=pointer]:
                      - /url: https://www.bestbuy.com/product/roku-50-class-select-series-4k-qled-smart-rokutv-2026/J3PFCJQR5Q/sku/6673078#tabbed-customerreviews
                      - generic [ref=f9e1972]:
                        - paragraph [ref=f9e1973]: Rating 4.8 out of 5 stars with 482 reviews
                        - generic [aria-hidden] [ref=f9e1978]: "4.8"
                        - generic [aria-hidden] [ref=f9e1979]: (482 reviews)
                  - generic [ref=f9e1989]:
                    - button "Add to cart" [ref=f9e1996] [cursor=pointer]
                    - generic [ref=f9e2004]:
                      - checkbox "Compare" [ref=f9e2006]
                      - generic [ref=f9e2007] [cursor=pointer]: Compare
              - listitem [ref=f9e2008]:
                - generic [ref=f9e2010]:
                  - generic [ref=f9e2011]:
                    - generic [ref=f9e2012]:
                      - generic [ref=f9e2013]: A Best Buy Brand
                      - button "Save" [ref=f9e2022] [cursor=pointer]
                    - link [aria-hidden] [ref=f9e2027] [cursor=pointer]:
                      - /url: https://www.bestbuy.com/product/insignia-40-class-f40-series-led-full-hd-1080p-smart-fire-tv/J2FPJK67CQ
                  - generic [ref=f9e2029]:
                    - link [ref=f9e2035] [cursor=pointer]:
                      - /url: https://www.bestbuy.com/product/insignia-40-class-f40-series-led-full-hd-1080p-smart-fire-tv/J2FPJK67CQ
                      - heading "Insignia™ - 40\" Class F40 Series LED Full HD (1080p) Smart Fire TV" [level=3] [ref=f9e2036]
                    - link [ref=f9e2042] [cursor=pointer]:
                      - /url: https://www.bestbuy.com/product/insignia-40-class-f40-series-led-full-hd-1080p-smart-fire-tv/J2FPJK67CQ#tabbed-customerreviews
                      - generic [ref=f9e2043]:
                        - paragraph [ref=f9e2044]: Rating 4.4 out of 5 stars with 2289 reviews
                        - generic [aria-hidden] [ref=f9e2049]: "4.4"
                        - generic [aria-hidden] [ref=f9e2050]: (2,289 reviews)
                  - generic [ref=f9e2060]:
                    - button "Add to cart" [ref=f9e2067] [cursor=pointer]
                    - generic [ref=f9e2075]:
                      - checkbox "Compare" [ref=f9e2077]
                      - generic [ref=f9e2078] [cursor=pointer]: Compare
              - listitem [ref=f9e2079]:
                - generic [ref=f9e2081]:
                  - generic [ref=f9e2082]:
                    - generic [ref=f9e2083]:
                      - button "Best Selling" [ref=f9e2087] [cursor=pointer]
                      - button "Save" [ref=f9e2093] [cursor=pointer]
                    - link [aria-hidden] [ref=f9e2098] [cursor=pointer]:
                      - /url: https://www.bestbuy.com/product/insignia-55-class-f50-series-led-4k-uhd-smart-fire-tv/J2FPJKSV76
                  - generic [ref=f9e2100]:
                    - link [ref=f9e2106] [cursor=pointer]:
                      - /url: https://www.bestbuy.com/product/insignia-55-class-f50-series-led-4k-uhd-smart-fire-tv/J2FPJKSV76
                      - heading "Insignia™ - 55\" Class F50 Series LED 4K UHD Smart Fire TV" [level=3] [ref=f9e2107]
                    - link [ref=f9e2113] [cursor=pointer]:
                      - /url: https://www.bestbuy.com/product/insignia-55-class-f50-series-led-4k-uhd-smart-fire-tv/J2FPJKSV76#tabbed-customerreviews
                      - generic [ref=f9e2114]:
                        - paragraph [ref=f9e2115]: Rating 4.6 out of 5 stars with 4146 reviews
                        - generic [aria-hidden] [ref=f9e2120]: "4.6"
                        - generic [aria-hidden] [ref=f9e2121]: (4,146 reviews)
                  - generic [ref=f9e2131]:
                    - button "Add to cart" [ref=f9e2138] [cursor=pointer]
                    - generic [ref=f9e2146]:
                      - checkbox "Compare" [ref=f9e2148]
                      - generic [ref=f9e2149] [cursor=pointer]: Compare
            - list [ref=f9e2154]:
              - listitem [ref=f9e2155]:
                - generic [ref=f9e2159]:
                  - generic [ref=f9e2160]:
                    - generic [ref=f9e2161]:
                      - button "Best Selling" [ref=f9e2165] [cursor=pointer]
                      - button "Save" [ref=f9e2171] [cursor=pointer]
                    - link [aria-hidden] [ref=f9e2176] [cursor=pointer]:
                      - /url: https://www.bestbuy.com/product/roku-43-class-4k-led-smart-rokutv-2026/J3PFCJQHVW/sku/6693110
                  - generic [ref=f9e2178]:
                    - generic [ref=f9e2179]:
                      - generic [ref=f9e2180]: Sponsored
                      - link [ref=f9e2185] [cursor=pointer]:
                        - /url: https://www.bestbuy.com/product/roku-43-class-4k-led-smart-rokutv-2026/J3PFCJQHVW/sku/6693110
                        - heading "Roku - 43\" Class 4K LED Smart RokuTV (2026)" [level=3] [ref=f9e2186]
                    - link [ref=f9e2192] [cursor=pointer]:
                      - /url: https://www.bestbuy.com/product/roku-43-class-4k-led-smart-rokutv-2026/J3PFCJQHVW/sku/6693110#tabbed-customerreviews
                      - generic [ref=f9e2193]:
                        - paragraph [ref=f9e2194]: Rating 4.8 out of 5 stars with 75 reviews
                        - generic [aria-hidden] [ref=f9e2199]: "4.8"
                        - generic [aria-hidden] [ref=f9e2200]: (75 reviews)
                  - generic [ref=f9e2210]:
                    - button "Add to cart" [ref=f9e2217] [cursor=pointer]
                    - generic [ref=f9e2225]:
                      - checkbox "Compare" [ref=f9e2227]
                      - generic [ref=f9e2228] [cursor=pointer]: Compare
              - listitem [ref=f9e2229]
              - listitem [ref=f9e2231]
            - generic [ref=f9e2240]:
              - iframe [ref=f9e2243]:
                - generic:
                  - link [ref=f20e2] [cursor=pointer]:
                    - /url: https://googleads.g.doubleclick.net/pcs/click?xai=AKAOjstf7P5h-lPFDuKtE1R5D_tnf_NF5dbuOJgIvkOPA7p68oJvHKpoSVzSb3j6ArLaKLsFtfeqZJOpsdzqUaYMbxRjXR0BFhCI6hh8GIxt5te4HqlKuvkqiQKrIYJzt9imjYDQleg8ua36T6f70RJ9qqJfpcUW2tNZaKPcJq95dEcKrkRQjLZAwobTpXqj2gc4qsj5T5agT0Mg7Bll9rE9F13j2npi3eZWXxvfQeyuvgzhD3sgB9VQb6p0sOhPJy3vHC0XvpOC_-FNv_GTKRpM0wIGPmof_G4JQP85wimN0oCC9L5cGNBAcME60n--E1OLM33PMhwPWjdskFcKJgxd54N3i6DGreCpMC3hCaiub9TfIS5CJ_sJ_yn24vL6WYHdY32zK4nLKABbgG8nJAGapm8s-Wy0rKeGM7_TUsmgHCrAtfDt9c1fzXv8zsXDbYsLcV3Vd_4DgOdaZKuhyiXL5s0pX2ImtlxM65LJ0Q&sai=AMfl-YQAK9QMjAIDfPg-GFHJdJzv6YSh8E3fgop7mFOoJD9SfTUFb3zz5dTXKAtSoNNisiSfT1yDQoMBcIkVud02si2JuGM22AikUMOARF42V_hK8dd9Lm0xMxlGGvKJwsc-hkGP-3vggECP5gIVDpVlchDwGEpr84OaqmM59uY8rbCogkOp5LvhC4-FXafAXz_4HANRfD2vRnnNtT0Xsus_LVGmtoLW8ygO3FOLlYAfhEVVKGvEn7HZ8AQaRwMGGNOGtUKN7t2ySOiznTlRlJgKxhYo-LdtPEozEepupLGX6QdC3UZYPDJmA3S7AbxmM3YKSW7DL9RYB7yNFoBmyMfeNwmfMDFj7Hav3z4KtaMPWeH8_zrHbbDenCJdsJuLgFPwfjrU-MzmPiJNNAxjcChl7OlVdynkNwj42VjEFOqWpR1WqMzvhk12VKcx9wocrO_xgYRPrUyv&sig=Cg0ArKJSzK4N7qO2e9xG&fbs_aeid=%5Bgw_fbsaeid%5D&adurl=https://www.bestbuy.com/site/searchpage.jsp%3Fid%3Dpcat17071%26qp%3Dbbyonly_facet%253DSold%2B%2526%2Bshipped%2Bby%257EBest%2BBuy%255Ebrand_facet%253DBrand%257ELG%255Etelevisiontype_facet%253DTelevision%2Btype%257EOLED%255Econdition_facet%253DCondition%257ENew%255Ecurrentoffers_facet%253DCurrent%2BDeals%257EOn%2BSale%26st%3Dtv
                  - iframe
              - text: Sponsored
            - list [ref=f9e2248]:
              - listitem [ref=f9e2249]
              - listitem [ref=f9e2253]
              - listitem [ref=f9e2255]
            - list [ref=f9e2261]:
              - listitem [ref=f9e2262]
              - listitem [ref=f9e2264]
              - listitem [ref=f9e2266]
            - generic [ref=f9e2279]:
              - iframe [ref=f9e2282]:
                - generic:
                  - link [ref=f21e2] [cursor=pointer]:
                    - /url: https://googleads.g.doubleclick.net/pcs/click?xai=AKAOjstMW9PCftDbEEaxpeWaIQh1tF40vepckqn4MWywTAWlGEzhFb8gKSOFwNGL9e84bcFmPttYFPy22fMcRXf_rhNfkzCsI3_BHNzCOC5BAKqf-XwXkleUgaFuGsPttdK1dsvwSqS8YOI-gB-VOLpDg0foaH4JiCPJ0_do3-s_Y8_OSauXb38wdkm_vfNcD1meMJLOYSL4fqZM6NIfJdoojYzdrnLdyi-9iCNNVsRRn5kifBVazPgAInoAm1EmtB5LpYbAC_xe3LapS_v94NL--Xbw_mNcEX1LFkuFMNXL2Zntsn9nJdPIqsb3VToQ78_Up9jQzhPr40h4cfP4TXaSsVmToocy1ecNC5gs5hYmNBnF454uk8kwupyv8QsME8riYBuH1ev-dSfpsNZJMl6KN2EFzUQuEoMB8vkHnn8ujehNTTy3fafomWnXy0-uupaI9U5ZQs2H_V1yolw2d7SbmwR0wkuYG3d3Qxgo6w&sai=AMfl-YRJCX80HoJyALmavN9PulSgABE23OKnt7UL_ngf1Lp0sTXdqrjGeSzqb-K0luHvHDhg8itV_u7siTgSBkz06ry9kceWmBS2roFe7jOlLTCp1dRtv-bUnEcV5ET1hB4fN50Q85oPnDYAyqokA9XWXlSH_Focu9BAl4trIZazRK4LpglgLmofHoRlVhmDXh-K2IQMGvniPYU9uz4ME8vy3_1YJP8NLoKznVgrgWVz9-MIw0uRAyQQxcZ7yr7ki68TGsPCPi0GUtbNYaxWizczcSsYWws5bTEKsjspE5aGDaba-uZJaOdiGVq7k1in7UwnBiNRXqF2hEann2ohR1AZITz5e0uHka_aFOvmjGsNiITfDcxG44Q2AfoPeeQLRzk3yH47Oj73JzvglHA-kR0YfWtrluRBRDPhQMqHV9YiH7j8UgsJ17aAmNehWQpJLqdwCQmcPhYfVg&sig=Cg0ArKJSzD_gDxTtiFUd&fbs_aeid=%5Bgw_fbsaeid%5D&adurl=https://www.bestbuy.com/site/searchpage.jsp%3Fid%3Dpcat17071%26qp%3Dbbyonly_facet%253DSold%2B%2526%2Bshipped%2Bby%257EBest%2BBuy%255Ebrand_facet%253DBrand%257ELG%255Econdition_facet%253DCondition%257ENew%255Everticalresolution_facet%253DResolution%257E4K%2B%25282160p%2529%255Ecurrentoffers_facet%253DCurrent%2BDeals%257EOn%2BSale%26st%3Dtv
                  - iframe
              - text: Sponsored
            - list [ref=f9e2287]:
              - listitem [ref=f9e2288]
              - listitem [ref=f9e2292]
              - listitem [ref=f9e2296]
            - list [ref=f9e2302]:
              - listitem [ref=f9e2303]
              - listitem [ref=f9e2305]
              - listitem [ref=f9e2307]
            - list [ref=f9e2313]:
              - listitem [ref=f9e2314]
              - listitem [ref=f9e2316]
              - listitem [ref=f9e2320]
            - list [ref=f9e2326]:
              - listitem [ref=f9e2327]
              - listitem [ref=f9e2329]
              - listitem [ref=f9e2331]
          - generic [ref=f9e2334]:
            - generic [ref=f9e2336]: 18 of 4052 products
            - generic [ref=f9e2337]:
              - link [aria-hidden] [ref=f9e2338] [cursor=pointer]:
                - /url: /site/searchpage.jsp?browsedCategory=pcmcat1690836748285&cp=2&id=pcat17071&st=pcmcat1690836748285_categoryid%24abcat0100000
              - button "Show more" [ref=f9e2339] [cursor=pointer]
      - generic [ref=f9e2346]:
        - generic [ref=f9e2355]:
          - iframe [ref=f9e2358]:
            - generic [ref=f23e1]:
              - img [ref=f23e5] [cursor=pointer]
              - iframe
          - text: Sponsored
        - generic [ref=f9e2366]:
          - iframe [ref=f9e2369]:
            - generic [ref=f22e1]:
              - img [ref=f22e5] [cursor=pointer]
              - iframe
          - text: Sponsored
        - generic [ref=f9e2377]:
          - iframe [ref=f9e2380]:
            - generic:
              - link [ref=f19e2] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/pcs/click?xai=AKAOjssMR8C97G2nsQ8iR7EZUnVo2Jpk27aiJQa_sCitYkSQ94cXBhAmz2BDHdPG8YZVy_I-JzNIkwGktnyL3gzyd1JidfBPyrlT3bamha78tUzj7PuBjXdLTMWpH047E8n_f_llAyTfSzqYBsM1yq3NRMMKHz9MyejEHZLHbLPdRRwiHZnofit9YXQaob-SS7hGR5T8Z6sjAII6mnNAJyKGSbLVS0OBb8XvDMFsoP4IkzBq5W92uoMhLuJEgVQBG-WFmdcWy45cyZNvQJNO2A8NqDF3lSX77qNrQAmT2mooMsUIGnC8g-s-Pxex9ONwhTuxTBeNCUqjxPo0oEYJCMuQBHJvzxsUNNKg_ztFOAswXHHFmaL2k0hBx4y2V9Dunyq9Oozs-BG8nTjXdmBuBLkTKobPx4hDQ3ZB4zVknZRkFJzlq0BhRVNMtCS3O3_5xTAYH3gVUwhTSXvA1C80PaCOd-RxPtanjW4DTnpIng&sai=AMfl-YTl9F9HBZiLNQHUSeFfp5xBCKCDnBTi6Zh-svOfkAhzV1dJPus58t9OSNrHeK_qELKfTagKERoVpOgJ9_p_j80C0SFyM9jbE-ezxwhh_j0lEOVDqFtZC_Oei5e-5ygnSXQ_H-vQVvnk92Q47bQDQ_Vtl2Ere2njqCsLJaUQp4YxoBkbIuf3w0-rKWNDQTdntbs6oL6KhjKyj6rMKSr3yBpLaG6d9N_stMgO4tPE22x3inOM3GL_mDeGMoejd37ngq94DDHnmS8AEN3D5IJn_hvJc90_hcW9U09tAVkMfrOINCy3Cp0JOhYL313BsAyc1RR3eP3XWXJw-AywafiTs2W20q2UmNQIe3U6CC_ucqim8_bKHJshj4X50xNEIpzz61uJ6J8UzulHsDnDd4yOC2rpR5wuxoFnZ9s8-W45i6LntIIDsKnGCXcWLu41Wdt0X6QNzA1i&sig=Cg0ArKJSzH_tP6qMMm_u&fbs_aeid=%5Bgw_fbsaeid%5D&adurl=https://www.bestbuy.com/site/searchpage.jsp%3Fid%3Dpcat17071%26qp%3Dbbyonly_facet%253DSold%2B%2526%2Bshipped%2Bby%257EBest%2BBuy%255Ebrand_facet%253DBrand%257ELG%255Etelevisiontype_facet%253DTelevision%2Btype%257EOLED%255Econdition_facet%253DCondition%257ENew%255Ecurrentoffers_facet%253DCurrent%2BDeals%257EOn%2BSale%26st%3Dtv
              - iframe
          - generic [ref=f9e2381]: Sponsored
  - alert [ref=f9e2384]
```

# Test source

```ts
  1   | const { test, expect } = require('@playwright/test');
  2   | 
  3   | test('Test Best Buy ecommerce', async ({ page }) => {
  4   | 
  5   |     test.setTimeout(120000);
  6   | 
  7   |     // Navigate to Top Deals
  8   |     await page.goto('https://www.bestbuy.com/top-deals',
  9   |         { waitUntil: 'domcontentloaded' }
  10  |     );
  11  | 
  12  |     // Click TV & Home Theater
  13  |     await page.getByRole('link', { name: /TV & Home Theater/i }).click();
  14  | 
  15  |     // Wait for page to load completely
> 16  |     await page.waitForLoadState('networkidle');
      |                ^ Error: page.waitForLoadState: Test timeout of 120000ms exceeded.
  17  | 
  18  |     // Wait for Deals section to render
  19  |     const valueDealsPanel = page.locator(
  20  |         'div[role="tabpanel"][id="Value-Deals-DOLLAR 100 TO 200"]'
  21  |     );
  22  | 
  23  |     await expect(valueDealsPanel).toBeAttached({ timeout: 30000 });
  24  | 
  25  |     // Wait for product Add To Cart button
  26  |     const addToCartButton =
  27  |         page.getByTestId('plp-add-to-cart-6693110');
  28  | 
  29  |     await expect(addToCartButton).toBeVisible({
  30  |         timeout: 30000});
  31  | 
  32  |     await addToCartButton.click();
  33  | 
  34  |     // Go to Cart
  35  |     await page.getByRole('link', {
  36  |         name: /Go to cart/i
  37  |     }).click();
  38  | 
  39  |     // Checkout
  40  |     await page.getByTestId('checkout__btn').click({
  41  |         timeout: 30000
  42  |     });
  43  | 
  44  |     // Continue As Guest
  45  |     await page.getByRole('button', {
  46  |         name: /Continue as Guest/i
  47  |     }).click();
  48  | 
  49  |     // Email
  50  |     await page.getByRole('textbox', {
  51  |         name: /Email address/i
  52  |     }).fill('test432@bestbuy.com');
  53  | 
  54  |     // First phone attempt
  55  |     await page.getByRole('textbox', {
  56  |         name: /Phone number/i
  57  |     }).fill('763-422-377');
  58  | 
  59  |     await page.getByRole('button', {
  60  |         name: /^Continue$/
  61  |     }).click();
  62  | 
  63  |     // Correct phone number
  64  |     await page.getByRole('textbox', {
  65  |         name: /Phone number/i
  66  |     }).fill('763-422-3777');
  67  | 
  68  |     await page.getByRole('button', {
  69  |         name: /^Continue$/
  70  |     }).click();
  71  | 
  72  |     // Shipping information
  73  |     await page.getByRole('textbox', {
  74  |         name: /First name/i
  75  |     }).fill('Dan');
  76  | 
  77  |     await page.getByRole('textbox', {
  78  |         name: /Last name/i
  79  |     }).fill('Jon');
  80  | 
  81  |     await page.getByRole('textbox', {
  82  |         name: /Address/i
  83  |     }).fill('7601 Penn Ave');
  84  | 
  85  |     // Address autocomplete
  86  |     await page.getByRole('button', {
  87  |         name: /Penn Ave S Minneapolis/i
  88  |     }).click();
  89  | 
  90  |     await page.getByRole('button', {
  91  |         name: /^Continue$/
  92  |     }).click();
  93  | 
  94  |     // Payment Information
  95  |     await page.getByRole('textbox', {
  96  |         name: /Card number/i
  97  |     }).fill('4012000077777777');
  98  | 
  99  |     await page.getByRole('textbox', {
  100 |         name: /Expiration date/i
  101 |     }).fill('12/30');
  102 | 
  103 |     await page.getByRole('textbox', {
  104 |         name: /Security code/i
  105 |     }).fill('511');
  106 | 
  107 |     // Place Order
  108 |     await page.getByTestId('SideColumn')
  109 |         .getByRole('button', {
  110 |             name: /Place order/i
  111 |         })
  112 |         .click();
  113 | 
  114 |     // Verify Error Message
  115 |     await expect(
  116 |         page.getByText('Unfortunately, we were unable')
```
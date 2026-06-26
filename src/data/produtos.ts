export interface Produto {
  id: string;
  codigo: string;
  nome: string;
  marca: string;
  categoria: string;
  subcategoria: string;
  descricao: string;
  especificacoes: string[];
  vantagens: string[];
  tags: string[];
  imagem: string;
}

// ------------------------------------------------------------------
// CDN helpers
// ------------------------------------------------------------------
const mkImg = (model: string) =>
  `https://fi.makitamedia.com/images/3_Makita/301_machines/3011_a_GS1/30120_JPG_zoom/${model}_C2L0.jpg`;

const bsImg = (article: string) =>
  `https://media.bosch-pt.com/image/upload/f_auto,q_auto/v1/product-master/full/${article}_001.jpg`;

// ------------------------------------------------------------------
// imagensProdutos — mapeamento código → URL de imagem real
// ------------------------------------------------------------------
export const imagensProdutos: Record<string, string> = {

  // ── MAKITA – Furadeiras / Parafusadeiras a Bateria ──────────────
  "DHP482":  "https://storagesitemakita.blob.core.windows.net/arquivos/DHP482%20001027839.jpg",
  "DHP484":  mkImg("DHP484"),
  "DHP486":  "https://storagesitemakita.blob.core.windows.net/arquivos/DHP486%20004044518.jpg",
  "DHP487":  "https://storagesitemakita.blob.core.windows.net/arquivos/DHP487%20001061248.jpg",
  "DDF453":  mkImg("DDF453"),
  "DDF484":  "https://storagesitemakita.blob.core.windows.net/arquivos/DDF484%20001025021.jpg",
  "DHP453":  mkImg("DHP453"),

  // ── BOSCH – Furadeiras / Parafusadeiras a Bateria ───────────────
  "GSB 18V-55":    "https://images.tcdn.com.br/img/img_prod/736567/parafusadeira_furadeira_de_impacto_a_bateria_18v_sem_bateria_sem_carregador_bosch_gsb18v_50sb_4751_1_bb2cd11dd1212738824f9a404fc69381_20230816180702.jpg",
  "GSB 185-LI":    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWRnzWBEKwFuDri4H6_Hc71WbF30HmmHKd4A&s",
  "GSR 18V-55":    "https://images.tcdn.com.br/img/img_prod/736567/parafusadeira_furadeira_de_impacto_a_bateria_18v_sem_bateria_sem_carregador_bosch_gsb18v_50sb_4751_1_bb2cd11dd1212738824f9a404fc69381_20230816180702.jpg",
  "GSR 180-LI":    "https://static.loja.soldasbrasil.com.br/public/lojasoldasbrasil/imagens/produtos/parafusadeira-furadeira-bosch-gsr-180-li-18v-2-baterias-e-maleta-6675837c4f855.jpg",
  "GSB 18V-21":    "https://d1go2zhvg0xf9z.cloudfront.net/Custom/Content/Products/45/46/45469_parafusadeira-furadeira-impacto-18v-wireless-gsb-18v-ec-bosch_z1_637774184121574094.webp",
  "GSR 18V-28":    "https://m.media-amazon.com/images/I/51R9CIuul-L.jpg",
  "GSB 18V-150 C": "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/192335/GSB-18V-150-C_-3-.jpg?v=638890459034730000",

  // ── MAKITA – Chaves / Parafusadeiras de Impacto a Bateria ───────
  "DTD152":  mkImg("DTD152"),
  "DTD154":  mkImg("DTD154"),
  "DTW285":  "https://m.media-amazon.com/images/I/71T2Pa-TjzL.jpg",
  "DTW300":  mkImg("DTW300"),
  "DTD171":  mkImg("DTD171"),
  "DTW700":  mkImg("DTW700"),
  "DTW1001": mkImg("DTW1001"),

  // ── BOSCH – Chaves de Impacto a Bateria ─────────────────────────
  "GDX 18V-200":   "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/192977/GDX-18V-200_1000PX--1-.jpg?v=638893976669270000",
  "GDX 180-LI":    "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/189857/GDX-180-LI--1-.jpg?v=638882746423830000",
  "GDS 18V-300":   "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMfaZNs5c40ClQofnYc4UVh4RVtzqpqR-Ehg&s",
  "GDS 18V-400":   "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/192989/06019K00E1-000_02.jpg?v=638893978029600000",
  "GDS 18V-1000":  "https://www.basakhirdavat.com/shop/bz/73/myassets/products/384/bosch-professional-gds-18v-1000-darbeli-somun-sikma-makinesi-aku-ve-sarj-cihazi-yoktur-19018.jpeg?revision=1780013277",
  "GDS 18V-1050 H":"https://boschferramentasbrasil.vtexassets.com/arquivos/ids/191533/GDS-18V-1050H_-1-.jpg?v=638888861275530000",
  "GDX 18V-EC":    "https://http2.mlstatic.com/D_833845-MLA97349209349_112025-C.jpg",

  // ── MAKITA – Serras a Bateria ────────────────────────────────────
  "DHS680":  mkImg("DHS680"),
  "DHS782":  mkImg("DHS782"),
  "DHS660":  mkImg("DHS660"),
  "DJR187":  mkImg("DJR187"),
  "DJR189":  mkImg("DJR189"),
  "DJR147":  "/img-catalog/DJR147.jpg",
  "DLS600":  mkImg("DLS600"),
  "DLS0815": "https://http2.mlstatic.com/D_NQ_NP_741285-MLA99995334691_112025-O.webp",
  "DLS714":  "https://makita.in/wp-content/uploads/2019/12/DLS714.jpg",
  "DSP600":  mkImg("DSP600"),
  "DSP600Z": "https://storagesitemakita.blob.core.windows.net/arquivos/DSP600Z.jpg",

  // ── BOSCH – Serras a Bateria ─────────────────────────────────────
  "GKS 18V-57":  "https://www.bosch-professional.com/pt/pt/ocsmedia/214391-54/application-image/1434x828/serra-circular-sem-fio-pro-gks-18v-57-g-06016a2101.png",
  "GKS 18V-68":  "https://bshstore.vtexassets.com/arquivos/ids/248465/Serra-Circular-GKS-18V-68-GC-Brushless-1800W-18V-SB---Disco-S6822.jpg?v=639074643101570000",
  "GKS 185-LI":  "https://www.bosch-professional.com/ao/pt/ocsmedia/384186-54/application-image/1434x828/serra-circular-sem-fio-pro-gks-185-li-06016c1221.png",
  "GST 18V-LI":  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_aQZkbFKuHRBCqTnKFJF1lDoZ32bBcmnVsA&s",
  "GST 185-LI":  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZvsANyz3PIUj4A6qxzytLdwN09fNWoG7YLw&s",
  "GCM 18V-305": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdqZrs_lbAa_tY4n9CZq6dnpw6Upd32K4w7g&s",
  "GSA 18V-LI":  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWEhOQ5mpKLdhY7Ykgh2NqSFQK99NHTHD5HQ&s",
  "GSA 18V-28":  "https://www.bosch-professional.com/pt/pt/ocsmedia/374256-54/application-image/1434x828/serra-sabre-sem-fio-pro-gsa-18v-28-06016c0000.png",
  "GSA 18V-LI C":"https://www.bosch-professional.com/ao/en/ocsmedia/45795-54/application-image/1434x828/cordless-reciprocating-saw-pro-gsa-18v-li-060164j000.png",

  // ── MAKITA – Esmerilhadeiras / Politrizes a Bateria ─────────────
  "DGA452":  mkImg("DGA452"),
  "DGA454":  mkImg("DGA454"),
  "DGA456":  "/img-catalog/DGA456.jpg",
  "DGA516":  "/img-catalog/DGA516.jpg",
  "DGA519":  mkImg("DGA519"),
  "DGA700":  mkImg("DGA700"),
  "DGA900":  mkImg("DGA900"),

  // ── BOSCH – Esmerilhadeiras a Bateria ────────────────────────────
  "GWS 18V-10":     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZd0wPDPRgFvSO04qwojtzh-fXBtRoTtRzdQ&s",
  "GWS 18-125 V-LI":"https://extinsolda.agilecdn.com.br/79007_1.jpg",
  "GWS 180-LI":     "https://extinsolda.agilecdn.com.br/82137_1.jpg",
  "GWS 18V-15 SC":  "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/193076-800-auto?v=638894114067970000&width=800&height=auto&aspect=true",
  "GWS 185-LI":     "https://http2.mlstatic.com/D_NQ_NP_2X_941556-MLA99966360525_112025-F.webp",
  "GWS 18V-125 SC": "https://www.bosch-professional.com/br/pt/ocsmedia/295501-54/application-image/1434x828/esmerilhadeira-angular-a-bateria-pro-gws-18v-10-pc-06019g3e0a.png",
  "GWX 18V-10 SC":  "https://www.bosch-professional.com/fr/fr/ocsmedia/285621-54/application-image/1434x828/meuleuse-angulaire-sans-fil-avec-x-lock-pro-gwx-18v-10-sc-06017b0401920.png",

  // ── MAKITA – Furadeiras de Impacto / Marteletes a Bateria ───────
  "DHR171":  mkImg("DHR171"),
  "DHR183":  mkImg("DHR183"),
  "DHR202":  mkImg("DHR202"),
  "DHR242":  mkImg("DHR242"),
  "DHR243":  mkImg("DHR243"),
  "DHR263":  mkImg("DHR263"),

  // ── BOSCH – Marteletes a Bateria ─────────────────────────────────
  "GBH 18V-20":      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPP8TOk7EMXoBLEU7CuHrprsqjwCzbyUd74w&s",
  "GBH 18V-21":      "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/193088-800-auto?v=638894115411300000&width=800&height=auto&aspect=true",
  "GBH 18V-26":      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgEQavvflXM9KeCexCSvZ4F4fQ9jhoowO-9w&s",
  "GBH 36 V-LI Plus":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqr8UUIYxATAxmPqfGCFcIV7rAvWx-obPXew&s",

  // ── MAKITA – Multiferramentas a Bateria ─────────────────────────
  "DTM50":  mkImg("DTM50"),
  "DTM51":  mkImg("DTM51"),
  "DTM52":  mkImg("DTM52"),
  "DTM53":  mkImg("DTM53"),
  "DTM54":  "https://storagesitemakita.blob.core.windows.net/arquivos/DTM53%20001054253.jpg",
  "DBO180": mkImg("DBO180"),

  // ── BOSCH – Multiferramentas a Bateria ───────────────────────────
  "GOP 18V-28":  "https://leaoferramentas.agilecdn.com.br/3820-1_1.jpg",
  "GOP 185-LI":  "https://http2.mlstatic.com/D_NQ_NP_789714-MLB86265832377_062025-O.webp",
  "GOP 18V-EC":  "https://maquifer.cdn.magazord.com.br/img/2022/12/produto/1316/1.jpg?ims=600x600",
  "GOP 12V-28":  "https://m.media-amazon.com/images/I/51AiOTBm30L.jpg",
  "GOS 18V-LI":  "https://static.loja.soldasbrasil.com.br/public/lojasoldasbrasil/imagens/produtos/chave-de-impacto-a-bateria-bosch-gds-18v-li-18v-sb-6515c87ee0b85.jpg",
  "GVB 18V-70":  "https://m.media-amazon.com/images/I/71+KrXorfYL._AC_UF894,1000_QL80_.jpg",
  "GOP 10.8V-28":"https://m.media-amazon.com/images/I/71+KrXorfYL._AC_UF894,1000_QL80_.jpg",

  // ── MAKITA – Aspiradores / Sopradores a Bateria ─────────────────
  "DUB185":  mkImg("DUB185"),
  "DUB186":  mkImg("DUB186"),
  "DUB362":  mkImg("DUB362"),
  "DUB148":  "https://storagesitemakita.blob.core.windows.net/arquivos/DUB184Z.jpg",
  "DCL180":  mkImg("DCL180"),
  "DCL184":  mkImg("DCL184"),
  "DCL500":  "https://http2.mlstatic.com/D_Q_NP_803642-MLA99478841816_112025-O.webp",
  "DVC350":  mkImg("DVC350"),
  "DVC861":  "https://m.media-amazon.com/images/I/51eiwNSOjFL._AC_UF894,1000_QL80_.jpg",

  // ── BOSCH – Aspiradores / Sopradores a Bateria ───────────────────
  "GAS 18V-10 L":        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROjIREtK-kssAVtOGkt-ykH5rKRwTYcoflew&s",
  "GAS 18V-LI":          "https://www.bosch-professional.com/binary/ocsmedia/optimized/750x422/o264065v54_GAS18V-1_dyn_01_1.png",
  "GAS 18V-1":           "https://www.bosch-professional.com/binary/ocsmedia/optimized/750x422/o264065v54_GAS18V-1_dyn_01_1.png",
  "GBL 18V-120":         "https://www.bosch-professional.com/ao/pt/ocsmedia/261436-54/application-image/1434x828/soprador-sem-fio-pro-gbl-18v-120-06019f5100.png",
  "GBL 18V-120 D":       "https://www.bosch-professional.com/ao/pt/ocsmedia/261436-54/application-image/1434x828/soprador-sem-fio-pro-gbl-18v-120-06019f5100.png",
  "GHG 180 LI":          "https://www.bosch-professional.com/br/pt/ocsmedia/275868-54/application-image/full/soprador-termico-pro-ghg-180-060194d0d0.png",
  "GAS 18V-Li Professional": bsImg("06019C6002"),

  // ── MAKITA – Baterias 18V LXT ────────────────────────────────────
  "BL1815N": mkImg("BL1815N"),
  "BL1830B": mkImg("BL1830B"),
  "BL1840B": mkImg("BL1840B"),
  "BL1850B": mkImg("BL1850B"),
  "BL1860B": mkImg("BL1860B"),
  "DC18RC":  mkImg("DC18RC"),
  "DC18RD":  mkImg("DC18RD"),
  "DC18SF":  mkImg("DC18SF"),

  // ── MAKITA – Baterias 40V XGT ────────────────────────────────────
  "BL4020":  mkImg("BL4020"),
  "BL4025":  mkImg("BL4025"),
  "BL4040":  mkImg("BL4040"),
  "BL4050F": mkImg("BL4050F"),
  "BL4080F": mkImg("BL4080F"),
  "DC40RA":  mkImg("DC40RA"),
  "DC40RB":  mkImg("DC40RB"),

  // ── MAKITA – Baterias 12V / 14.4V ───────────────────────────────
  "BL1015":  mkImg("BL1015"),
  "BL1021B": mkImg("BL1021B"),
  "BL1041B": mkImg("BL1041B"),
  "DC10SB":  mkImg("DC10SB"),
  "BL1415":  mkImg("BL1415"),
  "BL1430B": mkImg("BL1430B"),
  "BL1460B": mkImg("BL1460B"),

  // ── BOSCH – Baterias 18V ─────────────────────────────────────────
  "GBA 18V 2.0Ah":      "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/170884-800-auto?v=637891724709970000&width=800&height=auto&aspect=true",
  "GBA 18V 3.0Ah":      "/img-catalog/Bosch_GBA_18V_3_0Ah.jpg",
  "GBA 18V 4.0Ah":      "/img-catalog/Bosch_GBA_18V_4_0Ah.jpg",
  "GBA 18V 5.0Ah":      "/img-catalog/Bosch_GBA_18V_5_0Ah.jpg",
  "GBA 18V 6.0Ah":      "/img-catalog/Bosch_GBA_18V_6_0Ah.jpg",
  "GAL 1830 W":         bsImg("1600A003NG"),
  "GAL 18V-20":         "/img-catalog/Bosch_GAL_18V_20.jpg",
  "GAL 18V-40":         "/img-catalog/Bosch_GAL_18V_40.jpg",
  "GAL 18V-80":         "/img-catalog/Bosch_GAL_18V_80.jpg",
  "GAL 18V-160 C":      "https://www.bosch-professional.com/binary/ocsmedia/optimized/750x422/o428114v54_gal_18v-160_ampshare_dyn.png",
  "GAL 1880 CV":        bsImg("1600A005B4"),
  "ProCORE18V 4.0Ah":   "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/196667/1600A016GB-000_01.jpg?v=639047713698130000",
  "ProCORE18V 5.5Ah":   "https://www.bosch-professional.com/ma/en/ocsmedia/395627-54/application-image/1434x828/battery-pack-pro-procore18v-5-5ah-1600a02149.png",
  "ProCORE18V 8.0Ah":   "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/191469-800-auto?v=638888805403330000&width=800&height=auto&aspect=true",
  "ProCORE18V 12.0Ah":  "https://www.bosch-professional.com/pt/pt/ocsmedia/398981-117/application-image/1434x828/bateria-pro-procore18v-12-0ah-1600a016gu.jpg",
  "BHZUB1830":          bsImg("1600A01L3D"),

  // ── BOSCH – Baterias 12V ─────────────────────────────────────────
  "GBA 12V 2.0Ah":  "https://lfmaquinaseferramentas.vtexassets.com/arquivos/ids/244777/bateria-de-ions-de-litio-bosch-gba-12v-2ah_03.jpg?v=638652256252130000",
  "GBA 12V 3.0Ah":  "https://sydneytools.co.nz/assets/images/products/8/5/3/3/8533/6362810408CDDEA8BC70549C0C6EA13E542FBFFAB5FAFBFB39B7438691A77E34.jpeg",
  "GBA 12V 6.0Ah":  bsImg("1600A00X7H"),
  "GBA 10.8V 2.0Ah":bsImg("1600A016BH"),
  "GBA 10.8V 4.0Ah":bsImg("1600A00X7H"),
  "GAL 12V-20":     "https://www.bosch-professional.com/br/pt/ocsmedia/313978-54/application-image/full/carregador-pro-gal12v-20-1600a021kl.png",
  "GAL 12V-40":     "https://www.bosch-professional.com/in/en/ocsmedia/286535-54/application-image/full/charger-pro-gal-12v-40-1600a01b8x.png",

  // ── MAKITA – Furadeiras Elétricas (fio) ─────────────────────────
  "HP1630":  mkImg("HP1630"),
  "HP1631":  "https://fi.makitamedia.com/images/3_Makita/301_machines/3011_a_GS1/30120_JPG_zoom/HP1631_C2L0.jpg",
  "HP1641":  "https://acasadosmacacos.vtexassets.com/arquivos/ids/174065/Furadeira-HP1640-Makita--1-.jpg?v=637435690954200000",
  "HP1801":  "https://m.media-amazon.com/images/I/61X4fqMVPTL._AC_UF894,1000_QL80_.jpg",
  "HP2010N": "https://fi.makitamedia.com/images/3_Makita/301_machines/3011_a_GS1/30120_JPG_zoom/HP2010N_C2C0.jpg",
  "HP2051F": mkImg("HP2051F"),
  "HP2071":  mkImg("HP2071"),
  "HP0300":  mkImg("HP0300"),
  "M0801B":  "/img-catalog/M0801B.jpg",

  // ── BOSCH – Furadeiras Elétricas ─────────────────────────────────
  "GSB 10 RE":   "https://www.bosch-professional.com/in/en/ocsmedia/7669-54/application-image/1434x828/impact-drill-pro-gsb-10-re-06012161f4.png",
  "GSB 13 RE":   "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/191137-800-auto?v=638888039491800000&width=800&height=auto&aspect=true",
  "GSB 16 RE":   "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/191091/06012B90D0-000_01.png?v=638888036586070000",
  "GSB 21-2 RE": "https://www.bosch-professional.com/pt/pt/ocsmedia/51967-54/application-image/1434x828/berbequim-de-percussao-pro-gsb-21-2-rct-060119c700.png",
  "GSR 6-25 TE": "https://antferramentas.vtexassets.com/arquivos/ids/155436/Parafusadeira-GSR-6-25-TE-BOSCH.jpg?v=635157032171900000",
  "GSR 6-45 TE": "https://voceconstroi.fbitsstatic.net/img/p/parafusadeira-para-drywall-bosch-gsr-6-25-te-127v-701w-69349/255929.jpg?w=1000&h=1000&v=202502191855",
  "GSB 550":     "https://www.bosch-professional.com/br/pt/ocsmedia/295707-54/application-image/1434x828/parafusadeira-e-furadeira-de-impacto-pro-gsb-550-06011b60d0.png",
  "GSB 600 RE":  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqyHiahg-PuOVtLIeZaNWqvnR6Pa53zPOM_Q&s",
  "GSB 750 RE":  "https://www.bosch-professional.com/in/en/ocsmedia/396105-54/application-image/full/impact-drill-pro-gsb-600-06011a03f0.png",

  // ── MAKITA – Esmerilhadeiras Elétricas ───────────────────────────
  "GA4530":  mkImg("GA4530"),
  "GA5030":  mkImg("GA5030"),
  "GA6030":  "/img-catalog/GA6030.jpg",
  "GA7020":  mkImg("GA7020"),
  "GA9020":  mkImg("GA9020"),
  "9557HN":  mkImg("9557HN"),
  "9558HN":  mkImg("9558HN"),

  // ── BOSCH – Esmerilhadeiras Elétricas ────────────────────────────
  "GWS 700":        "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/189726-800-auto?v=638881054450930000&width=800&height=auto&aspect=true",
  "GWS 750":        "https://www.bosch-professional.com/binary/ocsmedia/optimized/750x422/o211995v54_P_K_GWS_750_dyn.png",
  "GWS 850 C":      "https://www.bosch-professional.com/br/pt/ocsmedia/293815-54/application-image/full/esmerilhadeira-angular-pro-gws-850-06013775d0.png",   // corrigido: removido zero extra (era 0601378C900)
  "GWS 7-125":      "https://www.bosch-professional.com/pt/pt/ocsmedia/318248-54/application-image/1434x828/rebarbadora-gws-7-125-professional-0601388108.png",
  "GWS 9-125":      "https://www.bosch-professional.com/ao/pt/ocsmedia/256526-54/application-image/full/rebarbadora-pro-heavy-duty-gws-9-125-06013960k7.png",
  "GWS 13-125 CI":  "https://m.media-amazon.com/images/I/61cMyE3h5iL.jpg",
  "GWS 2000":       "https://www.bosch-professional.com/binary/ocsmedia/optimized/full/o294953v54_0824-1500px-GWS2000.png",

  // ── MAKITA – Serras Elétricas ────────────────────────────────────
  "HS7600":  mkImg("HS7600"),
  "HS7601":  mkImg("HS7601"),
  "HS6601":  mkImg("HS6601"),
  "HS7100":  mkImg("HS7100"),
  "5008M":   "https://storagesitemakita.blob.core.windows.net/arquivos/5008MG.jpg",
  "5007MG":  "https://storagesitemakita.blob.core.windows.net/arquivos/5007MG.jpg",
  "LS1040":  mkImg("LS1040"),
  "LS1018L": mkImg("LS1018L"),
  "LS1016L": mkImg("LS1016L"),
  "LS1013":  mkImg("LS1013"),
  "LS1216L": mkImg("LS1216L"),
  "LS0815":  "https://storagesitemakita.blob.core.windows.net/arquivos/LS0815FL.jpg",
  "LS0714":  mkImg("LS0714"),

  // ── BOSCH – Serras Elétricas ─────────────────────────────────────
  "GKS 190":    "https://www.bosch-professional.com/in/en/ocsmedia/64925-54/application-image/full/hand-held-circular-saw-pro-gks190-06016230f1.png",
  "GKS 65 GCE": "https://www.bosch-professional.com/pt/pt/ocsmedia/88690-54/application-image/1434x828/serra-circular-manual-gks-65-gce-professional-0601668900.png",
  "GKS 85":     "https://www.bosch-professional.com/binary/ocsmedia/optimized/750x422/o42391v54_f4gd7040_GKS_85.png",
  "GKS 600":    "https://www.bosch-professional.com/pl/pl/ocsmedia/246407-54/application-image/1434x828/pilarka-tarczowa-pro-gks-600-06016a9020.png",
  "GKS 7 1/4":  bsImg("0601519000"),
  "GKS 24 V":   bsImg("0601575900"),
  "CS 10":      "https://www.boschtools.com/us/en/ocsmedia/136691-947/application-image/720x410/circular-saws-cs10-0601672072.png",
  "GCM 10 S":   "https://static.reposicaoonline.com.br/public/reposicaoonline/imagens/produtos/9341999178ee9a89817a77cb0b29934b.jpg",
  "GCM 12 GDL": "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/191062/0601B236E0-000_01.png?v=638888031805070000",
  "GCM 10 MX":  "https://www.bosch-professional.com/br/pt/ocsmedia/376162-54/application-image/full/serra-de-esquadria-pro-gcm-10x-0601b150e0.png",
  "GCM 305":    "https://www.bosch-professional.com/pt/pt/ocsmedia/402446-54/application-image/1434x828/serra-de-cortes-transversais-e-de-meia-esquadria-pro-gcm-305-254-d-0601b49100.png",
  "GCM 8 SJL":  "https://www.bosch-professional.com/pt/pt/ocsmedia/376159-54/application-image/1434x828/serra-de-esquadria-pro-gcm-8-sjl-0601b19100.png",
  "GTS 10 J":   "https://lfmaquinaseferramentas.vtexassets.com/arquivos/ids/195358-800-800?v=637782019338600000&width=800&height=800&aspect=true",
  // ── MAKITA – Lixadeiras Elétricas ───────────────────────────────
  "BO4556":  mkImg("BO4556"),
  "BO4557":  mkImg("BO4557"),
  "BO5030":  mkImg("BO5030"),
  "BO5031":  mkImg("BO5031"),
  "BO6030":  mkImg("BO6030"),
  "BO6040":  mkImg("BO6040"),
  "BO3710":  mkImg("BO3710"),
  "9911":    mkImg("9911"),
  "9903":    mkImg("9903"),
  "9404":    mkImg("9404"),
  "9032":    mkImg("9032"),
  "9033":    "https://storagesitemakita.blob.core.windows.net/arquivos/9031.jpg",
  "9924DB":  mkImg("9924DB"),
  "9401":    mkImg("9401"),

  // ── BOSCH – Lixadeiras Elétricas ─────────────────────────────────
  "GSS 140":      "https://www.bosch-professional.com/eg/en/ocsmedia/417578-54/application-image/1434x828/orbital-sander-pro-gss-140-06012a80k1.png",
  "GSS 23 AE":    "https://www.bosch-professional.com/binary/ocsmedia/optimized/750x422/o7170v54_F4gd5094Gss23AeMit.png",
  "GEX 125-1 AE": "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/189263-800-auto?v=638875998516730000&width=800&height=auto&aspect=true",
  "GEX 18V-125 Q":"https://www.bosch-professional.com/pt/pt/ocsmedia/586419-54/application-image/1434x828/lixadeira-excentrica-sem-fio-pro-gex-18v-125-0601372200.png",
  "GBS 600":      "https://www.bosch-professional.com/ao/pt/ocsmedia/396105-54/application-image/full/berbequim-de-percussao-pro-gsb-600-06011a03ka.png",
  // ── MAKITA – Plainas Elétricas ───────────────────────────────────
  "KP0800":  mkImg("KP0800"),
  "KP0810":  mkImg("KP0810"),
  "KP0810C": mkImg("KP0810C"),
  "KP180":   "https://fi.makitamedia.com/images/3_Makita/301_machines/3011_a_GS1/30120_JPG_zoom/DKP180_C2L0.jpg",
  "KP0800K": mkImg("KP0800K"),
  "1901":    "https://img-cdn.heureka.group/v1/c45012cc-3137-4728-95d3-43415a691710.jpg?width=400&height=400",
  "1911B":   mkImg("1911B"),
  "1912B":   "https://http2.mlstatic.com/D_Q_NP_2X_757068-MLB91987078966_092025-P.webp",
  "2012NB":  mkImg("2012NB"),
  "1806B":   mkImg("1806B"),

  // ── BOSCH – Plainas Elétricas ────────────────────────────────────
  "GHO 26-82 D": "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/174834-800-auto?v=638875999183630000&width=800&height=auto&aspect=true",
  "GHO 40-82 C": "https://www.bosch-professional.com/pt/pt/ocsmedia/4995-54/application-image/1434x828/plainas-pro-gho-40-82-c-060159a760.png",
  "GHO 10-82":   "https://www.bosch-professional.com/binary/ocsmedia/optimized/750x422/o24564v54_f4gd3025_GHO_10-82.png",
  "GHO 12V-20":  bsImg("0601590703"),
  "GHO 15-82":   "https://http2.mlstatic.com/D_Q_NP_663548-MLU74051057743_012024-O.webp",
  "GHO 16-82":   "https://www.bosch-professional.com/ma/en/ocsmedia/559060-54/application-image/full/planer-pro-gho-16-82-0601596220.png",
  // ── MAKITA – Marteletes SDS-Plus ─────────────────────────────────
  "HR2470":  mkImg("HR2470"),
  "HR2630":  mkImg("HR2630"),
  "HR2641":  mkImg("HR2641"),
  "HR2811F": mkImg("HR2811F"),
  "HR3000C": mkImg("HR3000C"),

  // ── BOSCH – Marteletes SDS-Plus ──────────────────────────────────
  "GBH 2-26 DRE": "https://www.bosch-professional.com/pt/pt/ocsmedia/230450-54/application-image/1434x828/martelo-perfurador-sds-plus-pro-gbh-2-26-06112a3000.png",
  "GBH 2-28 DFV": "https://www.bosch-professional.com/ao/pt/ocsmedia/230454-54/application-image/1434x828/martelo-perfurador-sds-plus-pro-gbh-2-28-f-0611267600.png",
  "GBH 3-28 DRE": "https://www.bosch-professional.com/pt/pt/ocsmedia/46918-54/application-image/1434x828/martelo-perfurador-sds-plus-pro-gbh-3-28-dre-061123a000.png",
  "GBH 4-32 DFR": "https://www.bosch-professional.com/ao/pt/ocsmedia/32563-54/application-image/1434x828/martelo-perfurador-sds-plus-gbh-4-32-dfr-professional-0611332101.png",
  "GBH 5-40 DCE": "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/190460/06112640E0-000_04.png?v=638884495203200000",
  "GBH 2-26 F":   "https://www.bosch-professional.com/pt/pt/ocsmedia/230420-54/application-image/1434x828/martelo-perfurador-sds-plus-pro-gbh-2-26-f-06112a4000.png",

  // ── MAKITA – Marteletes SDS-Max ──────────────────────────────────
  "HR4013C":  mkImg("HR4013C"),
  "HR4013":   "https://fi.makitamedia.com/images/3_Makita/301_machines/3011_a_GS1/30120_JPG_zoom/HR4013C_C2L0.jpg",
  "HR4511C":  mkImg("HR4511C"),
  "HR5001C":  mkImg("HR5001C"),
  "HR5211C":  mkImg("HR5211C"),
  "HM0860C":  mkImg("HM0860C"),
  "HM1214C":  mkImg("HM1214C"),

  // ── BOSCH – Marteletes SDS-Max ───────────────────────────────────
  "GBH 5-40 DE":  "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/190460/06112640E0-000_04.png?v=638884495203200000",
  "GBH 7-46 DE":  "https://http2.mlstatic.com/D_Q_NP_2X_689154-MLA99988020093_112025-T.webp",
  "GBH 8-45 DV":  "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/190530-800-auto?v=638884505973300000&width=800&height=auto&aspect=true",
  "GBH 11 DE":    "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/190542/06113168E0-000_02.png?v=638884506813470000",
  "GBH 12-52 DV": "https://www.bosch-professional.com/br/pt/ocsmedia/280848-54/application-image/1434x828/martelo-perfurador-com-sds-max-pro-gbh-12-52-dv-06112660e0.png",
  "GBH 45 DV":    "https://www.bosch-professional.com/es/es/ocsmedia/89490-54/application-image/1434x828/martillo-perforador-sds-max-pro-gbh-8-45-dv-0611265000.png",

  // ── MAKITA – Demolidores ─────────────────────────────────────────
  "HM0810T":  mkImg("HM0810T"),
  "HM0870C":  mkImg("HM0870C"),
  "HM1100C":  "https://www.makita.ca/data/upload/tools/HM1100C_large.jpg",
  "HM1203C":  mkImg("HM1203C"),
  "HM1307CB": mkImg("HM1307CB"),
  "HM1400":   mkImg("HM1400"),
  "HM1812":   mkImg("HM1812"),

  // ── BOSCH – Demolidores ──────────────────────────────────────────
  "GSH 5 E":   "https://www.bosch-professional.com/binary/ocsmedia/optimized/750x422/o108203v54_GSH_5_dynamic.png",
  "GSH 5 CE":  "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/190437-800-auto?v=638883790367330000&width=800&height=auto&aspect=true",
  "GSH 7 VC":  "https://www.campbellmillertools.co.uk/cdn/shop/products/1_6439b4c8-5266-464e-8e2c-58055b459cde.jpg?v=1709685398",
  "GSH 11 E":  "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/190542/06113168E0-000_02.png?v=638884506813470000",
  "GSH 11 VC": "https://http2.mlstatic.com/D_Q_NP_2X_754235-MLB91698385727_092025-T.webp",
  "GSH 16-30": "https://www.bosch-professional.com/br/pt/ocsmedia/281729-54/application-image/full/martelo-rompedor-pro-gsh-16-28-06113350e0.png",
  "GSH 27 VC": "https://www.bosch-professional.com/ao/pt/ocsmedia/357769-54/application-image/1434x828/martelo-demolidor-hexagonal-gsh-27-vc-professional-061130a000.png",

  // ── MAKITA – Multiferramentas Elétricas ─────────────────────────
  "TM3010C":  mkImg("TM3010C"),

  // ── BOSCH – Multiferramentas Elétricas ───────────────────────────
  "GOP 30-28":   "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/188826-800-auto?v=638875992278500000&width=800&height=auto&aspect=true",
  "PMF 10.8 LI": bsImg("0603101100"),

  // ── MAKITA – Tupias / Fresadoras ────────────────────────────────
  "RP0900":   mkImg("RP0900"),
  "RP1110C":  mkImg("RP1110C"),
  "RP1800":   mkImg("RP1800"),
  "RP1800F":  mkImg("RP1800F"),
  "RP2301":   "https://images.tcdn.com.br/img/img_prod/1205188/tupia_de_coluna_eletronica_2100w_rp2301fc_makita_5031_1_602f6b95ae9940bd04722a85d1d3cf73.jpg",
  "RP2301FC": mkImg("RP2301FC"),
  "RT0700C":  mkImg("RT0700C"),

  // ── BOSCH – Tupias ───────────────────────────────────────────────
  "GOF 130":     "https://images.cws.digital/produtos/gg/42/44/tupia-bosch-gof-130-1300w-127v-7974442-1673533173304.jpg",
  "GOF 1250 CE": "https://media.sautershop.de/transform/61314d71-fd65-4d2d-a381-aec53751d7ff/professional-oberfraese-bosch-b-0-601-626-000-05?ts=1778878962",
  "GOF 1600 CE": "https://static.maqdima.com.br/public/maqdima/imagens/produtos/tupia-com-base-de-imersao-1600w-gof-1600-ce-bosch-671aa4f3404f2.png",
  "GKF 12V-8":   "https://www.bosch-professional.com/pt/pt/ocsmedia/254471-54/application-image/1434x828/minitupia-sem-fio-pro-gkf-12v-8-06016b0000.png",
  "GKF 600":     "https://http2.mlstatic.com/D_NQ_NP_977731-MLA32450483512_102019-O.webp",
  "POF 1400 ACE":"https://www.bosch-diy.com/imagestorage/en-gb/pof-1400-ace-100014151-hires-png-rgb-oneux-30171_w_1474_h_1474.png?imgWidth=1474&imgHeight=1474",
  "POF 1200 AE": "https://www.bosch-diy.com/imagestorage/en-gb/pof-1200-ae-100014149-hires-png-rgb-oneux-30161_w_1474_h_1474.png?imgWidth=1474&imgHeight=1474",

  // ── MAKITA – Serras de Imersão ───────────────────────────────────
  "SP6000":   mkImg("SP6000"),
  "SP6000J":  mkImg("SP6000J"),
  "SP6000J1": "https://static.casadasfuradeiras.com.br/public/aferramenteira/imagens/produtos/serra-circular-eletrica-makita-sp6000j1-165-1mm-1-8kw-azul-turquesa-127v-67ffc23a9eac4.png",
  "SP6000K1": mkImg("SP6000K1"),

  // ── BOSCH – Serras de Imersão ────────────────────────────────────
  "GKT 55 GCE":   "https://www.bosch-professional.com/ma/en/ocsmedia/376057-54/application-image/full/plunge-saw-pro-gkt-55-gce-0601675000.png",
  "GKT 66":       "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/192066/06016B4000-000_03-.jpg?v=638889812852330000",
  "GKT 18V-52 GC":"https://boschferramentasbrasil.vtexassets.com/arquivos/ids/192066-800-auto?v=638889812852330000&width=800&height=auto&aspect=true",
  "GKS 18V-57 G": "https://www.bosch-professional.com/pt/pt/ocsmedia/214391-54/application-image/1434x828/serra-circular-sem-fio-pro-gks-18v-57-g-06016a2101.png",
  "GKS 68 BCG":   "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/192054-800-auto?v=638889798651700000&width=800&height=auto&aspect=true",
  "GKT 55 BCE":   "https://www.bosch-professional.com/binary/ocsmedia/optimized/750x422/o376057v54_GKT_55_GCE_sos_F4_0601675000.png",

  // ── MAKITA – Serras Sabre ────────────────────────────────────────
  "JR3050T":  mkImg("JR3050T"),
  "JR3060T":  mkImg("JR3060T"),
  "JR3070CT": mkImg("JR3070CT"),

  // ── BOSCH – Serras Sabre ─────────────────────────────────────────
  "GSA 1200 E":  "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/190950-800-auto?v=638888015816530000&width=800&height=auto&aspect=true",
  "GSA 1300 PCE":"https://ultimamac.com/Uploads/products/tools/GSA1300PCE_P1.webp",
  "GSA 1100 E":  "https://www.bosch-professional.com/ma/en/ocsmedia/46909-54/application-image/full/reciprocating-saw-pro-gsa-1100-e-060164c800.png",
  "GSA 900 E":   "https://dvlutensili.it/cdn/shop/products/GSA900-00.jpg?v=1646932160",

  // ── MAKITA – Serras de Fita ──────────────────────────────────────
  "LB900F":   "https://static.casadasfuradeiras.com.br/public/aferramenteira/imagens/produtos/serra-fita-de-bancada-900w-220v-lb1200-6825fd5bd918c.jpg",
  "LB1200F":  mkImg("LB1200F"),
  "2106":     mkImg("2106"),
  "2107F":    mkImg("2107F"),
  "ML140":    mkImg("ML140"),

  // ── BOSCH – Serras de Fita ───────────────────────────────────────
  "GCB 18V-LI": "https://www.bosch-professional.com/binary/ocsmedia/optimized/750x422/o329834v54_GCB_18V-63_8ah_procore_dyn_ghost_image.png",
  // ── MAKITA – Serra Mármore ───────────────────────────────────────
  "4100KB":   mkImg("4100KB"),
  "4100NH":   mkImg("4100NH"),
  "4101RH":   mkImg("4101RH"),
  "4114S":    mkImg("4114S"),
  "9557PBX1": mkImg("9557PBX1"),
  "SG180":    "https://m.media-amazon.com/images/I/51K2xiB8LyL._AC_UF1000,1000_QL80_.jpg",

  // ── BOSCH – Serra Mármore ─────────────────────────────────────────
  "GDC 14":     "https://images.tcdn.com.br/img/img_prod/736567/serra_marmore_5pol_1450w_127v_bosch_gdc_14_40_49_1_20230816174017.jpg",
  "GDC 54":     "https://images.tcdn.com.br/img/img_prod/736567/serra_marmore_5pol_1450w_127v_bosch_gdc_14_40_49_1_20230816174017.jpg",
  "GDC 150":    "https://www.bosch-professional.com/br/pt/ocsmedia/252565-54/application-image/1434x828/serra-marmore-de-diamante-pro-gdc-150-06015486a1.png",
  "GDC 14-16":  "https://images.tcdn.com.br/img/img_prod/484956/serra_marmore_4_3_8_1450_watts_gdc_14_40_c_disco_bosch_109907_1_20190710111234.jpg",
  "GCD 12 JL":  "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/183932-800-auto?v=638551748155400000&width=800&height=auto&aspect=true",
  "GCS 10 J":   "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEOfbykLe0RaGI0DwxBMv96sVJ8ZMjETRTNg&s",
  // ── MAKITA – Grampeadores / Pinadores ───────────────────────────
  "AF353":    mkImg("AF353"),
  "AF505":    mkImg("AF505"),
  "BST110":   mkImg("BST110"),
  "DST112":   mkImg("DST112"),
  "DST112ZJ": mkImg("DST112ZJ"),
  "DST221":   mkImg("DST221"),

  // ── BOSCH – Grampeadores ─────────────────────────────────────────
  "GCN 45-15":  "https://cdn.byggtjeneste.no/nobb/41544692-6013-4083-aab6-6594230549e1/square",
  "GSK 64":     "https://cdn11.bigcommerce.com/s-x3ki4mm/images/stencil/608x608/products/461/657/bosch_gsk_64_34__96412.1431355774.jpg?c=2",
  "GSK 18V-LI": "https://madeirasgasometro.vtexassets.com/arquivos/ids/182734/gsk-185-li-18v-bosch-imagem-01.jpg?v=638654631954430000",

  // ── MAKITA – Lavadoras de Pressão ───────────────────────────────
  "HW110":  mkImg("HW110"),
  "HW111":  mkImg("HW111"),
  "HW112":  mkImg("HW112"),
  "HW140":  mkImg("HW140"),
  "HW151":  mkImg("HW151"),
  "HW1300": mkImg("HW1300"),

  // ── BOSCH – Lavadoras de Pressão ─────────────────────────────────
  "UniversalAquatak 125": "https://http2.mlstatic.com/D_NQ_NP_2X_927903-MLA99440534810_112025-F.webp",
  "EasyAquatak 100":      "https://lfmaquinaseferramentas.vtexassets.com/arquivos/ids/245521-800-800?v=638694283108600000&width=800&height=800&aspect=true",
  "EasyAquatak 110":      "https://lfmaquinaseferramentas.vtexassets.com/arquivos/ids/261051-800-800?v=639057427931930000&width=800&height=800&aspect=true",
  // ── MAKITA – Aspiradores Industriais ────────────────────────────
  "440":      mkImg("440"),
  "4430D":    mkImg("4430D"),
  "VC2510":   "https://makita.com.sg/wp-content/uploads/2021/04/VC2510L.jpg",
  "VC2512L":  mkImg("VC2512L"),
  "VC3000L":  "https://storagesitemakita.blob.core.windows.net/arquivos/foto1094710.jpg",
  "VC3012L":  mkImg("VC3012L"),
  "VC3210LX": "/img-catalog/VC3210LX.jpg",
  "VC4210L":  mkImg("VC4210L"),
  "VC4510L":  "https://m.media-amazon.com/images/I/61rWErO31UL._AC_UF350,350_QL80_.jpg",

  // ── BOSCH – Aspiradores ──────────────────────────────────────────
  "GAS 15 L":     "https://www.bosch-professional.com/binary/ocsmedia/optimized/750x422/o455245v54_GAS_15_PS_Hose_Dyn.png",
  "GAS 20 L SFC": "https://www.bosch-professional.com/pt/pt/ocsmedia/119278-54/application-image/1434x828/aspirador-com-fio-gas-20-l-sfc-professional-060197b100.png",
  "GAS 25 L SFC": "https://rhgaudion.com/wp-content/uploads/2021/03/Bosch-GAS-25-L-SFC-Professional.jpg",
  "GAS 35 L SFC": "https://www.bosch-professional.com/ao/pt/ocsmedia/117619-54/application-image/full/aspirador-com-fio-pro-heavy-duty-gas-35-l-sfc-06019c3000.png",

  // ── MAKITA – Jardim a Bateria ────────────────────────────────────
  "DUR192":  mkImg("DUR192"),
  "DUR368":  "/img-catalog/DUR368.jpg",
  "DUC122":  mkImg("DUC122"),
  "DUC256":  mkImg("DUC256"),
  "DUC353":  mkImg("DUC353"),
  "DUN461":  "https://http2.mlstatic.com/D_Q_NP_886193-MLA99526755148_122025-O.webp",
  "DUN600":  "/img-catalog/DUN600.jpg",
  "DLM380":  mkImg("DLM380"),
  "DLX2131J":mkImg("DLX2131J"),
  "DLX2221J":mkImg("DLX2221J"),
  "DLX6068": mkImg("DLX6068"),

  // ── MAKITA – Jardim Elétrico ─────────────────────────────────────
  "UC4041A":  mkImg("UC4041A"),
  "UC4051A":  mkImg("UC4051A"),
  "EA4300":   "/img-catalog/EA4300.jpg",
  "EA5000P":  mkImg("EA5000P"),
  "EA6100P":  mkImg("EA6100P"),
  "ELM3320X": mkImg("ELM3320X"),
  "ELM3322X": mkImg("ELM3322X"),
  "ELM3800":  mkImg("ELM3800"),
  "ELM4621":  mkImg("ELM4621"),
  "EM2600L":  mkImg("EM2600L"),
  "EM3300L":  mkImg("EM3300L"),
  "EM4350L":  mkImg("EM4350L"),
  "EX2650LH": mkImg("EX2650LH"),
  "EX2750":   mkImg("EX2750"),
  "EBH7650":  mkImg("EBH7650"),
  "EBH8510":  mkImg("EBH8510"),
  "EBH9500":  mkImg("EBH9500"),
  "UB1100":   mkImg("UB1100"),
  "UB1103":   mkImg("UB1103"),
  "UH4861":   mkImg("UH4861"),
  "UH5261":   mkImg("UH5261"),
  "UH6261":   mkImg("UH6261"),
  "UH6570":   mkImg("UH6570"),
  "UH7580":   mkImg("UH7580"),

  // ── BOSCH – Jardim ───────────────────────────────────────────────
  "AdvancedLeafBlower 18V-40":"https://boschferramentasbrasil.vtexassets.com/arquivos/ids/189171/06008D2000-000_01.png?v=638875980107070000",
  "UniversalHedgePole 18V":   "https://www.bosch-professional.com/br/pt/ocsmedia/399228-54/application-image/full/cortador-de-sebes-a-bateria-pro-ghe-18v-60-06008c9000.png",
  "GGS 18V-LI":               "https://www.bosch-pt.com.au/au/en/ocsmedia/369862-54/application-image/full/cordless-straight-grinder-pro-ggs-18v-20-06019b5440.png",
  "AKE 30-19 S":"https://www.bosch-professional.com/br/pt/ocsmedia/384004-54/application-image/1434x828/cortador-de-blocos-aac-pro-gac-250-06012b60d0.png",
  "AKE 35-19 S":"https://www.bosch-professional.com/binary/ocsmedia/optimized/full/o457729v82_GKE_18V-40_12Ah_ProCORE_Ghost_Image_Dyn.png",
  "ART 23-18 LI":"https://www.bosch-professional.com/br/pt/ocsmedia/464976-54/application-image/1434x828/aparador-de-grama-a-bateria-pro-grt-18v-40-06008d02e0.png",
  "ART 26-18 LI":"https://www.bosch-professional.com/pt/pt/ocsmedia/400708-54/application-image/1434x828/aparador-de-relva-sem-fio-pro-grt-18v-33-06008d0000.png",
  "AFS 23-37":   "https://static.casadasfuradeiras.com.br/public/aferramenteira/imagens/produtos/rocadeira-a-bateria-bosch-gfr-18v-23-18v-686800c50bfe7.png",
  "UniversalChain 18":"https://boschferramentasbrasil.vtexassets.com/arquivos/ids/189210/06008D3000-000_01.jpg.jpg?v=638875982702300000",

  // ── MAKITA – Kits ────────────────────────────────────────────────
  "DK0116G201":  mkImg("DK0116G201"),
  "DK0158G201":  mkImg("DK0158G201"),

  // ── BOSCH – Kits ─────────────────────────────────────────────────
  "GSB/GSR 18V-55 Set": "https://www.bosch-professional.com/gb/en/ocsmedia/375508-54/application-image/1434x828/cordless-drill-driver-pro-gsr-18v-55-06019h5202.png",
  "ProKit 18V":         "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/192480-800-auto?v=638890530826270000&width=800&height=auto&aspect=true",

  // ── Armazenagem Makita ───────────────────────────────────────────
  "832319-3": "https://m.media-amazon.com/images/I/619u7xKW0yS.jpg",
  "832366-0": "https://m.media-amazon.com/images/I/51lHhD39b1L._AC_UF350,350_QL80_.jpg",
  "821551-8": "https://cdn.idealo.com/folder/Product/3974/7/3974725/s4_produktbild_gross_6/makita-makpac-taille-3-821551-8.jpg",
  "P-71928":  "https://i.ebayimg.com/images/g/PacAAOSwhYNeHiGW/s-l400.jpg",

  // ── Armazenagem Bosch ────────────────────────────────────────────
  "SystemBox L": "https://www.bosch-professional.com/binary/ocsmedia/optimized/750x422/o357558v54_l-boxx_136_dyn_v2.png",
  "L-BOXX 238":  "https://boschferramentasbrasil.vtexassets.com/arquivos/ids/175017/1600A012G2-000_01.png?v=638194426795330000",
  "L-BOXX 272":  "https://http2.mlstatic.com/D_Q_NP_2X_757412-MLB51934824865_102022-P.webp",
};

// ------------------------------------------------------------------
// VANTAGENS ESPECÍFICAS POR SUBCATEGORIA
// ------------------------------------------------------------------
export const vantagensPorSubcategoria: Record<string, { makita: string[]; bosch: string[] }> = {

  "bat-furadeiras-parafusadeiras": {
    makita: [
      "Motor brushless que entrega até 50% mais vida útil e eficiência energética",
      "Sistema LXT 18V totalmente compatível com mais de 250 ferramentas Makita",
      "Embreagem de torque de 21 posições para controle preciso do aperto",
      "Modo martelo + parafusar em um único equipamento compacto",
      "Construção resistente a poeira e respingos para uso em canteiro de obras"],
    bosch: [
      "Motor EC Brushless de alto rendimento com maior autonomia de bateria",
      "Sistema Bosch 18V totalmente compatível com toda a linha Professional",
      "KickBack Control que desliga automaticamente em reação brusca",
      "LED integrado ilumina a área de trabalho com 25 s de delay",
      "Grip ergonômico antiderrapante para trabalho prolongado sem fadiga"],
  },

  "bat-chaves-impacto": {
    makita: [
      "Alto torque de até 1.000 N·m para aperto e desaperto de fixações pesadas",
      "Modo de impacto em 3 estágios — selecione a força certa para cada fixação",
      "Compacidade ideal para acesso a locais estreitos e trabalho em altura",
      "Compatível com encaixe 1/4\", 3/8\" ou 1/2\" conforme o modelo",
      "Proteção eletrônica contra sobrecarga, supercorrente e superaquecimento"],
    bosch: [
      "Torque de impacto de até 1.050 N·m — ideal para instalações estruturais",
      "Impacto triplo Bosch para máxima força em parafusos de alta resistência",
      "Corpo ultra-compacto que não obstrui a visão durante o aperto",
      "Compatível com todo o ecossistema 18V Bosch Professional",
      "Proteção KickBack Control para segurança em situações de bloqueio"],
  },

  "bat-serras": {
    makita: [
      "Plataforma LXT 18V com corte preciso em madeira, alumínio e compostos",
      "Sistema Anti-restart que evita acionamento acidental ao religar a bateria",
      "Guia laser para traço exato em cada corte",
      "Motor brushless de alta eficiência entrega mais cortes por carga",
      "Base biselável para cortes em ângulo de até 50°"],
    bosch: [
      "Plataforma 18V Bosch Professional — intercambiável com toda a linha",
      "Proteção Kickback Stop interrompe imediatamente em caso de bloqueio",
      "Guia paralelo incluso para cortes repetitivos com precisão milimétrica",
      "Disco compatível com guia em trilho (modelos GKT) para marcenaria profissional",
      "Indicador de carga integrado para monitoramento da bateria em uso"],
  },

  "bat-esmerilhadeiras": {
    makita: [
      "Velocidade variável por gatilho para corte em diferentes materiais",
      "Sistema de trava do disco (paddle switch) que evita partidas acidentais",
      "Proteção de travamento Anti-restart ao reinserir a bateria",
      "Disco de 4,5\", 5\" ou 7\" conforme o modelo, para desbaste pesado",
      "Compatível com discos de corte, desbaste e polimento Makita"],
    bosch: [
      "Constant Electronic mantém a rotação constante mesmo sob carga",
      "Sistema Bosch BITURBO para desempenho de esmerilhadeira elétrica com bateria",
      "Proteção Overload Protection evita paradas imprevistas em trabalho pesado",
      "Troca rápida de disco sem ferramenta (modelos com SDS ou X-LOCK)",
      "Proteção Restart Protection — só liga com gatilho liberado"],
  },

  "bat-furadeiras-impacto": {
    makita: [
      "Sistema SDS-Plus para troca de broca sem extratores ou chaves",
      "Função de martelete + rotação + somente martelete em um único equipamento",
      "Motor brushless que entrega força equivalente à versão elétrica com fio",
      "Vibração reduzida com sistema AVT (Anti-Vibration Technology)",
      "Indicador de nível de bateria integrado no corpo da ferramenta"],
    bosch: [
      "Pneumática de pistão único para perfuração precisa em concreto e alvenaria",
      "Sistema SDS-Plus ou SDS-Max com engate automático seguro",
      "Proteção KickBack Control que desliga instantaneamente em travamentos",
      "Modos: perfuração com impacto, somente rotação e somente martelete",
      "Compatível com toda a linha de brocas e ponteiros SDS Bosch Professional"],
  },

  "bat-multiferramentas": {
    makita: [
      "Sistema OIS — compatível com todos os acessórios multimarcas do mercado",
      "Ampla amplitude de oscilação para acabamentos rápidos e precisos",
      "Controle eletrônico de velocidade em 5 etapas para cada tipo de aplicação",
      "Corpo compacto para trabalho em cantos, frestas e locais de difícil acesso",
      "Mais de 40 acessórios Makita disponíveis: lâminas, raspadores, lixas e ponteiros"],
    bosch: [
      "Sistema Starlock MAX para travamento mais rígido e transferência máxima de torque",
      "Electronic Motor Control mantém a velocidade constante sob carga",
      "Quick-Clamp para troca de acessórios com apenas um toque, sem chave",
      "Compatível com Starlock, Starlock Plus e Starlock Max — toda a família",
      "LED integrado ilumina a superfície de trabalho em áreas escuras"],
  },

  "bat-aspiradores-sopradores": {
    makita: [
      "Fluxo de ar de até 4,5 m³/min para limpeza rápida de pó de obra",
      "Compatível com sacos coletores laváveis — economia e sustentabilidade",
      "Velocidade variável por gatilho para controle na remoção de resíduos finos",
      "Construção robusta selada contra poeira para uso em ambientes de construção",
      "Sistema de filtragem Cyclonic que preserva a sucção mesmo com o saco cheio"],
    bosch: [
      "Fluxo de ar de até 4,8 m³/min com coletor de 10 L intercambiável",
      "Filtro de tecido de alta eficiência que captura partículas de até 10 mícrons",
      "Compatível com o sistema Bluetooth de aspiração automática (modelos D)",
      "Bocal articulado de 360° para alcance em todas as direções",
      "Classificação L/M/H para uso em ambientes com diferentes classes de poeira"],
  },

  "ac-baterias-carregadores": {
    makita: [
      "Células de Li-ion premium com proteção integrada contra sobrecarga e calor",
      "Comunicação entre bateria e ferramenta para proteção eletrônica inteligente",
      "Carregador rápido DC18RC carrega uma bateria 3,0 Ah em apenas 22 minutos",
      "Indicador de carga com 3 LEDs para monitoramento instantâneo",
      "Compatível com toda a linha 18V LXT Makita — mais de 250 ferramentas"],
    bosch: [
      "Tecnologia CoolPack 2.0 — resfriamento que dobra a vida útil da bateria",
      "BMS (Battery Management System) com proteção contra 3 modos de falha",
      "GAL 18V-160 C carrega qualquer bateria 18V em tempo recorde",
      "ProCORE18V com células compactas de alta densidade para máxima durabilidade",
      "Compatible com todo o ecossistema 18V Bosch Professional desde 2011"],
  },

  "el-furadeiras-parafusadeiras": {
    makita: [
      "Motor de alta potência com partida suave para prolongar a vida útil",
      "Empunhadura auxiliar incluída para maior controle em perfurações pesadas",
      "Mandril com auto-trava para troca rápida de broca sem chave",
      "Velocidade variável por gatilho com trava de velocidade contínua",
      "Construção blindada contra poeira para uso intenso em canteiro de obras"],
    bosch: [
      "Motor electrónico de alto rendimento com mais de 80% de eficiência",
      "Clutch de segurança que protege contra travamentos bruscos",
      "Mandril de 13 mm com trava automática para troca rápida sem chave",
      "Velocidade variável e reversão de marcha para parafusar e desparafusar",
      "GSB 21-2 RE: potência de 1.100 W para as perfurações mais exigentes"],
  },

  "el-esmerilhadeiras": {
    makita: [
      "Motor de indução blindado para máxima durabilidade em trabalho contínuo",
      "Proteção Anti-restart ao religar após queda de energia",
      "Proteção eletrônica de sobrecarga que preserva o motor em uso pesado",
      "Disco de 4,5\" a 9\" conforme o modelo — corte, desbaste e polimento",
      "Empunhadura lateralmente posicionável para trabalho em ambas as mãos"],
    bosch: [
      "Constant Electronic mantém a rotação exata independente da carga",
      "Proteção de reinicialização que impede a partida acidental após corte de energia",
      "Anel de proteção metálico do eixo para maior resistência em queda",
      "Troca rápida de disco sem ferramenta nos modelos com X-LOCK",
      "Potência de até 2.000 W nos modelos mais robustos para desbaste intensivo"],
  },

  "el-serras": {
    makita: [
      "Motor de alta potência para corte limpo em madeira maciça e compensados",
      "Base de alumínio fundido extremamente resistente a impactos",
      "Sistema de guia em paralelo para cortes retos e repetitivos",
      "Profundidade e ângulo de corte reguláveis com escalas claras e travas seguras",
      "Extrator de pó integrado compatível com aspiradores industriais Makita"],
    bosch: [
      "Sistema de corte a laser para traços perfeitos em peças nobres",
      "Proteção da lâmina com retração automática (serras de bancada GTS/GCM)",
      "Mesa extensível com roldanas para manuseio seguro de peças longas",
      "Soft-start que elimina o repuxo inicial na partida",
      "Compatível com guias em trilho Bosch para máxima precisão em marcenaria"],
  },

  "el-lixadeiras": {
    makita: [
      "Placa de lixamento em borracha que acompanha irregularidades da superfície",
      "Sistema de coleta de pó que captura até 90% do material removido",
      "Velocidade variável para madeira maciça, tinta, verniz e metal",
      "Movimento orbital aleatório que elimina marcas circulares na madeira",
      "Compatível com lixas de 1/4\", 1/3\" ou formato específico conforme o modelo"],
    bosch: [
      "Constant Electronic mantém a velocidade de lixamento constante sob pressão",
      "Microfilter garante coleta eficiente de pó sem obstrução da lixadeira",
      "Absorção vibratória que reduz a fadiga nas mãos em sessões longas",
      "Gancho e laço para lixas padrão — sem precisar de lixas Bosch exclusivas",
      "Bolsa de pó de alta capacidade para longos períodos de trabalho sem interrupção"],
  },

  "el-plainas": {
    makita: [
      "Lâminas reversíveis de alta qualidade — dois gumes por jogo de lâminas",
      "Profundidade de corte regulável de 0 a 2 mm com precisão de décimos",
      "Mesa traseira de alumínio com guia para rebaixos em bordas e frestas",
      "Motor potente com alto número de cortes por minuto para acabamento fino",
      "Sistema de extração de lascas para manter o ambiente de trabalho limpo"],
    bosch: [
      "Lâminas de aço HSS de longa durabilidade para plainar madeiras duras",
      "Velocidade de avanço constante com Constant Electronic",
      "Profundidade do corte ajustável com botão de precisão e escala de leitura clara",
      "Mesa de base plana tratada para deslizamento suave sobre a peça",
      "Paralelas e topes reguláveis inclusos para frestos com largura definida"],
  },

  "mart-sds-plus": {
    makita: [
      "Sistema SDS-Plus com encaixe automático — troca de ponteiro em 3 segundos",
      "AVT (Anti-Vibration Technology) reduz vibração em até 55% versus modelos anteriores",
      "Pneumática de pistão único de alta eficiência para perfuração em concreto armado",
      "Modo: rotação + martelete / somente rotação / somente martelete",
      "Potência de até 2,9 J de energia de impacto para perfurar paredes resistentes"],
    bosch: [
      "Vite pneumático de pistão único — tecnologia que nasceu na Bosch em 1932",
      "Proteção KickBack Control: parada instantânea ao detectar bloqueio da broca",
      "Troca SDS-Plus sem extrator — segura e travada até destravamento manual",
      "Rotação constante por Electronic Motor Control mesmo sob carga pesada",
      "3 modos operacionais claramente identificados para perfurar, bater e cavar"],
  },

  "mart-sds-max": {
    makita: [
      "SDS-Max para brocas a partir de 20 mm de diâmetro em concreto pesado",
      "AVT Makita reduz a vibração transmitida ao operador para uso prolongado",
      "Energia de impacto de até 11,5 J para rompimento de concreto reforçado",
      "Escovas de carvão de fácil acesso para manutenção rápida em obra",
      "Empunhadura de duas mãos com amortecimento que absorve o choque residual"],
    bosch: [
      "Energia de impacto de até 12,5 J para perfuração em concreto de alta resistência",
      "SDS-Max com 4 ranhuras para maior transmissão de força sem folgas",
      "Proteção de sobrecarga que preserva o motor em regime de trabalho intenso",
      "Empunhadura traseira com absorção de vibração para turnos de trabalho exigentes",
      "Compatível com toda a linha de brocas SDS-Max e ponteiros Bosch Professional"],
  },

  "mart-demolidores": {
    makita: [
      "Energia de impacto de até 68 J para demolição de pisos, calçadas e estruturas",
      "Modo FIXTEC para troca de ponteiros sem ferramentas auxiliares",
      "Motor de indução blindado para trabalho contínuo em demolições de longa duração",
      "Controle de energia de impacto em 10 estágios para uso em diferentes materiais",
      "Cabo rotacionável em 360° para máxima ergonomia em todas as posições de trabalho"],
    bosch: [
      "Potência de 1.700 W a 1.900 W para demolição eficiente em qualquer estrutura",
      "SDS-Max com trava de posição de ponteiro em 12 posições diferentes",
      "Proteção eletrônica de sobrecarga para uso contínuo em obra pesada",
      "Empunhadura lateral D-Handle posicionável para perfurações verticais e horizontais",
      "Compatível com toda a linha de ponteiros e talhadeiras SDS-Max Bosch"],
  },

  "mart-rotativos": {
    makita: [
      "Sistema de amortecimento de vibração que reduz o esforço no punho do operador",
      "Indicador de desgaste de carvão embutido no corpo da ferramenta",
      "Potência comprovada para perfuração em tijolo, pedra, cerâmica e concreto",
      "Seletor de modo (rotação + impacto / só rotação) para uso versátil",
      "Makita DHR: bateria LXT 18V com desempenho comparável ao elétrico 220V"],
    bosch: [
      "Mecanismo de impacto eletropneumático para perfuração mais rápida e precisa",
      "3 modos de trabalho selecionáveis por rotação do seletor principal",
      "Punho lateral giratório que adapta a pegada à posição de trabalho",
      "Compacidade e baixo peso para trabalho em teto e paredes verticais",
      "Bosch GBH 18V-26: bateria 18V com desempenho equivalente ao modelo elétrico GBH 2-26"],
  },

  "corte-circular": {
    makita: [
      "Disco de 185 mm ou 210 mm para corte de tábuas largas e vigas",
      "Base em alumínio fundido com guia de corte paralelo de alta precisão",
      "Proteção inferior do disco com retração automática por mola",
      "Motor blindado contra poeira para uso extensivo em serraria e obras",
      "Profundidade e ângulo de corte reguláveis com escalas graduadas de fácil leitura"],
    bosch: [
      "Motor de alto rendimento de até 1.200 W para cortes rápidos em madeiras duras",
      "Guia em trilho compatível com o sistema Bosch para cortes de precisão profissional",
      "Proteção Restart Prevention — não aciona com o interruptor pressionado antes de ligar",
      "Coleta de pó integrada compatível com aspiradores industriais Bosch",
      "Sistema de ajuste da base com alavanca de travamento rápida e segura"],
  },

  "corte-esquadria-bancada": {
    makita: [
      "Corte de esquadria em dois planos simultâneos (compound miter) para molduras",
      "Mesa extensível com roldanas para suportar peças longas com segurança",
      "Laser integrado para marcar exatamente a linha de corte antes de serrar",
      "Motor silencioso com proteção AVT para uso em ambientes fechados",
      "Inclinação dupla (bevel esquerdo/direito) para cortes de carpintaria avançados"],
    bosch: [
      "Motor de alto torque com partida suave para cortes limpos em madeira nobre",
      "Proteção Soft-Start que elimina o repuxo e preserva o fio do disco",
      "Mesa GTS 10 J removível e portátil — transporte fácil para obra",
      "Sistema de dobramento compacto da GCM 12 GDL para armazenagem em espaço mínimo",
      "Guia de corte em ângulo com escala digital nos modelos GCM avançados"],
  },

  "corte-sabre": {
    makita: [
      "Movimento pendular ajustável em 4 estágios para corte agressivo ou preciso",
      "Fixação sem chave (tool-less) para troca de lâmina em 3 segundos",
      "Curso de 32 mm para corte rápido em vigas e tubos de grande espessura",
      "Corpo em posição de pistola para uso horizontal e vertical",
      "Velocidade variável por gatilho para controle em materiais diferentes"],
    bosch: [
      "Sistema SDS Bosch de troca de lâmina sem ferramenta e sem contato com o gume",
      "Electronic Motor Control mantém a velocidade de corte constante sob carga",
      "Curso ajustável de modo pendular para máxima agressividade em demolição",
      "Corpo compacto para cortes em locais de difícil acesso",
      "Compatível com toda a linha de lâminas Bosch T-shank — mais de 100 opções"],
  },

  "marc-tupias": {
    makita: [
      "Velocidade variável entre 10.000 e 30.000 RPM para diferentes fresas e materiais",
      "Sistema de ajuste de profundidade com rosca e trava para cortes repetíveis",
      "Base transparente que mantém a visão da linha de fresa durante o trabalho",
      "Compatível com fresas de haste 6 mm, 8 mm e 12 mm",
      "RT0700C: tupia compacta com 710 W ideal para marcenaria fina e bordas"],
    bosch: [
      "Sistema de profundidade micro-ajustável com escala de 1/10 mm",
      "Partida suave e controle eletrônico de rotação por Constant Electronic",
      "Base articulável em 4 posições para trabalho com e sem mesa de router",
      "Pinça automática de fresa com chave única para troca rápida",
      "GOF 1600 CE: potência de 1.600 W para faceamento de painéis em grande escala"],
  },

  "marc-imersao": {
    makita: [
      "Corte com guia em trilho para precisão de 0,1 mm em painéis de MDF e MDP",
      "Sistema de anti-estilhaço das bordas para acabamento profissional",
      "Proteção anti-retrocesso que trava a lâmina se travar durante o corte",
      "Profundidade de corte de até 56 mm para cortar placas duplas",
      "DSP180: versão a bateria 18V para mobilidade total em canteiro de obras"],
    bosch: [
      "Sistema Bosch FSN (trilho Festool-compatível) para cortes longos e retos",
      "Proteção Kickback Stop que detecta e reage a travamentos em menos de 0,1 s",
      "Extração de pó com eficiência de 96% diretamente no ponto de corte",
      "GKT 18V-52 GC: sem fio e com trilho Bosch — liberdade e precisão em um só equipamento",
      "Escala de bisel de 0° a 47° para biselos precisos em móveis e carpintaria"],
  },

  "marc-lixadeiras-cinta": {
    makita: [
      "Velocidade de cinta variável para lixamento fino (120) ou agressivo (40)",
      "Rolete dianteiro articulado para lixamento de bordas sem sair da peça",
      "Moldura de alumínio de alta resistência que não empenha sob pressão",
      "Extração de pó por bolsa coletora lateral de alta capacidade",
      "Compatível com cintas padrão 76x533 mm ou 75x457 mm conforme o modelo"],
    bosch: [
      "Tensão automática da cinta que compensa o desgaste e mantém tração constante",
      "Constant Electronic para velocidade de cinta uniforme em toda a extensão da peça",
      "Sistema de lixamento em borda por rolete central ajustável para perfis côncavos",
      "Alça superior ergonômica para uso horizontal e guia de borda vertical",
      "Coleta de pó integrada captura 90% do material para um ambiente mais limpo"],
  },

  "limp-lavadoras": {
    makita: [
      "Pressão de 100 a 160 bar para limpeza de veículos, calçadas e maquinários",
      "Lança de pistola com gatilho de travamento para uso prolongado sem esforço",
      "Motor de indução de baixa manutenção — sem escovas de carvão para desgastar",
      "Pistola em plástico resistente a impactos com bico regulável de jato",
      "Acessórios opcionais: escova rotativa, lanças de diferentes comprimentos"],
    bosch: [
      "Pressão máxima de 130 bar com fluxo de até 480 L/h para uso doméstico e semi-profissional",
      "Bocal VarioJet ajustável de 0° a 90° sem necessidade de troca de acessórios",
      "Mangueira de alta pressão de 8 m para alcance amplo sem deslocar o equipamento",
      "Motor com proteção automática por termostato que desliga em caso de aquecimento",
      "AdvancedAquatak 130: versão compacta com 130 bar, ideal para pequenas obras e residências"],
  },

  "limp-aspiradores-industriais": {
    makita: [
      "Capacidade de tanque de 12 a 30 litros para trabalho contínuo em obra pesada",
      "Sistema de filtragem em 3 estágios que retém partículas de até 1 micrômetro",
      "Motor de alta sucção com proteção automática contra obstrução",
      "Compatível com encaixe automático de aspiração nas ferramentas Makita",
      "Rodízios robustos de 360° para movimentação fácil no canteiro de obras"],
    bosch: [
      "Sistema semi-automático de limpeza de filtro por impulso de ar reversível",
      "Capacidade de até 35 L (GAS 35) para sessões longas de obra sem esvaziar",
      "Compatível com o sistema de ligar/desligar automático com ferramentas Bosch",
      "Filtro HEPA opcional para uso em obras com risco de partículas nocivas",
      "Rodas e alça de transporte para deslocamento em pisos irregulares de obra"],
  },
};

// ------------------------------------------------------------------
// Helper para buscar vantagens por subcategoria
// ------------------------------------------------------------------
export function getVantagens(subcategoria: string, marca: string): string[] {
  const entry = vantagensPorSubcategoria[subcategoria];
  if (!entry) {
    if (marca === "Makita") return [
      "Motor de alto desempenho com tecnologia brushless",
      "Compatível com o sistema Makita LXT 18V",
      "Construção robusta para uso profissional contínuo",
      "Ergonomia avançada para reduzir a fadiga do operador",
      "Garantia de fábrica Makita com suporte técnico nacional"];
    return [
      "Motor EC Brushless de alta eficiência Bosch",
      "Compatível com o ecossistema 18V Bosch Professional",
      "Proteção eletrônica multicamadas para maior durabilidade",
      "Design ergonômico premiado com foco no operador",
      "Garantia Bosch com rede de assistência técnica no Brasil"];
  }
  return marca === "Makita" ? entry.makita : entry.bosch;
}

// ------------------------------------------------------------------
// generateProducts
// ------------------------------------------------------------------
export const generateProducts = (
  categoria: string,
  subcategoria: string,
  makitaModels: string[],
  boschModels: string[],
  baseDescMakita: string,
  baseDescBosch: string,
  tags: string[],
  boschBrand: string = "Bosch"
): Produto[] => {
  const result: Produto[] = [];

  makitaModels.forEach(model => {
    result.push({
      id: `makita-${model.toLowerCase().replace(/[^a-z0-9]/g, "-")}-${subcategoria}`,
      codigo: model,
      nome: `Makita ${model}`,
      marca: "Makita",
      categoria,
      subcategoria,
      descricao: `${baseDescMakita} ${model}`,
      especificacoes: ["Alta durabilidade", "Uso profissional", "Tecnologia Makita"],
      vantagens: getVantagens(subcategoria, "Makita"),
      tags: ["makita", ...tags],
      imagem: imagensProdutos[model] || "",
    });
  });

  boschModels.forEach(model => {
    result.push({
      id: `${boschBrand.toLowerCase()}-${model.toLowerCase().replace(/[^a-z0-9]/g, "-")}-${subcategoria}`,
      codigo: model,
      nome: `${boschBrand} ${model}`,
      marca: boschBrand,
      categoria,
      subcategoria,
      descricao: `${baseDescBosch} ${model}`,
      especificacoes: ["Alta durabilidade", "Uso profissional", `Tecnologia ${boschBrand}`],
      vantagens: getVantagens(subcategoria, boschBrand),
      tags: [boschBrand.toLowerCase(), ...tags],
      imagem: imagensProdutos[model] || "",
    });
  });

  return result;
};

// ------------------------------------------------------------------
// CARROSSEL
// ------------------------------------------------------------------
export const carrosselItems = [
  {
    marca: "Makita",
    titulo: "DHP487 — Furadeira/Parafusadeira 18V LXT",
    subtitulo: "Motor brushless de alto desempenho. Compatível com mais de 250 ferramentas LXT.",
    imagem: imagensProdutos["DHP487"],
    cor: "#E2001A",
    categoria: "bat-furadeiras-parafusadeiras",
  },
  {
    marca: "Bosch",
    titulo: "GSB 18V-55 — Furadeira de Impacto 18V",
    subtitulo: "Motor EC Brushless com KickBack Control. Até 55 Nm de torque.",
    imagem: imagensProdutos["GSB 18V-55"],
    cor: "#007BC0",
    categoria: "bat-furadeiras-parafusadeiras",
  },
  {
    marca: "Makita",
    titulo: "DGA454 — Esmerilhadeira Angular 18V",
    subtitulo: "Disco de 115 mm. Motor brushless silencioso e de longa duração.",
    imagem: imagensProdutos["DGA454"],
    cor: "#E2001A",
    categoria: "bat-esmerilhadeiras",
  },
  {
    marca: "Bosch",
    titulo: "GWS 18V-10 — Esmerilhadeira Angular 18V",
    subtitulo: "Constant Electronic. Disco 125 mm. Proteção Restart Prevention.",
    imagem: imagensProdutos["GWS 18V-10"],
    cor: "#007BC0",
    categoria: "bat-esmerilhadeiras",
  },
  {
    marca: "Makita",
    titulo: "DHR243 — Martelete SDS-Plus 18V",
    subtitulo: "AVT Anti-Vibration. 2,0 J de energia de impacto. 3 modos de operação.",
    imagem: imagensProdutos["DHR243"],
    cor: "#E2001A",
    categoria: "bat-furadeiras-impacto",
  },
  {
    marca: "Bosch",
    titulo: "GBH 18V-26 — Martelete SDS-Plus 18V",
    subtitulo: "2,6 J de impacto. KickBack Control. Desempenho de elétrico com bateria.",
    imagem: imagensProdutos["GBH 18V-26"],
    cor: "#007BC0",
    categoria: "bat-furadeiras-impacto",
  }];

// ------------------------------------------------------------------
// Interfaces de navegação
// ------------------------------------------------------------------
export interface Subcategoria {
  id: string;
  label: string;
}

export interface Categoria {
  id: string;
  numero: number;
  label: string;
  subcategorias: Subcategoria[];
}

// ------------------------------------------------------------------
// CATEGORIAS
// ------------------------------------------------------------------
export const categorias: Categoria[] = [
  {
    id: "bateria",
    numero: 1,
    label: "Ferramentas a Bateria",
    subcategorias: [
      { id: "bat-furadeiras-parafusadeiras", label: "Furadeiras e Parafusadeiras" },
      { id: "bat-chaves-impacto", label: "Chaves e Parafusadeiras de Impacto" },
      { id: "bat-serras", label: "Serras" },
      { id: "bat-esmerilhadeiras", label: "Esmerilhadeiras" },
      { id: "bat-furadeiras-impacto", label: "Marteletes" },
      { id: "bat-multiferramentas", label: "Multiferramentas" },
      { id: "bat-aspiradores-sopradores", label: "Aspiradores e Sopradores" }],
  },
  {
    id: "eletricas",
    numero: 2,
    label: "Ferramentas Elétricas",
    subcategorias: [
      { id: "el-furadeiras-parafusadeiras", label: "Furadeiras e Parafusadeiras" },
      { id: "el-esmerilhadeiras", label: "Esmerilhadeiras" },
      { id: "el-serras", label: "Serras Circulares e de Esquadria" },
      { id: "el-lixadeiras", label: "Lixadeiras" },
      { id: "el-plainas", label: "Plainas" }],
  },
  {
    id: "marteletes",
    numero: 3,
    label: "Marteletes e Demolidores",
    subcategorias: [
      { id: "mart-sds-plus", label: "Marteletes SDS-Plus" },
      { id: "mart-sds-max", label: "Marteletes SDS-Max" },
      { id: "mart-demolidores", label: "Demolidores" }],
  },
  {
    id: "corte",
    numero: 4,
    label: "Ferramentas de Corte",
    subcategorias: [
      { id: "corte-circular", label: "Serras Circulares" },
      { id: "corte-esquadria-bancada", label: "Serras de Esquadria e Bancada" },
      { id: "corte-sabre", label: "Serras Sabre" },
      { id: "corte-fita", label: "Serras de Fita" },
      { id: "corte-marmore", label: "Serras Mármore" }],
  },
  {
    id: "marcenaria",
    numero: 5,
    label: "Marcenaria",
    subcategorias: [
      { id: "marc-tupias", label: "Tupias e Fresadoras" },
      { id: "marc-imersao", label: "Serras de Imersão" },
      { id: "marc-lixadeiras-cinta", label: "Lixadeiras de Cinta" },
      { id: "marc-grampeadores", label: "Grampeadores e Pinadores" }],
  },
  {
    id: "limpeza",
    numero: 6,
    label: "Limpeza e Aspiração",
    subcategorias: [
      { id: "limp-lavadoras", label: "Lavadoras de Alta Pressão" },
      { id: "limp-aspiradores-industriais", label: "Aspiradores Industriais" }],
  },
  {
    id: "jardim",
    numero: 7,
    label: "Jardim",
    subcategorias: [
      { id: "jard-bateria", label: "Ferramentas a Bateria" },
      { id: "jard-eletricas", label: "Ferramentas Elétricas e a Combustão" }],
  },
  {
    id: "acessorios",
    numero: 8,
    label: "Acessórios e Baterias",
    subcategorias: [
      { id: "ac-baterias-carregadores", label: "Baterias e Carregadores" },
      { id: "ac-kits-armazenagem", label: "Kits e Armazenagem" }],
  }];

// ------------------------------------------------------------------
// PRODUTOS — gerados via generateProducts
// ------------------------------------------------------------------
export const produtos: Produto[] = [
  // ── Ferramentas a Bateria: Furadeiras e Parafusadeiras ──────────
  ...generateProducts(
    "bateria", "bat-furadeiras-parafusadeiras",
    ["DHP482","DHP484","DHP486","DHP487","DDF453","DDF484","DHP453"],
    ["GSB 18V-55","GSB 185-LI","GSR 18V-55","GSR 180-LI","GSB 18V-21","GSR 18V-28","GSB 18V-150 C"],
    "Furadeira/Parafusadeira de Impacto 18V LXT Makita",
    "Furadeira de Impacto 18V Bosch Professional",
    ["furadeira","parafusadeira","impacto","bateria","18v","lxt"]
  ),
  // ── Ferramentas a Bateria: Chaves de Impacto ────────────────────
  ...generateProducts(
    "bateria", "bat-chaves-impacto",
    ["DTD152","DTD154","DTW285","DTW300","DTD171","DTW700","DTW1001"],
    ["GDX 18V-200","GDX 180-LI","GDS 18V-300","GDS 18V-400","GDS 18V-1000","GDS 18V-1050 H","GDX 18V-EC"],
    "Chave de Impacto 18V LXT Makita",
    "Chave de Impacto 18V Bosch Professional",
    ["chave","impacto","parafusadeira","bateria","18v"]
  ),
  // ── Ferramentas a Bateria: Serras ────────────────────────────────
  ...generateProducts(
    "bateria", "bat-serras",
    ["DHS680","DHS782","DHS660","DJR187","DJR189","DJR147","DLS600","DLS714","DSP600","DSP600Z"],
    ["GKS 18V-57","GKS 18V-68","GKS 185-LI","GST 18V-LI","GST 185-LI","GCM 18V-305","GSA 18V-LI","GSA 18V-28","GSA 18V-LI C"],
    "Serra 18V LXT Makita",
    "Serra 18V Bosch Professional",
    ["serra","circular","tico-tico","sabre","esquadria","bateria","18v"]
  ),
  // ── Ferramentas a Bateria: Esmerilhadeiras ───────────────────────
  ...generateProducts(
    "bateria", "bat-esmerilhadeiras",
    ["DGA452","DGA454","DGA456","DGA516","DGA519","DGA700","DGA900"],
    ["GWS 18V-10","GWS 18-125 V-LI","GWS 180-LI","GWS 18V-15 SC","GWS 185-LI","GWS 18V-125 SC","GWX 18V-10 SC"],
    "Esmerilhadeira Angular 18V LXT Makita",
    "Esmerilhadeira Angular 18V Bosch Professional",
    ["esmerilhadeira","angular","disco","bateria","18v","lxt"]
  ),
  // ── Ferramentas a Bateria: Marteletes ────────────────────────────
  ...generateProducts(
    "bateria", "bat-furadeiras-impacto",
    ["DHR171","DHR183","DHR202","DHR242","DHR243","DHR263"],
    ["GBH 18V-20","GBH 18V-21","GBH 18V-26","GBH 36 V-LI Plus"],
    "Martelete SDS-Plus 18V LXT Makita",
    "Martelete SDS-Plus 18V Bosch Professional",
    ["martelete","sds","impacto","concreto","bateria","18v"]
  ),
  // ── Ferramentas a Bateria: Multiferramentas ──────────────────────
  ...generateProducts(
    "bateria", "bat-multiferramentas",
    ["DTM50","DTM51","DTM52","DTM53","DTM54","DBO180"],
    ["GOP 18V-28","GOP 185-LI","GOP 18V-EC","GOP 12V-28","GOS 18V-LI","GVB 18V-70","GOP 10.8V-28"],
    "Multiferramenta 18V LXT Makita",
    "Multiferramenta 18V Bosch Professional",
    ["multiferramenta","oscilante","bateria","18v","lxt"]
  ),
  // ── Ferramentas a Bateria: Aspiradores e Sopradores ─────────────
  ...generateProducts(
    "bateria", "bat-aspiradores-sopradores",
    ["DUB185","DUB186","DUB362","DUB148","DCL180","DCL184","DCL500","DVC350","DVC861"],
    ["GAS 18V-10 L","GAS 18V-LI","GAS 18V-1","GBL 18V-120","GBL 18V-120 D","GHG 180 LI"],
    "Soprador/Aspirador 18V LXT Makita",
    "Aspirador/Soprador 18V Bosch Professional",
    ["aspirador","soprador","limpeza","bateria","18v"]
  ),
  // ── Ferramentas Elétricas: Furadeiras ────────────────────────────
  ...generateProducts(
    "eletricas", "el-furadeiras-parafusadeiras",
    ["HP1630","HP1631","HP1641","HP1801","HP2010N","HP2051F","HP2071","HP0300","M0801B"],
    ["GSB 10 RE","GSB 13 RE","GSB 16 RE","GSB 21-2 RE","GSR 6-25 TE","GSR 6-45 TE","GSB 550","GSB 600 RE","GSB 750 RE"],
    "Furadeira de Impacto Elétrica Makita",
    "Furadeira de Impacto Elétrica Bosch Professional",
    ["furadeira","impacto","elétrica","fio","parafusadeira"]
  ),
  // ── Ferramentas Elétricas: Esmerilhadeiras ───────────────────────
  ...generateProducts(
    "eletricas", "el-esmerilhadeiras",
    ["GA4530","GA5030","GA6030","GA7020","GA9020","9557HN","9558HN"],
    ["GWS 700","GWS 750","GWS 850 C","GWS 7-125","GWS 9-125","GWS 13-125 CI","GWS 2000"],
    "Esmerilhadeira Angular Elétrica Makita",
    "Esmerilhadeira Angular Elétrica Bosch Professional",
    ["esmerilhadeira","angular","disco","elétrica","desbaste","corte"]
  ),
  // ── Ferramentas Elétricas: Serras ────────────────────────────────
  ...generateProducts(
    "eletricas", "el-serras",
    ["HS7600","HS7601","HS6601","HS7100","5008M","5007MG","LS1040","LS1018L","LS1016L","LS1013","LS1216L","LS0815","LS0714",],
    ["GKS 190","GKS 65 GCE","GKS 85","GKS 600","CS 10","GCM 10 S","GCM 12 GDL","GCM 10 MX","GCM 305","GCM 8 SJL","GTS 10 J"],
    "Serra Circular/Esquadria Elétrica Makita",
    "Serra Circular/Esquadria Elétrica Bosch Professional",
    ["serra","circular","esquadria","elétrica","corte","madeira"]
  ),
  // ── Ferramentas Elétricas: Lixadeiras ───────────────────────────
  ...generateProducts(
    "eletricas", "el-lixadeiras",
    ["BO4556","BO4557","BO5030","BO5031","BO6030","BO6040","BO3710","9032","9033"],
    ["GSS 140","GSS 23 AE","GEX 125-1 AE","GEX 18V-125 Q"],
    "Lixadeira Elétrica Makita",
    "Lixadeira Elétrica Bosch Professional",
    ["lixadeira","acabamento","lixar","madeira","elétrica","orbital"]
  ),
  // ── Ferramentas Elétricas: Plainas ───────────────────────────────
  ...generateProducts(
    "eletricas", "el-plainas",
    ["KP0800","KP0810","KP0810C","KP180","1901","1911B","1912B","2012NB","1806B"],
    ["GHO 26-82 D","GHO 40-82 C","GHO 10-82","GHO 15-82","GHO 16-82"],
    "Plaina Elétrica Makita",
    "Plaina Elétrica Bosch Professional",
    ["plaina","madeira","aplainamento","elétrica","marcenaria"]
  ),
  // ── Marteletes: SDS-Plus ─────────────────────────────────────────
  ...generateProducts(
    "marteletes", "mart-sds-plus",
    ["HR2470","HR2630","HR2641","HR2811F","HR3000C"],
    ["GBH 2-26 DRE","GBH 2-28 DFV","GBH 3-28 DRE","GBH 4-32 DFR","GBH 5-40 DCE","GBH 2-26 F"],
    "Martelete SDS-Plus Elétrico Makita",
    "Martelete SDS-Plus Elétrico Bosch Professional",
    ["martelete","sds-plus","concreto","elétrico","perfuração"]
  ),
  // ── Marteletes: SDS-Max ──────────────────────────────────────────
  ...generateProducts(
    "marteletes", "mart-sds-max",
    ["HR4013C","HR4013","HR4511C","HR5001C","HR5211C","HM0860C","HM1214C"],
    ["GBH 5-40 DE","GBH 7-46 DE","GBH 8-45 DV","GBH 11 DE","GBH 12-52 DV","GBH 45 DV"],
    "Martelete SDS-Max Elétrico Makita",
    "Martelete SDS-Max Elétrico Bosch Professional",
    ["martelete","sds-max","demolição","concreto","elétrico"]
  ),
  // ── Marteletes: Demolidores ──────────────────────────────────────
  ...generateProducts(
    "marteletes", "mart-demolidores",
    ["HM0810T","HM0870C","HM1100C","HM1203C","HM1307CB","HM1400","HM1812"],
    ["GSH 5 E","GSH 5 CE","GSH 7 VC","GSH 11 E","GSH 11 VC","GSH 16-30","GSH 27 VC"],
    "Demolidor Elétrico Makita",
    "Demolidor Elétrico Bosch Professional",
    ["demolidor","demolição","rompedor","concreto","elétrico"]
  ),
  // ── Ferramentas de Corte: Serras Circulares ─────────────────────
  ...generateProducts(
    "corte", "corte-circular",
    ["HS7600","HS7601","HS6601","HS7100","5008M","5007MG","DHS680","DHS782","DHS660"],
    ["GKS 190","GKS 65 GCE","GKS 85","GKS 600","GKS 18V-57","GKS 18V-68","GKS 185-LI"],
    "Serra Circular Makita",
    "Serra Circular Bosch Professional",
    ["serra","circular","madeira","corte","disco"]
  ),
  // ── Ferramentas de Corte: Serras de Esquadria/Bancada ───────────
  ...generateProducts(
    "corte", "corte-esquadria-bancada",
    ["LS1040","LS1018L","LS1016L","LS1013","LS1216L","LS0815","LS0714","DLS600","DLS714"],
    ["GCM 10 S","GCM 12 GDL","GCM 10 MX","GCM 305","GCM 8 SJL","GCM 18V-305","GTS 10 J"],
    "Serra de Esquadria/Bancada Makita",
    "Serra de Esquadria/Bancada Bosch Professional",
    ["serra","esquadria","bancada","corte","madeira","bisel"]
  ),
  // ── Ferramentas de Corte: Serras Sabre ──────────────────────────
  ...generateProducts(
    "corte", "corte-sabre",
    ["JR3050T","JR3060T","JR3070CT","DJR187","DJR189","DJR147"],
    ["GSA 1200 E","GSA 1300 PCE","GSA 1100 E","GSA 900 E","GSA 18V-LI","GSA 18V-28","GSA 18V-LI C"],
    "Serra Sabre Makita",
    "Serra Sabre Bosch Professional",
    ["serra","sabre","demolição","corte","tubos","galhos"]
  ),
  // ── Ferramentas de Corte: Serras de Fita ────────────────────────
  ...generateProducts(
    "corte", "corte-fita",
    ["LB900F","LB1200F","2106","2107F"],
    ["GCB 18V-LI"],
    "Serra de Fita Makita",
    "Serra de Fita Bosch Professional",
    ["serra","fita","madeira","corte","curvo"]
  ),
  // ── Ferramentas de Corte: Serras Mármore ────────────────────────
  ...generateProducts(
    "corte", "corte-marmore",
    ["4100KB","4100NH","4101RH","4114S","9557PBX1","SG180"],
    ["GDC 14","GDC 54","GDC 150","GDC 14-16","GCD 12 JL","GCS 10 J"],
    "Serra Mármore Makita",
    "Serra Mármore Bosch Professional",
    ["serra","mármore","cerâmica","porcelana","corte","molhado"]
  ),
  // ── Marcenaria: Tupias ───────────────────────────────────────────
  ...generateProducts(
    "marcenaria", "marc-tupias",
    ["RP0900","RP1110C","RP1800","RP1800F","RP2301","RP2301FC","RT0700C"],
    ["GOF 130","GOF 1250 CE","GOF 1600 CE","GKF 12V-8","GKF 600","POF 1400 ACE","POF 1200 AE"],
    "Tupia/Fresadora Makita",
    "Tupia/Fresadora Bosch Professional",
    ["tupia","fresadora","router","fresas","marcenaria","bordas"]
  ),
  // ── Marcenaria: Serra de Imersão ─────────────────────────────────
  ...generateProducts(
    "marcenaria", "marc-imersao",
    ["SP6000","SP6000J","SP6000J1","SP6000K1","DSP600","DSP600Z"],
    ["GKT 55 GCE","GKT 66","GKT 18V-52 GC","GKS 18V-57 G","GKS 68 BCG","GKT 55 BCE"],
    "Serra de Imersão Makita",
    "Serra de Imersão Bosch Professional",
    ["serra","imersão","trilho","painéis","mdf","marcenaria"]
  ),
  // ── Marcenaria: Lixadeiras de Cinta ─────────────────────────────
  ...generateProducts(
    "marcenaria", "marc-lixadeiras-cinta",
    ["9911","9903","9924DB","9401","BO3710"],
    ["GBS 600"],
    "Lixadeira de Cinta Makita",
    "Lixadeira de Cinta Bosch Professional",
    ["lixadeira","cinta","madeira","desbaste","marcenaria"]
  ),
  // ── Marcenaria: Grampeadores e Pinadores ────────────────────────
  ...generateProducts(
    "marcenaria", "marc-grampeadores",
    ["AF353","AF505","BST110","DST112","DST112ZJ","DST221"],
    ["GCN 45-15","GSK 64","GSK 18V-LI"],
    "Grampeador/Pinador Makita",
    "Grampeador/Pinador Bosch Professional",
    ["grampeador","pinador","pregos","grampos","marcenaria","acabamento"]
  ),
  // ── Limpeza: Lavadoras de Pressão ───────────────────────────────
  ...generateProducts(
    "limpeza", "limp-lavadoras",
    ["HW110","HW111","HW112","HW140","HW151","HW1300"],
    ["UniversalAquatak 125","EasyAquatak 100","EasyAquatak 110"],
    "Lavadora de Alta Pressão Makita",
    "Lavadora de Alta Pressão Bosch",
    ["lavadora","pressão","limpeza","veículos","calçadas"]
  ),
  // ── Limpeza: Aspiradores Industriais ────────────────────────────
  ...generateProducts(
    "limpeza", "limp-aspiradores-industriais",
    ["440","VC2510","VC2512L","VC3000L","VC3012L","VC3210LX","VC4210L","VC4510L"],
    ["GAS 15 L","GAS 20 L SFC","GAS 25 L SFC","GAS 35 L SFC"],
    "Aspirador Industrial Makita",
    "Aspirador Industrial Bosch Professional",
    ["aspirador","industrial","obra","pó","construção"]
  ),
  // ── Jardim: Bateria ──────────────────────────────────────────────
  ...generateProducts(
    "jardim", "jard-bateria",
    ["DUR192","DUR368","DUC122","DUC256","DUC353","DUN461","DUN600","DLM380"],
    ["AdvancedLeafBlower 18V-40","UniversalHedgePole 18V","ART 23-18 LI","ART 26-18 LI","UniversalChain 18"],
    "Ferramenta de Jardim 18V LXT Makita",
    "Ferramenta de Jardim 18V Bosch",
    ["jardim","bateria","aparador","cortador","soprador"]
  ),
  // ── Jardim: Elétricas e Combustão ───────────────────────────────
  ...generateProducts(
    "jardim", "jard-eletricas",
    ["UC4041A","UC4051A","EA4300","EA5000P","EA6100P","ELM3320X","ELM3800","ELM4621","EM2600L"],
    ["AKE 30-19 S","AKE 35-19 S","AFS 23-37","GGS 18V-LI"],
    "Ferramenta de Jardim Elétrica Makita",
    "Ferramenta de Jardim Bosch",
    ["jardim","elétrica","motosserra","cortador","podador"]
  ),
  // ── Acessórios: Baterias e Carregadores ─────────────────────────
  ...generateProducts(
    "acessorios", "ac-baterias-carregadores",
    ["BL1815N","BL1830B","BL1840B","BL1850B","BL1860B","DC18RC","DC18RD","DC18SF","BL4020","BL4025","BL4040","BL4050F","BL4080F","DC40RA","DC40RB","BL1015","BL1021B","BL1041B","BL1415","BL1430B","BL1460B"],
    ["GBA 18V 2.0Ah","GBA 18V 3.0Ah","GBA 18V 4.0Ah","GBA 18V 5.0Ah","GBA 18V 6.0Ah","GAL 18V-20","GAL 18V-40","GAL 18V-80","GAL 18V-160 C","ProCORE18V 4.0Ah","ProCORE18V 5.5Ah","ProCORE18V 8.0Ah","ProCORE18V 12.0Ah","GBA 12V 2.0Ah","GBA 12V 3.0Ah","GAL 12V-20","GAL 12V-40"],
    "Bateria/Carregador Makita",
    "Bateria/Carregador Bosch Professional",
    ["bateria","carregador","lithium","18v","40v","lxt","xgt"]
  ),
  // ── Acessórios: Kits e Armazenagem ──────────────────────────────
  ...generateProducts(
    "acessorios", "ac-kits-armazenagem",
    ["832319-3","832366-0","821551-8","P-71928",],
    ["GSB/GSR 18V-55 Set","ProKit 18V","SystemBox L","L-BOXX 238","L-BOXX 272",],
    "Kit / Caixa de Armazenagem Makita",
    "Kit / Caixa de Armazenagem Bosch Professional",
    ["kit","maleta","mala","armazenagem","lboxx","makpac","systainer"]
  )];
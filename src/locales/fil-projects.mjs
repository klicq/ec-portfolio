export default {
  "inspection": {
    "screens": {
      "plant": [
        "Sa pabrika",
        "Produksyon at kalidad sa apat na linya",
        "Ihambing ang plano, aktuwal na nagawa at bahaging pumasa sa unang inspeksyon. Tingnan ang kasaysayan ng pagmantini at mga depekto ayon sa supplier."
      ],
      "orders": [
        "Hanapin ang lote",
        "Usad at takdang petsa ng mga order",
        "Pumili ng linya at tingnan ang mga nakabinbing order at inspeksyon."
      ],
      "failed": [
        "Ihiwalay",
        "Dalawang set ng balbula ang bumagsak",
        "Pumasa ang 58 sa 60 set. Kasama sa ulat ang order, supplier at bilang ng bumagsak."
      ],
      "defect": [
        "Italaga",
        "Sanhi at agarang hakbang",
        "Itala ang sanhi, pagpigil sa pagkalat ng problema, responsable at takdang petsa."
      ],
      "correct": [
        "Tiyakin",
        "Natapos at nasuring gawain",
        "Kailangang suriin ang lahat ng kinakailangang hakbang bago isara ang ulat."
      ]
    },
    "lenses": [
      [
        "Bawat linya",
        "Nasa 84% ng plano ang linya ng precision turning at 53% ang linya ng CNC. Tingnan ang mga order ayon sa linya."
      ],
      [
        "Kalagayan ng makina",
        "Gumagana ang 10 sa 16 na makina. Makikita ang naka-iskedyul na pagmantini, nakahinto at nakadiskonekta."
      ]
    ],
    "title": "Kalidad sa pabrika",
    "discipline": "Paggawa at inspeksyon",
    "area": [
      "Produksyon at kalidad",
      "Iugnay ang bilang ng depektibong piyesa sa order at sundan ang pagwawasto hanggang sa huling pagsusuri."
    ],
    "summary": "Ihambing ang produksyon sa plano at subaybayan ang depekto hanggang masuri ang pagwawasto.",
    "roles": "Mga tagaplano, inspektor at inhinyero sa kalidad",
    "problem": "Maaaring maabot ang target sa produksyon pero bumagsak sa inspeksyon. Kailangang matukoy ang pinagmulan at kung sino ang magwawasto.",
    "story": "Kapag may depekto",
    "insight": "Kailan puwedeng isara?",
    "detail": "Subukang isara ang ulat matapos ang pagkukumpuni at muli pagkatapos ng pagsusuri.",
    "heading": "Pagsuri ng kalidad",
    "capability": "Mula sa order sa produksyon, matutukoy ang supplier ng mga tinanggihang piyesa at ang nakatalaga sa susunod na hakbang.",
    "application": "Bago isara ang ulat, makikita ng superbisor kung alin ang kailangan pang suriin at alin ang nalutas na."
  },
  "dispatch": {
    "screens": {
      "field": [
        "Takbo ng serbisyo",
        "Mga pagbisita at susunod na pagmantini",
        "Makikita ang mga wala pang nakatalaga at nalalapit na serbisyo. Magkaugnay ang tala ng kliyente, kagamitan at pagbisita."
      ],
      "board": [
        "Unahin",
        "Mga order ayon sa estado at prayoridad",
        "Hanapin ang agarang gawain sa talahanayan o sa pisara."
      ],
      "week": [
        "Linggo",
        "Iskedyul bawat tekniko",
        "Ihambing ang libreng oras ng bawat tekniko sa iba’t ibang linggo."
      ],
      "schedule": [
        "Itakda",
        "Oras, kagamitan at mga gawain",
        "Pumili ng kliyente, kagamitan, tagal at gawain. Hindi puwedeng magsabay ang mga pagbisita ng iisang tekniko."
      ],
      "visit": [
        "Sa lugar",
        "Detalye ng serbisyo",
        "Tinitingnan ng tekniko ang serial number, kontak at mga gawain at ina-update ang estado."
      ],
      "report": [
        "Iulat",
        "Ulat na maaaring i-print",
        "Galing sa tala ng pagbisita ang tekniko, kagamitan at mga obserbasyon."
      ]
    },
    "lenses": [
      [
        "Iskedyul ngayon",
        "May isang pagbisitang wala pang nakatalaga. Ihambing ang bakanteng oras."
      ],
      [
        "Kalagayan ng gawain",
        "Tukuyin ang bago at nakatakda nang pagbisita at ihambing ang prayoridad."
      ]
    ],
    "title": "Serbisyo sa lugar",
    "discipline": "Serbisyo at iskedyul",
    "area": [
      "Serbisyo sa labas",
      "Itugma ang tao, kagamitan at oras sa lugar at gamitin ang tala ng pagbisita sa ulat."
    ],
    "summary": "Pagsamahin ang mga kahilingan, iskedyul ng tekniko at ulat ng serbisyo.",
    "roles": "Mga tagapag-ugnay, tekniko at kawani ng opisina",
    "problem": "Sa madaliang tawag, kailangang malaman kung sino ang bakante, anong kagamitan ang naroon at ano ang huling ginawa.",
    "story": "Mula tawag hanggang ulat",
    "insight": "Kasya pa ba ang isang pagbisita?",
    "detail": "Sa 10:00 may kalahating oras pa ang naunang gawain. Ilipat ang simula para makahanap ng 90 minutong bakante.",
    "heading": "Sa susunod na tawag",
    "capability": "Kapag naulit ang sira, makikita sa serial number ng makina ang mga nakaraang serbisyo.",
    "application": "Ang tala ng tekniko ang batayan ng ulat sa kliyente. Hindi na kailangang hingin muli ng opisina ang detalye."
  },
  "receipt": {
    "screens": {
      "stores": [
        "Mga bodega",
        "Halaga, babala at galaw ng imbentaryo",
        "Tingnan ang mga order at babala sa mababang stock. Hindi nagbabago ang kabuuan sa paglilipat."
      ],
      "receive": [
        "36 ang inorder",
        "Order PO-260057 para sa Modena",
        "Hindi pa puwedeng ibenta ang 36 na hydraulic hose."
      ],
      "twelve": [
        "12 ang natanggap",
        "Pagtala ng 12 piraso",
        "Sinusuri ang bilang laban sa natitirang order."
      ],
      "partial": [
        "24 ang kulang",
        "Bahagyang natanggap na order",
        "Masusundan ang kulang na 24 nang hindi nawawala ang unang tala."
      ],
      "ledger": [
        "Balikan",
        "Dagdag na 12 sa Modena",
        "Naka-ugnay ang dagdag na 12 sa order PO-260057."
      ],
      "sales": [
        "Ireserba",
        "Benta at reserba",
        "Nagrereserba ang kumpirmadong benta. Sa pagpapadala, nababawasan ang stock at naaalis ang reserba."
      ]
    },
    "lenses": [
      [
        "Galaw ng stock",
        "Ihambing ang pumasok at lumabas at hanapin ang kaugnay na transaksyon."
      ],
      [
        "Halaga kada uri",
        "Pumili ng bodega para makita ang hati ng halaga ng imbentaryo."
      ]
    ],
    "title": "Tala ng stock",
    "discipline": "Pagbili at bodega",
    "area": [
      "Imbentaryo at pagbili",
      "Pagtugmain ang bahagyang pagdating, balanse sa bodega at reserba para sa benta."
    ],
    "summary": "Sundan ang produkto mula sa pagdating hanggang sa pagreserba para sa mamimili.",
    "roles": "Mga bumibili ng suplay, kawani ng bodega at tagabenta",
    "problem": "Kung sangkatlo lang ang dumating, kailangang habulin ang kulang at malaman ng tagabenta ang puwedeng ialok.",
    "story": "Dalawang bahagi ng paghahatid",
    "insight": "Ilan ang maipapangako?",
    "detail": "Ibawas ang reserba sa aktuwal na stock. Ganito rin ang tuntunin sa paglilipat at pagwawasto ng bilang.",
    "heading": "Susunod na pagbili",
    "capability": "Bago umorder, ihambing ang mababang stock ng bawat bodega sa paparating na mga suplay.",
    "application": "Ang libreng stock lang ang maaaring ilipat sa ibang bodega para maprotektahan ang nakareserba."
  },
  "documents": {
    "screens": {
      "paper": [
        "Pila ng pagsusuri",
        "Dami ng dokumento at petsa ng pagkapaso",
        "Paghiwalayin ang nakabinbin at tapos na. Maghanap ayon sa supplier, datos o teksto."
      ],
      "inbox": [
        "Tanggapin",
        "Mga file at tagasuri",
        "Salain ang PDF, larawan at teksto ayon sa uri, estado o problema."
      ],
      "templates": [
        "Tuntunin",
        "Padron para sa bawat uri",
        "Kailangan ang numero ng order sa invoice at petsa ng pagkapaso sa sertipiko."
      ],
      "extracted": [
        "Suriin",
        "Mga halaga sa invoice 1001",
        "Ang 900 at buwis na 198 ay 1,098. Hindi maaaprubahan ang mali ang kabuuan o doble ang numero."
      ],
      "approve": [
        "Magpasya",
        "Mga opsyon sa pag-apruba",
        "Humiling ng pagbabago, ipaliwanag ang pagtanggi o mag-apruba. Naitatala ang pasya."
      ],
      "expiry": [
        "Magpanibago",
        "Kalendaryo ng bisa",
        "Iugnay ang papasong sertipiko sa kapalit nito."
      ]
    },
    "lenses": [
      [
        "Mga desisyon",
        "Humiling ng pagwawasto, tumanggi nang may dahilan o mag-apruba."
      ],
      [
        "Mga uri",
        "Bawat padron ay may sariling datos at tuntunin."
      ]
    ],
    "title": "Mga dokumento",
    "discipline": "Pagsuri at pag-apruba",
    "area": [
      "Dokumento at awtomasyon",
      "Kunin ang datos, suriin ang halaga at ipasa ang may problema sa tagasuri. Maaari kaming magdisenyo ng pagbasa sa tulong ng AI para sa iba’t ibang pormat."
    ],
    "summary": "Gawing beripikadong tala ang mga file gamit ang pila para sa pagsusuri at kasaysayan ng mga desisyon.",
    "roles": "Mga kawani ng accounting, tagasuri at tagapag-apruba",
    "problem": "Dapat makita ang maling kabuuan, nawawalang numero ng order o dobleng numero bago aprubahan ang invoice.",
    "story": "Pagsuri ng dokumento",
    "insight": "Paano kung scan?",
    "detail": "Nababasa ang napipiling teksto. Mano-manong inilalagay ang datos sa scan at pareho ang pagsusuri.",
    "heading": "Saan makatutulong ang awtomasyon",
    "capability": "Nakukuha ng padron ang mga halagang may label sa PDF na may teksto. Matututukan ng tagasuri ang kulang, maling halaga at dobleng tala.",
    "application": "Sa iisang proseso, masusuri ng accounting ang invoice at masusubaybayan ng pagbili ang bisa ng sertipiko ng supplier."
  },
  "enquiry": {
    "screens": {
      "craft": [
        "Sa pagawaan",
        "Pusa ng pagawaan at pasukan sa koleksyon",
        "Mula sa kuwento ng lumikha at ng pusa, matutuklasan ang koleksyon. Sa telepono at computer, masusuri ang mga napili bago makipag-ugnayan."
      ],
      "craftlist": [
        "Tuklasin",
        "Mga pigurin ayon sa koleksyon at ugali",
        "Pumili ng koleksyon o ugali para makahanap ng pusang may ipinapaalalang tao."
      ],
      "piece": [
        "Pumili",
        "Marmalade Siesta na kailangang itanong ang presyo",
        "Itakda ang dami at magmungkahi ng kulay, laki o detalye."
      ],
      "cart": [
        "Suriin",
        "Pigurin at dami sa basket",
        "Magkahiwalay ang magkaibang bilin kahit pareho ang disenyo."
      ],
      "letter": [
        "Magtanong",
        "Napili, lugar at petsa",
        "Suriin ang mga likha at ilagay ang kontak, lugar at nais na petsa. Kailangang kumpirmahin ng lumikha ang makukuha, presyo at tagal."
      ]
    },
    "lenses": [
      [
        "Pinili para sa lumikha",
        "Katabi ng bawat likha ang dami at bilin."
      ],
      [
        "Marmalade Siesta",
        "Hanapin ang pigurin ayon sa koleksyon o ugali."
      ]
    ],
    "title": "CattoCraft",
    "discipline": "Likhang-kamay",
    "area": [
      "Pasadyang order",
      "Panatilihin ang mga bilin, dami at detalye ng paghahatid sa bawat tanong."
    ],
    "summary": "Dinisenyo namin ang CattoCraft para makatuklas ng likhang-kamay na hango sa mga pusa, magbigay ng personal na bilin at humingi ng presyo.",
    "roles": "Mga kolektor, naghahanap ng regalo at organisasyon",
    "problem": "Kaunti lang ang ginagawa sa bawat serye. Maaaring magkaiba ang kulay, dami at panahon ng paggawa para sa regalo at order ng paaralan.",
    "story": "Mula pagpili hanggang pagtatanong",
    "insight": "Dalawang regalo, dalawang bilin",
    "detail": "Idagdag nang dalawang beses ang parehong disenyo na may magkaibang bilin. Walang ipapadalang mensahe sa halimbawang ito.",
    "heading": "Gabay ng lumikha",
    "capability": "Sa disenyo, dami at mga bilin, matataya ng lumikha kung ano ang posible bago magbigay ng presyo.",
    "application": "Tulong ang lugar at petsa sa pag-uusap tungkol sa paghahatid ng regalo at panggrupong order."
  },
  "interiors": {
    "screens": {
      "casa": [
        "Mula sa silid",
        "Sala at link sa koleksyon",
        "Matutuklasan ang 24 na produkto sa mga link sa silid, profile ng taga-disenyo at koleksyon."
      ],
      "sofas": [
        "Salain",
        "Mga sopa ayon sa materyal at kulay",
        "Magpalit ng wika sa pahina at pumili ayon sa disenyo, materyal, presyo at stock."
      ],
      "finish": [
        "Anyo",
        "Tatlong bersyon ng Modulo Sofa",
        "Ihambing ang tatlong pagpipilian, sukat at pangangalaga bago pumili."
      ],
      "bag": [
        "Basket",
        "Natural na kulay at karaniwang paghahatid",
        "Baguhin ang dami ng bawat bersyon nang hiwalay."
      ],
      "checkout": [
        "Paghahatid",
        "Buod ng order at paghahatid",
        "Makikita ang buod habang sinusuri ang kontak at paghahatid. Walang aktuwal na order o bayad sa halimbawang ito."
      ]
    },
    "lenses": [
      [
        "Natural na kulay",
        "Magkahiwalay ang bawat bersyon ng sopa."
      ],
      [
        "Pagpili ng muwebles",
        "Pagsamahin ang materyal, presyo at taga-disenyo sa paghahanap o itabi ang mga paborito."
      ]
    ],
    "title": "Mga muwebles",
    "discipline": "Tindahan ng muwebles",
    "area": [
      "Digital na kalakalan",
      "Pag-ugnayin ang mga silid, pagpipilian at paghahatid sa tindahang may iba’t ibang wika."
    ],
    "summary": "Mula sa silid, pumili ng materyal at kulay, itabi ang paborito at itakda ang paghahatid.",
    "roles": "Mga mamimili at propesyonal sa disenyo",
    "problem": "Dapat manatili ang napiling materyal, kulay at sukat kapag nagpalit ng wika o binalikan ang listahan.",
    "story": "Pag-aayos ng silid",
    "insight": "Ano ang nagbabago sa halaga?",
    "detail": "Ilapat ang 10% diskuwento at piliin ang mabilisang paghahatid. Sa sopa lang ang bawas kaya hindi nagbabago ang singil sa paghahatid.",
    "heading": "Maingat na pagpili",
    "capability": "Mula sa larawan ng silid, tingnan ang sukat at pangangalaga. Itabi ang mga paborito para ihambing.",
    "application": "Malinaw ang saklaw ng presyo kapag hiwalay ang anyo, diskuwento at gastos sa paghahatid."
  }
}

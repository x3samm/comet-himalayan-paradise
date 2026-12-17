type Answer = [RegExp, string, string, string, string];
const answers: Answer[] = [
  [/price|pricing|cost|charge|\brates?\b|budget|payment|discount|rupees|\bemi\b|kitn|paisa|daam|keemat|kimat|कीमत|कितन|दाम|शुल्क/, "Prices depend on what you’re looking for. For a stay, share dates and guest count with CHP. For a second home, ask for the current cottage price and a breakdown of extra charges.", "ठहरने के लिए तारीख और लोगों की संख्या बताएं। दूसरे घर के लिए टीम से कॉटेज की मौजूदा कीमत और अतिरिक्त खर्च की जानकारी लें।", "Ask about pricing", "/contact"],
  [/legal|title deed|registry|registration|outsider|eligible|eligibility|tax\b|law\b|guarantee|roi\b|returns?|rera|approval|\bland\b|can i buy|जमीन|ज़मीन|रजिस्ट्री/, "CHP can share the documents for a specific property. I can’t verify eligibility, legal approvals or investment returns here. Ask for the current paperwork for independent review.", "किसी खास संपत्ति के दस्तावेज़ टीम से मांगें। मैं पात्रता, अनुमति या निवेश के रिटर्न की पुष्टि नहीं कर सकता।", "Request details", "/contact"],
  [/availab|vacan|sold out|खाली|उपलब्ध/, "I can’t see live availability. Send your preferred dates and group size for a stay, or ask which second homes are currently available. The team will need to confirm.", "उपलब्धता की पुष्टि टीम करेगी। ठहरने के लिए तारीख और लोगों की संख्या भेजें या उपलब्ध कॉटेज की जानकारी मांगें।", "Check with CHP", "/contact"],
  [/contact|call|phone|whats\s?app|email|\bteam\b|speak|human|number|संपर्क|कॉल|बात कर/, "Call CHP at +91 99499 94989 or +91 86868 61195. You can also leave a question on the contact page.", "CHP को +91 99499 94989 या +91 86868 61195 पर कॉल करें या संपर्क पेज पर सवाल भेजें।", "Contact CHP", "/contact"],
  [/where|reach|address|locat|\bmap|route|airport|train|distance|directions|how far|travel from|kaha|kidhar|kaise jau|कहाँ|कहां|पता|रास्ता|कैसे पहुँच/, "CHP is in Pathrauli, Pithoragarh, Uttarakhand 262543. Open the map for the exact pin. For a site visit, confirm your meeting point with CHP first.", "CHP पथरौली, पिथौरागढ़, उत्तराखंड 262543 में है। सही स्थान नक्शे पर देखें। आने से पहले टीम से मिलने की जगह तय कर लें।", "Open map", "https://maps.app.goo.gl/cp62xMS5UiY1udSs8"],
  [/photo|gallery|picture|image|views?|dikhao|तस्वीर|फोटो|नज़ार/, "The gallery shows the CHP surroundings, Pithoragarh and the wider Munsyari region. Start with CHP Surroundings for a look at the immediate area.", "आसपास की तस्वीरों के लिए गैलरी में CHP Surroundings खोलें। पिथौरागढ़ और मुनस्यारी क्षेत्र की तस्वीरें भी हैं।", "View gallery", "/gallery"],
  [/best time|season|weather|snow|months?|when to|mausam|kab |मौसम|बर्फ|कब/, "For wildflowers and trekking, CHP suggests April to June. October and November are good for clear mountain views. Check current conditions before you travel.", "ट्रेक और जंगली फूलों के लिए अप्रैल से जून, साफ़ नज़ारों के लिए अक्टूबर और नवंबर अच्छे हैं। यात्रा से पहले मौसम की जाँच करें।", "Travel FAQs", "/faq"],
  [/site visit|tour|visit|appointment|dekhne|दौरा|घूमने/, "To visit CHP, send your preferred day, starting city and group size. Ask the team to confirm a time before you travel.", "टीम को तारीख, शहर और लोगों की संख्या भेजें। यात्रा से पहले समय की पुष्टि कर लें।", "Plan a visit", "/contact?tab=query"],
  [/book.*trek/, "Choose a trek and share your preferred dates with CHP to check the next departure.", "ट्रेक चुनकर तारीख टीम को भेजें।", "Trek enquiry", "/book-a-trek"],
  [/book|reserv|बुक/, "For a cottage stay, choose a cottage type and share your dates on the enquiry form. Sending an enquiry doesn’t confirm a reservation.", "कॉटेज में ठहरने के लिए फॉर्म पर तारीख और पसंद बताएं। बुकिंग की पुष्टि टीम करेगी।", "Cottage enquiry", "/contact?tab=cottage"],
  [/nri|overseas|abroad|विदेश/, "CHP’s NRI Community is a second-home concept for overseas Indians. A family, a group of friends or an association can explore it together.", "विदेश में रहने वाले भारतीय परिवार, दोस्त या संगठन मिलकर CHP में दूसरे घर की योजना पर बात कर सकते हैं।", "NRI Community", "/nri-community"],
  [/friend|private|group|societ|dost|दोस्त|निजी/, "CHP’s private spaces include concepts for friends, communities and companies. Think about who would use the space and how often you’d meet there.", "CHP में दोस्तों, समुदायों और कंपनियों के लिए निजी जगहों के विकल्प हैं। टीम को अपने समूह का आकार और ज़रूरत बताएं।", "Private spaces", "/exclusive-private-spaces"],
  [/second|retire|buy|\bown|purchase|ghar|घर|खरीद/, "A second home at CHP gives you a base for repeat visits or longer stays. Are you picturing family holidays, remote work or retirement? The second-home page explores the options.", "CHP में दूसरा घर परिवार के साथ छुट्टियों, लंबे प्रवास या दूर से काम करने का आधार हो सकता है।", "Second homes", "/second-home"],
  [/wifi|wi-fi|internet|network|remote|workation|काम|इंटरनेट/, "CHP has a remote-work and corporate guest house concept. If you rely on video calls, ask about speeds and power backup at the specific cottage before booking.", "यहाँ दूर से काम करने के विकल्प हैं। बुकिंग से पहले अपने कॉटेज की इंटरनेट स्पीड और पावर बैकअप की पुष्टि करें।", "Remote work", "/corporate-guest-house-remote-work"],
  [/trek|hike|hiking|ट्रेक/, "Options range from short nature walks to multi-day glacier treks. Check the difficulty and duration on each route before choosing one.", "छोटी प्रकृति यात्राओं से लेकर कई दिनों के ग्लेशियर ट्रेक तक विकल्प हैं। पहले कठिनाई और अवधि देखें।", "Explore treks", "/treks"],
  [/stay|accommodation|room|hotel|rent|ठहर|रहने/, "CHP lists homestays, heritage houses, hotels, tents and cottages. For a visit with family, you could start by comparing a homestay with a private cottage.", "होमस्टे, पारंपरिक घर, होटल, टेंट और कॉटेज के विकल्प हैं। परिवार के लिए होमस्टे और कॉटेज की तुलना कर सकते हैं।", "Places to stay", "/accommodation"],
  [/camp|kids|child|बच्च|कैंप/, "Family camps can include nature walks, farm visits and birdwatching. Share children’s ages with the team to check which activities fit.", "परिवार के लिए प्रकृति की सैर, खेतों का दौरा और पक्षी देखने जैसी गतिविधियाँ हैं। टीम से उम्र के अनुसार जानकारी लें।", "Explore camps", "/camps"],
  [/wellness|yoga|retreat|योग/, "CHP features wellness retreats alongside outdoor experiences. Check the retreat programme and ask the team about upcoming dates.", "CHP में वेलनेस रिट्रीट भी हैं। कार्यक्रम देखें और अगली तारीखें टीम से पूछें।", "Wellness retreats", "/health-retreat-program"],
  [/partner|business|invest|निवेश/, "CHP outlines ways to get involved in hospitality and other local ventures. Ask the team about responsibilities and terms for the specific opportunity.", "CHP में आतिथ्य और स्थानीय व्यवसाय से जुड़ने के विकल्प हैं। ज़िम्मेदारियों और शर्तों के लिए टीम से बात करें।", "Partnerships", "/chp-biz-partnership"],
  [/enclave|cottag|community|कॉटेज|एन्क्लेव/, "CHP Enclave is a planned mountain community in Pithoragarh with cottages, shared services and space for leisure and remote work. Are you exploring a stay or a second home?", "CHP एन्क्लेव पिथौरागढ़ में कॉटेज और साझा सुविधाओं वाला नियोजित समुदाय है। आप छुट्टी के लिए आना चाहते हैं या दूसरा घर देख रहे हैं?", "Explore CHP Enclave", "/chp-enclave"],
  [/^chp$/, "CHP stands for Comet Himalayan Paradise. You can explore stays, treks and a second-home community in Uttarakhand. What would you like to know?", "CHP यानी कॉमेट हिमालयन पैराडाइज़। यहाँ आप उत्तराखंड में ठहरने, ट्रेक और दूसरे घर के विकल्प देख सकते हैं।", "About CHP", "/about"],
];

type Topic = "home" | "stay" | "trek" | "visit" | "camp" | "enclave" | "nri" | "friends" | "general";
type Intent = "price" | "dates" | "booking" | "info";
type Context = { topic: Topic; pending: Intent; hindi: boolean; nights: string; guests: string };
const suggestions: Record<Topic,string[]> = {
  general:["CHP Enclave","Second homes","Stay options","Location","Treks","Contact"],
  home:["Buying price","Maintenance","Plan a visit","NRI community"],
  stay:["Stay pricing","Book a stay","Meals","Location"],
  trek:["Book a trek","Best season","Trek cost","Contact"],
  visit:["Directions","Open map","Contact"],
  camp:["Camp pricing","Best season","Contact"],
  enclave:["Second home","Short stay","Amenities","Location"],
  nri:["Maintenance","Plan a visit","Contact"],
  friends:["Group ownership","Plan a visit","Contact"]
};
const start: Context = { topic:"general", pending:"info", hindi:false, nights:"", guests:"" };

export function reply(input:string, previous:Context = start) {
  const raw = input.toLowerCase().normalize("NFC").replace(/[’']/g,"").replace(/[^\p{L}\p{M}\d]+/gu," ").trim();
  const greeting = raw.match(/^(?:h+i+|hey+|he+l+o+|hlo|hiya|yo|good (?:morning|evening|afternoon)|namaste|namaskar|नमस्ते|हेलो|हाय)(?: |$)/u);
  const q = raw.slice(greeting?.[0].length ?? 0).replace(/^(?:there|bro|sir|chp guide|bot)(?: |$)/,"");
  const hindi = /[\u0900-\u097f]|\b(kya|hai|hain|kaha|kahan|kitna|kitne|kitni|kaise|mujhe|ghar|dost|kab|kidhar|daam|dikhao|namaste|chahiye|batao|kharidna|kaisa|dhanyavad)\b/.test(raw)
    || (previous.hindi && !/\b(english|what|how|where|can|would|please|thanks|hello|hi)\b/.test(raw));
  let topic = previous.topic;
  const count = previous.topic==="stay" && previous.pending!=="info" && /^(?:\d{1,2}|one|two|three|four|five|six|seven|eight)$/.test(q) ? q : "";
  const nights = (!previous.nights && count) || q.match(/\b(\d{1,2}|one|two|three|four|five|six|seven) (?:nights?|raate?)\b/)?.[1];
  const guests = q.match(/\b(?:family of |group of |for )?(\d{1,2}|one|two|three|four|five|six|seven|eight) (?:people|guests?|adults?|persons?|log)\b|\b(?:family|group) of (\d{1,2})\b/);
  if (/nri|overseas|abroad|विदेश/.test(q)) topic="nri";
  else if (/trek|hik(e|ing)|ट्रेक/.test(q)) topic="trek";
  else if (/\bcamps?\b|camping|कैंप/.test(q)) topic="camp";
  else if (/friends? only|group ownership|private space|with (?:my )?friends|दोस्त/.test(q)) topic="friends";
  else if (/\b(buy|buying|purchase|own|ownership|retire\w*|ghar|kharid\w*)\b|second home|^home$|2nd home|holiday home|घर|खरीद/.test(q)) topic="home";
  else if (/\b(stays?|staying|rent\w*|hotel|accommodation|rooms?|vacation|homestay|weekend|holiday|per night|trip)\b|ठहर|रहने/.test(q) || nights) topic="stay";
  else if (/site visit|plan a visit|visit the site|दौरा/.test(q)) topic="visit";
  else if (/enclave|एन्क्लेव/.test(q) || (topic==="general" && /cottag|कॉटेज/.test(q))) topic="enclave";

  if (/book(ing)? (a |the )?cottag|cottage booking|rent a cottage/.test(q)) topic="stay";
  if (/^(for )?(a )?visit$/.test(q)) topic="visit";
  const info:Context={topic, hindi, pending:"info",
    nights:nights || (topic===previous.topic?previous.nights:""),
    guests:(previous.nights && count) || guests?.[1] || guests?.[2] || (topic===previous.topic?previous.guests:"")};
  const hello = hindi?"नमस्ते! ":greeting?.[0].trim().startsWith("good ")?raw[0].toUpperCase()+greeting[0].trim().slice(1)+"! ":"Hi! ";
  function say(en:string, hi:string, label="", href="", choices=suggestions[topic], pending:Intent="info"){
    return {body:(greeting?hello:"")+(hindi?hi:en),label,href,choices,context:{...info,pending}};
  }
  function known(label:string) {
    const row=answers.find(a=>a[3]===label)!;
    return say(row[1],row[2],row[3],row[4]);
  }
  if(greeting && /^(|chp|team|chp team|there|again|everyone)$/.test(q))
    return say("How can I help you today?","आज मैं आपकी क्या मदद कर सकता हूँ?");
  const name=q.match(/^(?:my name is|im|i am|this is) ([a-z]{2,18})$/);
  if(name && !/^(interested|looking|here|fine|good|ready|back|curious|planning|confused|visiting|retired|an|indian|nri)$/.test(name[1])){
    const first=name[1][0].toUpperCase()+name[1].slice(1);
    return say("Nice to meet you, "+first+"! How can I help?","आपसे मिलकर अच्छा लगा! क्या जानना चाहेंगे?");
  }
  if(/^(how are (you|u)|hows it going|whats up|kaise ho|कैसे हो)$/.test(q))
    return say("I’m doing well, thanks for asking! How can I help?","मैं ठीक हूँ, शुक्रिया! आपकी क्या मदद करूँ?");
  if(/^(thank(s| you| u)( so much| a lot| very much)?|thx|ty|dhanyavad|धन्यवाद|शुक्रिया)$/.test(q) && q.split(" ").length<=4)
    return say("You’re welcome!","आपका स्वागत है!");
  if(/^(bye|goodbye|see you|good night|बाय)$/.test(q)) return say("Bye! Have a lovely day.","फिर मिलेंगे!", "", "", []);
  if(/who are you|are you (a )?(bot|human|real)|chatgpt|your name/.test(q))
    return say("I’m the automated CHP Guide. I can help with visits, stays and second homes, or put you in touch with the team.","मैं CHP का डिजिटल गाइड हूँ। यात्रा, ठहरने या दूसरे घर के बारे में पूछिए।");
  if(/^(yes|ok|okay|sure|interested|yes please|no|haan|हाँ|i am interested|im interested|help|tell me more|more details|more|details)$/.test(q) && (topic==="general"||topic==="enclave"))
    return say("What are you interested in? A short stay, buying a second home, or visiting the site?","आप कुछ दिन ठहरना चाहते हैं, दूसरा घर खरीदना चाहते हैं या जगह देखने आना चाहते हैं?","","",suggestions.enclave,previous.pending);
  if(/groc|market|किराना/.test(q)) return say("The nearest market listed by CHP is Bungachhina. You can pick up groceries there.","किराने के सामान के लिए पास का बाज़ार बुंगाछीना है।","CHP FAQs","/faq");
  if(/food|meals?|dining|breakfast|khana|भोजन|खाना/.test(q)) return say("CHP’s FAQ describes meals as included for homestays. For a cottage stay, check what’s included for your dates, especially if you have dietary preferences.","CHP के अनुसार होमस्टे में भोजन शामिल है। कॉटेज के लिए बुकिंग से पहले भोजन की पुष्टि करें।","Meal enquiries","/contact");
  if(/maintenance|upkeep|housekeeping|amenit|facilit|securit|manage[ds]? (it|the|my)|सुविधा|रखरखाव/.test(q))
    return say("CHP Enclave plans shared housekeeping, security and garden care. For owners, maintenance fees can depend on homestay participation. Ask for the written fee schedule for your cottage.","CHP एन्क्लेव में सफ़ाई, सुरक्षा और बगीचे की देखभाल साझा सेवाओं में हैं। रखरखाव का शुल्क होमस्टे में भागीदारी पर निर्भर कर सकता है।","Enclave details","/chp-enclave");
  if(/wi fi|wifi|internet|network|signal|jio|airtel|इंटरनेट/.test(q))
    return say("CHP lists Airtel and Jio coverage. If you’ll be working remotely, ask for a recent speed test inside the cottage and check power backup before booking.","CHP ने एयरटेल और जियो का उल्लेख किया है। काम के लिए कॉटेज में इंटरनेट की गति और बिजली बैकअप की पुष्टि कर लें।","Ask about connectivity","/contact");
  if(/how far|distance|directions|how (?:do i |can i |to )?(?:get there|reach)|by car|road|कितनी दूर|kitn[ai] (?:door|dur)/.test(q) && !/trek|muns|airport/.test(q))
    return say("From Pithoragarh city, CHP is about 25 km by road. Allow roughly 45–60 minutes by car from the city. For the route from your starting point, use the map pin.","पिथौरागढ़ शहर से CHP लगभग 25 किमी है। कार से करीब 45–60 मिनट लगते हैं।","Open map","https://maps.app.goo.gl/cp62xMS5UiY1udSs8");
  if(/^(?:i am |im )?from |^(?:hyderabad|mumbai|delhi|bangalore|bengaluru|pune)$/.test(q))
    return say("Are you looking for directions to Pathrauli or exploring a second home from another city?","आप पथरौली का रास्ता जानना चाहते हैं या दूसरे घर की जानकारी?","","",["Directions","Second home"]);
  if(/group ownership/.test(q)) return say("If you’re exploring a home with friends, ask CHP how use of the cottage, expenses and responsibilities would be divided among members.","दोस्तों के साथ घर लेने के लिए इस्तेमाल और खर्च के बँटवारे की जानकारी लें।","Group ownership","/group-ownership-model");
  if(/legal|eligible|registry|rera|title deed|roi\b|guarantee|loan|outsider|registration|can i buy|can i own/.test(q)) return known("Request details");
  if(/^(?:where|how) (?:do|can|should) i book/.test(q) && topic==="general") return known("Cottage enquiry");
  if(/how many|kitne din|कितने दिन/.test(q) && topic==="trek") return known("Explore treks");
  const price=/pric\w*|cost|how much|charges?|\brates?\b|budget|payment|per night|tariff|expensive|afford|kitn|daam|keemat|kimat|कीमत|कितन|दाम|शुल्क/.test(q);
  const dates=/availab|vacan|sold out|खाली|उपलब्ध/.test(q);
  const booking=/\bbook(ing)?\b|reserv|बुक/.test(q);
  const follow = !/maintenance|contact|location|photos|direction|visit|where|map|about chp/.test(q) && previous.pending!=="info" && (topic!==previous.topic || !!nights || !!guests || !!count || /^(a |the )?(stay|home|buy|rent|cottage|second home|short stay|trip|for me|this weekend)$/.test(q));
  const intent = price?"price":dates?"dates":booking?"booking":follow?previous.pending:"info";
  if(intent!=="info"){
    if(topic==="general" || topic==="enclave"){
      if(intent==="booking") return say("What would you like to book?","आप क्या बुक करना चाहेंगे?","","",["A stay","A trek","Site visit"],intent);
      return say(intent==="price"?"Are you asking about the nightly rate for a stay or the purchase price of a second home?":"Do you mean a stay for specific dates or a cottage to buy?",intent==="price"?"आप एक रात का किराया पूछ रहे हैं या कॉटेज खरीदने की कीमत?":"आप ठहरना चाहते हैं या कॉटेज खरीदना चाहते हैं?","","",["Short stay","Second home","Trek"],intent);
    }
    if(topic==="stay"){
      const detail=[info.nights && info.nights+" night"+(/^(1|one)$/.test(info.nights)?"":"s"),info.guests && info.guests+" guest"+(/^(1|one)$/.test(info.guests)?"":"s")].filter(Boolean).join(", ");
      return say((detail?"For "+detail+", ":"")+(detail?"the":"The")+" team can confirm "+(intent==="price"?"the total stay price":"availability")+" for your dates. "+(!info.nights?"How many nights are you planning?":!info.guests?"How many guests will be staying?":"Add your check-in and check-out dates on the cottage form. Nothing has been booked yet."),"टीम आपकी तारीखों के लिए किराया और उपलब्धता बताएगी। फॉर्म में आने और जाने की तारीख और लोगों की संख्या भरें।","Cottage enquiry","/contact?tab=cottage",suggestions.stay,intent);
    }
    if(topic==="trek" || topic==="camp"){
      const trek=topic==="trek";
      return say("For "+(trek?"a trek":"a camp")+", the team needs your preferred "+(trek?"route":"programme")+", dates and group size to confirm "+(price||intent==="price"?"the price and what’s included.":"open places."),"कीमत और उपलब्धता जानने के लिए कार्यक्रम, तारीख और लोगों की संख्या बताएं।",trek?"Trek enquiry":"Camp enquiry",trek?"/book-a-trek":"/contact");
    }
    if(topic==="visit") return known("Plan a visit");
    return say(intent==="price"?"I don’t have a verified purchase price. Ask CHP for a written quote covering the cottage, what’s included and recurring maintenance fees.":"CHP needs to confirm which cottages are available to buy. You can request the current options and arrange a viewing.","खरीद की मौजूदा कीमत और उपलब्धता की पुष्टि टीम करेगी। रखरखाव सहित लिखित विवरण मांगें।","Ask about second homes","/contact?tab=query");
  }
  if(/^(more|more details|tell me more|details|yes|yes please|okay|ok|sure|interested|how|what else|next|sounds good|haan|हाँ)$/.test(q) || nights || guests) {
    if(topic==="stay") return say("For a short break, you could stay with a local family or choose a private cottage. Would you like to check prices or see photos?","होमस्टे या निजी कॉटेज चुन सकते हैं। किराया जानना चाहेंगे या तस्वीरें देखना चाहेंगे?","","",["Stay pricing","Photos","Book a stay"]);
    if(topic==="trek") return say("For an easier outing, start with a nature walk. For a longer trip, compare the route difficulty and number of days in the trek list.","छोटी सैर या लंबे ट्रेक के लिए अवधि और कठिनाई की तुलना करें।","Compare treks","/treks");
    if(topic==="visit") return known("Plan a visit");
    if(topic==="camp") return known("Explore camps");
    return say("For a second home, it’s worth checking who looks after the cottage while you’re away. CHP describes shared housekeeping and security. Would you like to explore maintenance or arrange a visit?","दूसरे घर के लिए सफ़ाई और सुरक्षा जैसी साझा सेवाओं की जानकारी लें। आप रखरखाव समझना चाहेंगे या जगह देखना चाहेंगे?","","",["Maintenance","Plan a visit","Pricing"]);
  }
  if(/^(what is this|what do you do|what do you offer|what does chp stand for|what is chp|about chp|chp|tell me about chp|chp kya hai|chp क्या है|full form of chp)$/.test(q)) return known("About CHP");
  if(/^(a |for a )?home$|2nd home|holiday home/.test(q)) return known("Second homes");
  if(/^(a |for a )?(short )?(trip|weekend|holiday|vacation)$/.test(q)) return known("Places to stay");
  if(/retir/.test(q)) return say("If you’re considering retiring here, I’d start with everyday needs. CHP lists a nearby market in Bungachhina and shared upkeep at the Enclave. A longer visit can help you judge the journey and local services for yourself.","रिटायरमेंट के लिए पास के बाज़ार, यात्रा और रोज़मर्रा की सुविधाएँ पहले देख लें।","Explore second homes","/second-home");
  if(/^(?:what about |and )?(?:buying|buy|purchase|owning|to buy|for purchase)$/.test(q)) return known("Second homes");
  if(/^(?:what about |and )?(?:rent|renting|to rent|a stay|stay)$/.test(q)) return known("Places to stay");
  if(/^(?:plan a visit|site visit|a visit|visit)$/.test(q)) return known("Plan a visit");
  const match = answers.find(([pattern])=>pattern.test(q));
  if(match && match[3]!=="About CHP") return known(match[3]);
  return say("I’m not sure I understood. "+(topic==="stay"?"Are you asking about rooms, meals or dates?":topic==="home"?"Do you mean the purchase price, maintenance or a visit?":"Could you say a little more about what you need?"),"मैं आपका सवाल पूरी तरह समझ नहीं पाया। थोड़ा और बताएँगे?","Ask the team","/contact");
}

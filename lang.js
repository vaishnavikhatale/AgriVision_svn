function setLanguage(lang) {
    localStorage.setItem("lang", lang);
    applyLanguage();
}

function applyLanguage() {
    const lang = localStorage.getItem("lang") || "en";

    const text = {
        /* ================= ENGLISH ================= */
        en: {
            home: "Home",
            crop: "Crop",
            irrigation: "Irrigation",
            about: "About",

            title: "Climate-Smart Agriculture",
            subtitle: "Smart farming solution that helps farmers choose the right crop based on climate and soil conditions using technology.",
            start: "Get Started",

            card1: "Crop Advice",
            card1Text: "Suggests best crops based on weather and soil data.",
            card2: "Water Saving",
            card2Text: "Smart irrigation reduces water usage.",
            card3: "Eco Friendly",
            card3Text: "Supports sustainable and climate-resilient farming.",

            aboutTitle: "About Climate-Smart Agriculture",
            aboutCard1: "What is CSA?",
            aboutCard1Text: "Climate-Smart Agriculture is a modern approach that helps farmers increase productivity, adapt to climate change and protect the environment.",
            aboutCard2: "Project Objective",
            aboutCard2Text: "The goal of this project is to recommend suitable crops based on climate and soil data using smart technology.",
            aboutCard3: "Technology Used",
            aboutCard3Text: "HTML, CSS for frontend and Machine Learning algorithms for crop prediction.",
            aboutCard4: "Benefits",
            aboutCard4Text: "Improves crop yield, saves water and fertilizer, and supports sustainable farming.",

            cropTitle: "Crop Recommendation",
            predict: "Predict Best Crop",
            resultText: "Recommended Crop",

            irrigationTitle: "Smart Irrigation",
            cropType: "Crop Type",
            growthStage: "Growth Stage",
            stage1: "Seedling",
            stage2: "Vegetative",
            stage3: "Flowering",
            stage4: "Harvest",
            checkWater: "Check Irrigation Need",
            waterResult: "Water Required"
        },

        /* ================= MARATHI ================= */
        mr: {
            home: "मुख्यपृष्ठ",
            crop: "पीक",
            irrigation: "सिंचन",
            about: "प्रकल्पाबद्दल",

            title: "हवामान-स्मार्ट शेती",
            subtitle: "हवामान व मातीच्या परिस्थितीनुसार योग्य पीक निवडण्यासाठी स्मार्ट शेती उपाय.",
            start: "सुरू करा",

            card1: "पीक सल्ला",
            card1Text: "हवामान व मातीच्या आधारे योग्य पीक सुचवते.",
            card2: "पाणी बचत",
            card2Text: "स्मार्ट सिंचनामुळे पाण्याची बचत होते.",
            card3: "पर्यावरणपूरक",
            card3Text: "शाश्वत व हवामान-अनुकूल शेतीला पाठबळ देते.",

            aboutTitle: "हवामान-स्मार्ट शेती बद्दल",
            aboutCard1: "CSA म्हणजे काय?",
            aboutCard1Text: "हवामान-स्मार्ट शेती ही आधुनिक पद्धत असून ती शेतकऱ्यांना उत्पादन वाढविण्यास, हवामान बदलाशी जुळवून घेण्यास आणि पर्यावरणाचे संरक्षण करण्यास मदत करते.",
            aboutCard2: "प्रकल्पाचा उद्देश",
            aboutCard2Text: "हवामान व मातीच्या डेटावर आधारित योग्य पीक शिफारस करणे हा या प्रकल्पाचा उद्देश आहे.",
            aboutCard3: "वापरलेली तंत्रज्ञान",
            aboutCard3Text: "फ्रंटएंडसाठी HTML, CSS आणि पीक अंदाजासाठी मशीन लर्निंग अल्गोरिदम.",
            aboutCard4: "फायदे",
            aboutCard4Text: "पीक उत्पादन वाढवते, पाणी व खतांची बचत करते आणि शाश्वत शेतीला पाठबळ देते.",

            cropTitle: "पीक शिफारस",
            predict: "पीक अंदाज करा",
            resultText: "शिफारस केलेले पीक",

            irrigationTitle: "स्मार्ट सिंचन",
            cropType: "पीक प्रकार",
            growthStage: "वाढीचा टप्पा",
            stage1: "अंकुर अवस्था",
            stage2: "वाढीची अवस्था",
            stage3: "फुलोरा",
            stage4: "कापणी",
            checkWater: "सिंचन गरज तपासा",
            waterResult: "आवश्यक पाणी"
        },

        /* ================= HINDI ================= */
        hi: {
            home: "मुखपृष्ठ",
            crop: "फसल",
            irrigation: "सिंचाई",
            about: "परियोजना के बारे में",

            title: "जलवायु-स्मार्ट कृषि",
            subtitle: "जलवायु और मिट्टी की स्थिति के आधार पर सही फसल चुनने में मदद करने वाला स्मार्ट समाधान।",
            start: "शुरू करें",

            card1: "फसल सलाह",
            card1Text: "मौसम और मिट्टी के आधार पर सही फसल सुझाता है।",
            card2: "पानी की बचत",
            card2Text: "स्मार्ट सिंचाई से पानी की बचत होती है।",
            card3: "पर्यावरण-अनुकूल",
            card3Text: "स्थायी और जलवायु-अनुकूल खेती को बढ़ावा देता है।",

            aboutTitle: "जलवायु-स्मार्ट कृषि के बारे में",
            aboutCard1: "CSA क्या है?",
            aboutCard1Text: "जलवायु-स्मार्ट कृषि एक आधुनिक पद्धति है जो किसानों को उत्पादन बढ़ाने, जलवायु परिवर्तन के अनुकूल बनने और पर्यावरण की रक्षा करने में मदद करती है।",
            aboutCard2: "परियोजना का उद्देश्य",
            aboutCard2Text: "इस परियोजना का उद्देश्य जलवायु और मिट्टी के डेटा के आधार पर सही फसल की सिफारिश करना है।",
            aboutCard3: "प्रयुक्त तकनीक",
            aboutCard3Text: "फ्रंटएंड के लिए HTML, CSS और फसल भविष्यवाणी के लिए मशीन लर्निंग।",
            aboutCard4: "लाभ",
            aboutCard4Text: "फसल उत्पादन बढ़ाता है, पानी और उर्वरक बचाता है तथा टिकाऊ खेती को बढ़ावा देता है।",

            cropTitle: "फसल सिफारिश",
            predict: "फसल की भविष्यवाणी करें",
            resultText: "अनुशंसित फसल",

            irrigationTitle: "स्मार्ट सिंचाई",
            cropType: "फसल प्रकार",
            growthStage: "विकास अवस्था",
            stage1: "अंकुर अवस्था",
            stage2: "विकास अवस्था",
            stage3: "फूल अवस्था",
            stage4: "कटाई",
            checkWater: "सिंचाई आवश्यकता जांचें",
            waterResult: "आवश्यक पानी"
        }
    };

    document.querySelectorAll("[data-key]").forEach(el => {
        const key = el.getAttribute("data-key");
        if (text[lang][key]) {
            el.innerText = text[lang][key];
        }
    });
}

window.onload = applyLanguage;
